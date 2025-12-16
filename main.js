// REGISTRATION
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let username = document.getElementById("regUsername").value.trim();
        let password = document.getElementById("regPassword").value.trim();
        let message = document.getElementById("regMessage");

        if (!username || !password) {
            message.style.color = "red";
            message.textContent = "All fields are required";
            return;
        }

        localStorage.setItem("username", username);
        localStorage.setItem("password", password);

        message.style.color = "green";
        message.textContent = "Registration successful! Go to login.";
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let loginUsername = document.getElementById("loginUsername").value.trim();
        let loginPassword = document.getElementById("loginPassword").value.trim();
        let message = document.getElementById("loginMessage");

        let storedUsername = localStorage.getItem("username");
        let storedPassword = localStorage.getItem("password");

        if (loginUsername === storedUsername && loginPassword === storedPassword) {
            // Save logged-in user
            localStorage.setItem("loggedInUser", loginUsername);

            message.style.color = "green";
            message.textContent = "Login Successful! Redirecting…";

            setTimeout(() => {
                window.location.href = "student_profile.html";
            }, 800);
        } else {
            message.style.color = "red";
            message.textContent = "Invalid Username or Password!";
        }
    });
}
