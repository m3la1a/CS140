
document.getElementById("studentForm").addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Collect information
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const major = document.getElementById("major").value;

    // Check required information
    if (name === "" || email === "" || major === "") {
        alert("Please complete all fields!");
        return;
    }

    // Display successful registration
    document.getElementById("message").textContent =
        "Welcome, " + name + "! Your registration is complete.";

    // Clear the form
    document.getElementById("studentForm").reset();

});
