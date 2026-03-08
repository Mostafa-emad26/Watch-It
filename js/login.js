document.getElementById("loginform").addEventListener("submit", function(e) {
    e.preventDefault();

    let notvalid=document.getElementById("notvalid");
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim(); 
    let  admin = {
        email: "admin@gmail.com",
        password: "00000"
    }; 
    
                  
                
   fetch("../users/data.json")
    .then(response => response.json())
    .then(data => {   
        let foundUser = data.users.find(user => user.email === email && user.password === password);

        if(foundUser) {
            if(foundUser.email === admin.email && foundUser.password === admin.password){

                sessionStorage.setItem("userId", foundUser.id);
                window.location.href = "/pages/admin.html";
            } else {

                sessionStorage.setItem("userId", foundUser.id);
                window.location.href = "/pages/home.html";
            }
        } else {
            notvalid.hidden = false;
        }
    })
    .catch(err => {
        console.error("Fetch error:", err);
        notvalid.textContent = "Unable to load user data.";
        notvalid.hidden = false;
    });

});
