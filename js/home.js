
fetch("/users/data.json")
  .then(response => response.json())
  .then(data => {
    const movies = data.movies; 
    const moviesSection = document.getElementById('movies-section');

    movies.forEach(movie => {
      const movieCard = document.createElement('div');
      movieCard.classList.add('movie-card');

      movieCard.innerHTML = `
        <img src="${movie.image}" alt="${movie.title}">
        <h3>${movie.title}</h3>
      `;

      moviesSection.appendChild(movieCard);
    });
  })
  .catch(error => console.error('Error fetching movies:', error));
