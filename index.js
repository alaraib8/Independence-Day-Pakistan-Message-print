function showMessage() {
    let name = document.getElementById("nameInput").value;
    if (name.trim() === "") {
        document.getElementById("message").innerHTML = "Please enter your name!";
    } else {
        document.getElementById("message").innerHTML = "🎉 Jashan-e-Azadi Mubarak, " + name + "! 🎉";
    }
}
