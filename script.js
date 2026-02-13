const container = document.querySelector(".hearts-container");

const isBroken = container.classList.contains("broken");
const isLove = container.classList.contains("love");

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    if (isBroken) {
        heart.innerHTML = "💔";
        heart.style.color = "#8b0000";
    } else {
        heart.innerHTML = "❤️";
        heart.style.color = "#cf3961";
    }

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.animationDuration = Math.random() * 3 + 2 + "s";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
}

function createSpark() {
    const spark = document.createElement("div");
    spark.classList.add("spark");

    const colors = ["#ff0055", "#ffcc00", "#00ffff", "#ff66ff", "#ffffff"];
    spark.style.background = colors[Math.floor(Math.random() * colors.length)];

    spark.style.left = Math.random() * 100 + "vw";
    spark.style.top = Math.random() * 100 + "vh";

    container.appendChild(spark);

    setTimeout(() => spark.remove(), 1000);
}

// inimioare peste tot
setInterval(createHeart, 150);

// artificii doar pe pagina "da"
if (isLove) {
    // pagina "da" → de 2x mai multe
    setInterval(createHeart, 75);
} else {
    setInterval(createHeart, 150);
}

// Artificii

if (isLove) {
    // de 2x mai multe artificii
    setInterval(createSpark, 100);
}
