document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault(); // împiedică trimiterea default a formularului

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    // aici setezi datele tale de login
    const correctUser = "ClanulMuia";
    const correctPass = "TypeShit";

    if (user === correctUser && pass === correctPass) {
        // dacă e corect -> redirect la invitație
        window.location.href = "https://noobkzn.github.io/Nu-e-hack-frate/";
    } else {
        alert("Username sau parolă greșită!");
    }
});
