// Get logged-in username
const loggedInUser = localStorage.getItem("loggedInUser");

// If not logged in, redirect
if (!loggedInUser) {
    window.location.href = "index.html";
}

// Update name fields
document.getElementById("studentNameTop").textContent = "Hello, " + loggedInUser;
document.getElementById("studentName").textContent = loggedInUser;

// Example details (static)
document.getElementById("studentID").textContent = "ID: STU" + Math.floor(Math.random()*999999);
document.getElementById("studentEmail").textContent = loggedInUser + "@university.edu";
document.getElementById("studentCourse").textContent = "MCA";
document.getElementById("studentSemester").textContent = "1st";
document.getElementById("studentGPA").textContent = "3.89";

// Logout
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}
