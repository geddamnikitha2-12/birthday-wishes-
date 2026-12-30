// CREATE ANIMATED STARS

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 100; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDelay = Math.random() * 3 + "s";

    starsContainer.appendChild(star);
}


// OPENING SCREEN

const startButton = document.getElementById("startButton");

const openingScreen = document.querySelector(".opening-screen");

const newYearScreen = document.getElementById("newYearScreen");


// PERSONAL NEW YEAR MESSAGE

const message = `Another year has arrived, Sonuu.

I genuinely hope this year brings you the happiness you deserve, the opportunities you've been waiting for and countless little moments that make you smile.

Whatever happens along the way, I hope you never stop believing in yourself. Keep growing, keep exploring and always remember to take care of yourself.

May 2027 become a beautiful chapter in your life. ❤️`;


// START THE EXPERIENCE

startButton.addEventListener("click", () => {

   const backgroundMusic = document.getElementById("backgroundMusic");

backgroundMusic.volume = 0.5;

backgroundMusic.play().catch(error => {
    console.log("Music playback error:", error);
});

    openingScreen.style.transition = "opacity 1.5s ease";

    openingScreen.style.opacity = "0";

    setTimeout(() => {

        openingScreen.style.display = "none";

        newYearScreen.classList.add("active");

        typeMessage();

    }, 1500);

});


// TYPING ANIMATION

function typeMessage() {

    const messageElement = document.getElementById("newYearMessage");

    let index = 0;

    function type() {

        if (index < message.length) {

            messageElement.textContent += message.charAt(index);

            index++;

            setTimeout(type, 38);

       } else {

    console.log("New Year message completed.");

    setTimeout(() => {
        startPhotoGallery();
    }, 2000);

}

    }

    type();

}
// ===================================
// SONUU'S NEW YEAR PHOTO GALLERY
// ===================================

const photos = [
    {
        image: "images/photo1.jpeg",
        title: "A Beautiful Smile",
        message: "Some smiles make an ordinary moment feel a little more special. I hope you always have countless reasons to smile like this."
    },
    {
        image: "images/photo2.jpeg",
        title: "Simply You",
        message: "There is something special about being yourself. Never underestimate the little things that make you who you are."
    },
    {
        image: "images/photo3.jpeg",
        title: "A Little Sunshine",
        message: "I hope you carry this happiness into every new day. May life give you more beautiful moments to remember."
    },
    {
        image: "images/photo4.jpeg",
        title: "Keep Shining",
        message: "Keep growing, keep learning and never stop believing in yourself. There are so many beautiful things waiting ahead."
    },
    {
        image: "images/photo5.jpeg",
        title: "Your Own Kind of Magic",
        message: "Some people have their own way of making moments memorable. Never lose the beautiful person you are."
    },
    {
        image: "images/photo6.jpeg",
        title: "Always Be Happy",
        message: "Whatever this year brings, I hope happiness finds its way to you in the smallest and biggest moments."
    }
];
// ===================================
// PHOTO GALLERY
// ===================================

function startPhotoGallery() {

    newYearScreen.classList.remove("active");

    const gallery = document.getElementById("galleryScreen");
    gallery.classList.add("active");

    let currentPhoto = 0;

    function showPhoto() {

        const card = document.getElementById("photoCard");
        const image = document.getElementById("galleryImage");
        const title = document.getElementById("photoTitle");
        const message = document.getElementById("photoMessage");
        const counter = document.getElementById("photoCounter");

        card.classList.remove("active");

        setTimeout(() => {

            const photo = photos[currentPhoto];

            image.src = photo.image;
            title.textContent = photo.title;
            message.textContent = photo.message;

            counter.textContent =
                String(currentPhoto + 1).padStart(2, "0") +
                " / " +
                String(photos.length).padStart(2, "0");

            card.classList.add("active");

        }, 1000);

        currentPhoto++;

        if (currentPhoto < photos.length) {

            setTimeout(showPhoto, 6500);

        } else {

            setTimeout(() => {
                startFinalScreen();
            }, 6500);

        }
    }

    showPhoto();
}


// ===================================
// FINAL MESSAGE TRANSITION
// ===================================

function startFinalScreen() {

    const gallery = document.getElementById("galleryScreen");
    const finalScreen = document.getElementById("finalScreen");

    gallery.classList.remove("active");

    setTimeout(() => {
        finalScreen.classList.add("active");
        const backgroundMusic = document.getElementById("backgroundMusic");
backgroundMusic.pause();

    }, 1000);

}
/* Floating Hearts Effect */

const heartContainer = document.getElementById("floatingHearts");

function createFloatingHeart() {

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    const hearts = ["♡", "♥", "✧", "✨"];

    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.animationDuration = (7 + Math.random() * 5) + "s";

    heart.style.fontSize = (12 + Math.random() * 15) + "px";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 12000);
}

setInterval(createFloatingHeart, 900);
/* Shooting Stars Effect */

function createShootingStar() {

    const star = document.createElement("div");

    star.classList.add("shooting-star");

    star.style.left = Math.random() * 70 + "vw";
    star.style.top = Math.random() * 40 + "vh";

    document.body.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 2000);
}

setInterval(createShootingStar, 3500);




   