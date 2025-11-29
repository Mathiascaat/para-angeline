/* Música */
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("musicBtn");

musicBtn.onclick = () => {
    if (music.paused) {
        music.play();
        musicBtn.textContent = "🔊";
    } else {
        music.pause();
        musicBtn.textContent = "🔇";
    }
};

/* Movimiento del ramo */
const rose = document.getElementById("rose");
document.addEventListener("mousemove", (e) => {
    let x = (e.clientX / window.innerWidth - 0.5) * 30;
    let y = (e.clientY / window.innerHeight - 0.5) * 30;
    rose.style.transform = `translate(${x}px, ${y}px)`;
});

/* Petalos infinitos */
function createPetal() {
    const p = document.createElement("div");
    p.classList.add("petal");

    p.style.left = Math.random() * window.innerWidth + "px";
    p.style.animationDuration = 6 + Math.random() * 4 + "s";

    document.body.appendChild(p);

    setTimeout(() => p.remove(), 10000);
}

setInterval(createPetal, 500);

/* Modal carta */
const modal = document.getElementById("modal");
const openLetter = document.getElementById("openLetter");
const closeBtn = document.querySelector(".close");

openLetter.onclick = () => modal.style.display = "flex";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };
