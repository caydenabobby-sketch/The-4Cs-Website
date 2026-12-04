/* =========================
   BAND SECTION
========================= */

const bandSection = document.querySelector(".band-section");
const bandIntro = document.querySelector(".band-intro");
const bandMembers = document.querySelectorAll(".band-member");


const progressNumber =
    document.querySelector(".band-progress-number");

const progressFill =
    document.querySelector(".band-progress-fill");


window.addEventListener("scroll", function () {
    
    const sectionTop = bandSection.offsetTop;
    const scrollPosition = window.scrollY;

    const progress =
        scrollPosition - sectionTop;


    const memberProgress = Math.max(
        0,
        Math.min(
            (progress - window.innerHeight) /
            (window.innerHeight * bandMembers.length),
            1
        )
    );


    const currentMember = Math.min(
        Math.floor(
            memberProgress * bandMembers.length
        ) + 1,
        bandMembers.length
    );


    progressNumber.textContent =
        String(currentMember).padStart(2, "0");


    progressFill.style.height =
        `${memberProgress * 100}%`;


    /* =========================
       BAND INTRO
    ========================= */


    if (progress < window.innerHeight) {

        bandIntro.style.opacity = "1";

        bandMembers.forEach(function (member) {
            member.classList.remove("active");
        });

        return;
    }


    /* =========================
       BAND MEMBERS
    ========================= */

    bandIntro.style.opacity = "0";


    const memberIndex = Math.min(
        Math.floor(
            (progress - window.innerHeight) /
            window.innerHeight
        ),
        bandMembers.length - 1
    );


    bandMembers.forEach(function (member, index) {

        if (index === memberIndex) {
            member.classList.add("active");
        } else {
            member.classList.remove("active");
        }

    });


    /* =========================
       PARALLAX
    ========================= */

    bandMembers.forEach(function (member) {

        const rect =
            member.getBoundingClientRect();

        const offset =
            rect.top / window.innerHeight;

        member.style.setProperty(
            "--parallax",
            `${offset * 25}px`
        );

    });

});


/* MUSIC VIDEO SWITCHER */

const musicFrame = document.querySelector(".video-wrapper iframe");
const musicTitle = document.querySelector(".music-info h3");
const musicSong = document.querySelector(".music-song");
const musicVenue = document.querySelector(".music-venue");
const musicButtons = document.querySelectorAll(".music-video");

musicButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const videoId = button.dataset.video;
        const title = button.dataset.title;
        const song = button.dataset.song;
        const venue = button.dataset.venue;

        musicFrame.src = `https://www.youtube.com/embed/${videoId}`;
        musicTitle.textContent = title;
        musicSong.textContent = song;
        musicVenue.textContent = venue;

        musicButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
    });
});



// GALLERY LIGHTBOX

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.querySelector(".lightbox-close");
const lightboxPrev = document.querySelector(".lightbox-prev");
const lightboxNext = document.querySelector(".lightbox-next");

let currentImageIndex = 0;

function showImage(index) {
    currentImageIndex = (index + galleryImages.length) % galleryImages.length;

    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxImg.alt = galleryImages[currentImageIndex].alt;
}

galleryImages.forEach((image, index) => {
    image.addEventListener("click", () => {
        showImage(index);
        lightbox.style.display = "flex";
    });
});

lightboxNext.addEventListener("click", () => {
    showImage(currentImageIndex + 1);
});

lightboxPrev.addEventListener("click", () => {
    showImage(currentImageIndex - 1);
});

lightboxClose.addEventListener("click", () => {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }
});

document.addEventListener("keydown", (event) => {
    if (lightbox.style.display === "flex") {
        if (event.key === "Escape") {
            lightbox.style.display = "none";
        }

        if (event.key === "ArrowRight") {
            showImage(currentImageIndex + 1);
        }

        if (event.key === "ArrowLeft") {
            showImage(currentImageIndex - 1);
        }
    }
});

// MOBILE LIGHTBOX SWIPE

let touchStartX = 0;
let touchEndX = 0;

lightboxImg.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
});

lightboxImg.addEventListener("touchend", (event) => {
    touchEndX = event.changedTouches[0].screenX;

    const swipeDistance = touchEndX - touchStartX;

    if (Math.abs(swipeDistance) > 50) {
        if (swipeDistance < 0) {
            showImage(currentImageIndex + 1);
        } else {
            showImage(currentImageIndex - 1);
        }
    }
});

