document.getElementById("loginBtn").addEventListener("click", function (event) {

    event.preventDefault(); // Prevent form submission

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    sessionStorage.setItem("loggedIn", "true");

    window.location.href = "index.html";
});