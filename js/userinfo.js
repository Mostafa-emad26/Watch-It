window.addEventListener("DOMContentLoaded", () => {

    
    let userId = sessionStorage.getItem("userId");
    if (userId) {
        userId = parseInt(userId);

        fetch("../users/data.json")
        .then(response => response.json())
        .then(data => {   
            let foundUser = data.users.find(user => user.id == userId );

            if(foundUser) {
                
                document.getElementById("username").textContent =foundUser.fullname;
                document.getElementById("useremail").textContent = foundUser.email;
                document.getElementById("userage").textContent = foundUser.age;
                document.getElementById("usergender").textContent = foundUser.gender;
            } 
        })
        .catch(err => {
            console.error("Fetch error:", err);
            notvalid.textContent = "Unable to load user data.";
            
        });

    }});
