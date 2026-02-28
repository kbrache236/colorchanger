const btn = document.getElementById("btn");

const colors = ["#f8f1f8", "#f2acfe", "#ff00d4", "#ffd0ff", "#fa80dc", "#b89db6", "#978893"];

function randomize() {
    const randomNumber = getRandomNumber();
    document.body.style.backgroundColor = colors[randomNumber];
    document.getElementById("currentColor").innerHTML = colors[randomNumber];
}

function getRandomNumber() {
    return Math.floor(Math.random() * colors.length)
}