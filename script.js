
let currentPage = 1;
const totalPages = 7;

const pages = document.querySelectorAll(".page");
const pageCount = document.getElementById("pageCount");
const progressBar = document.getElementById("progressBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function goToPage(number) {

    if (number < 1 || number > totalPages) return;

    pages.forEach(page => {
        page.classList.remove("active");
    });

    currentPage = number;

    const selectedPage =
        document.getElementById(`page${currentPage}`);

    selectedPage.classList.remove("active");

    // Restart transition when revisiting a page
    void selectedPage.offsetWidth;

    selectedPage.classList.add("active");

    pageCount.textContent =
        `${String(currentPage).padStart(2, "0")} / 07`;

    progressBar.style.width =
        `${(currentPage / totalPages) * 100}%`;

    prevBtn.style.visibility =
        currentPage === 1 ? "hidden" : "visible";

    nextBtn.style.visibility =
        currentPage === totalPages ? "hidden" : "visible";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function nextPage() {
    goToPage(currentPage + 1);
}

function prevPage() {
    goToPage(currentPage - 1);
}

// BACKGROUND STARS

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 65; i++) {

    const star = document.createElement("span");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay =
        Math.random() * 3 + "s";

    starsContainer.appendChild(star);
}

// BACKGROUND MUSIC


const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

async function startMusic() {
    try {
        await music.play();
        musicBtn.textContent = "♫ MUSIC ON";
    } catch (error) {
        musicBtn.textContent = "♫ TAP TO PLAY";
    }
}

// Try playing as soon as the website loads
startMusic();

// If autoplay is blocked, start music on first interaction
document.addEventListener("click", startMusic, {
    once: true
});

async function toggleMusic() {

    if (music.paused) {
        await startMusic();
    } else {
        music.pause();
        musicBtn.textContent = "♫ MUSIC OFF";
    }

}


// INITIAL PAGE

goToPage(1);
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".gallery img").forEach(img => {

    img.addEventListener("click", () => {
        lightboxImage.src = img.src;
        lightbox.classList.add("show");
    });

});

document.getElementById("closeLightbox").addEventListener("click", () => {
    lightbox.classList.remove("show");
    lightboxImage.src = "";
});

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.classList.remove("show");
        lightboxImage.src = "";
    }
});
const PASSWORD = "252627";

function checkPassword() {
    const enteredPassword =
        document.getElementById("sitePassword").value;

    if (enteredPassword === PASSWORD) {
        document.getElementById("passwordScreen").style.display = "none";

        document.getElementById("websiteContent").style.display = "block";
    } else {
        document.getElementById("error").textContent =
            "Wrong password! Try again ❤️";
    }
}