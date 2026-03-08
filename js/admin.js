fetch("/users/data.json")
  .then(response => response.json())
  .then(data => {
    const movies = data.movies; 
    const moviesSection = document.getElementById('movies-section');

    movies.forEach(movie => {
      const movieCard = document.createElement('div');
      movieCard.classList.add('movie-card');

      movieCard.innerHTML = `
        <div class="movie-id">${movie.id}</div>
        <img src="${movie.image}" alt="${movie.title}">
        <h3>${movie.title}</h3>
      `;

      moviesSection.appendChild(movieCard);
    });
  })
  .catch(error => console.error('Error fetching movies:', error));




function toggleForm(action) {
  const addForm = document.getElementById('add-edit-form');
  const deleteForm = document.getElementById('delete-form');
  if (action === 'add') {
    addForm.style.display = 'block';
    deleteForm.style.display = 'none';
  } else {
    addForm.style.display = 'none';
    deleteForm.style.display = 'block';
  }
}

document.getElementById("add-edit-form").addEventListener("submit", function(e) {
  e.preventDefault();

  
  let id = document.getElementById("id").value; 
  let title = document.getElementById("title").value.trim();
  let image = document.getElementById("image").value.trim();
  let description = document.getElementById("description").value.trim();
  let releaseYear = Number(document.getElementById("year").value);
  let genre = document.getElementById("genre").value.trim();
  let rating = Number(document.getElementById("rating").value);

  let movieData = { id, title, image, description, releaseYear, genre, rating };

  
  let type;

  fetch("http://localhost:3000/movies")
    .then(response => response.json())
    .then(movies => {
      let existingMovie = movies.find(m => m.id == id);

      if (existingMovie) {
        
        type="edit";
        
        return fetch(`http://localhost:3000/movies/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(movieData)
        });

      } else {
      
        type="add";
          return fetch("http://localhost:3000/movies", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(movieData)
                    });

        
      }
    })
    .then(res => res.json())
    .then(data => {
      
      if(type == "edit"){
        
        alert("Movie edited successfully!");
      }
      else if(type == "add"){
        alert("Movie added successfully!");
      }else{
        alert("Movie add/edit failed!");
      }
      
      document.getElementById("add-edit-form").reset();
    })
    .catch(err => console.error("Error:", err));
});

document.getElementById("delete-form").addEventListener("submit", function(e) {
  e.preventDefault();

  let idToDelete = document.getElementById("deleteid").value;

    fetch(`http://localhost:3000/movies/${idToDelete}`, {
    method: "DELETE"
  })
  .then(res => {
    if (!res.ok) alert("movie not found")
   
    return fetch("http://localhost:3000/movies");
  })
  .then(res => res.json())
  .then(movies => {
    
    let moviesToUpdate = movies.filter(m => Number(m.id) > Number(idToDelete));

    
    let promises = moviesToUpdate.map(m => {
    let updatedMovie = { ...m, id: (Number(m.id) - 1).toString() };
    
   
    return fetch(`http://localhost:3000/movies/${m.id}`, { method: "DELETE" })
      .then(() => {
       
        return fetch("http://localhost:3000/movies", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedMovie)
        });
      });
  });

    return Promise.all(promises);
  })
  .then(() => {
    alert("Movie deleted successfully!");
  })
  .catch(err => console.error("Error:", err));




  });
