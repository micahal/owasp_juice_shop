function verify(event) {
    if (event) {
        event.preventDefault(); //empty fields
    }

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (password.length < 8) {
        alert("password must be >= 8 chars");
        return false;
    }

    if (!email.includes("@")) {
        alert("email needs @");
        return false;
    }

    localStorage.setItem("email", email);
    window.location.href = "logged-in.html";
    return true;
}