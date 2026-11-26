
function register(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let existingUser = users.find(function(user) {
        return user.email === email;
    });

    if (existingUser) {
        alert("Email already registered!");
        return;
    }

    let newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");

    window.location.href = "login.html";
}


function login(event) {

    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let foundUser = users.find(function(user) {
        return user.email === email &&
               user.password === password;
    });

    if (foundUser) {

        localStorage.setItem("loggedInUser",
            JSON.stringify(foundUser));

        alert("Login successful!");

        window.location.href = "index.html";

    } else {

        document.getElementById("message").innerText =
            "Invalid email or password!";

    }
}
