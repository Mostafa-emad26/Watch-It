document.getElementById("registerform").addEventListener("submit", function(e) {
    e.preventDefault();

    let notvalid=document.getElementById("notvalid");

    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let age = parseInt(document.getElementById("age").value);
    let gender = document.querySelector('input[name="gender"]:checked').value;
    let newUser;

    fetch("http://localhost:3000/users")
        .then(response => response.json())
        .then(users => {
          
            let existingUser = users.find(user => user.email.toLowerCase() === email.toLowerCase());

            if (existingUser) {

                notvalid.hidden=false;

            }
            else{

                

                fetch("http://localhost:3000/users")
                .then(response => response.json())
                .then(users => {
                    let lastUser = users[users.length - 1];
                    let newId = lastUser ? parseInt(lastUser.id) + 1 : 0;
                    sessionStorage.setItem("userId",newId );
                    newUser = {
                        id: newId,   
                        fullname,
                        email,
                        password,
                        age,
                        gender,
                        watchlist: []
                    };

                    
                    return fetch("http://localhost:3000/users", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(newUser)
                    });
                })
                .then(res => res.json())
                .then(data => {
                    
                        alert("User registered successfully!");
                        

                        
                        
                    })
                    .catch(error => console.error("Error:", error));                           
                    
                    window.location.href ="/pages/home.html";
                
                
                
            }


    });

});
