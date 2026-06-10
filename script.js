/* ==========================================
   ENGAGEMENT WEBSITE - SCRIPT.JS
   Chintala Suresh Babu ❤️ Sreeramula Mounika
========================================== */

/* --------------------------
   TYPEWRITER EFFECT
--------------------------- */

document.addEventListener("DOMContentLoaded", function () {

    const typewriter =
        document.getElementById("typewriter");

    if (typewriter) {

        const text =
            "Welcome To Our Royal Engagement Ceremony";

        let i = 0;

        function typing() {

            if (i < text.length) {

                typewriter.innerHTML +=
                    text.charAt(i);

                i++;

                setTimeout(typing, 80);
            }
        }

        typing();
    }

});

/* --------------------------
   SRI RAMA FALLING LEAVES
--------------------------- */

function createLeaves() {

    for (let i = 0; i < 25; i++) {

        const leaf =
            document.createElement("div");

        leaf.innerHTML =
            "❤️  😍  💖";

        leaf.style.position = "fixed";

        leaf.style.left =
            Math.random() * 100 + "%";

        leaf.style.top = "-50px";

        leaf.style.color = "#FFD700";

        leaf.style.fontSize =
            (14 + Math.random() * 10) + "px";

        leaf.style.zIndex = "999";

        document.body.appendChild(leaf);

        let pos = -50;

        const speed =
            1 + Math.random() * 2;

        const move =
            setInterval(() => {

            pos += speed;

            leaf.style.top =
                pos + "px";

            leaf.style.transform =
                `rotate(${pos}deg)`;

            if (pos > window.innerHeight) {

                clearInterval(move);

                leaf.remove();
            }

        }, 20);
    }
}

/* --------------------------
   GOLD PARTICLES
--------------------------- */

function createParticles() {

    setInterval(() => {

        const particle =
            document.createElement("div");

        particle.style.position =
            "fixed";

        particle.style.width =
            "5px";

        particle.style.height =
            "5px";

        particle.style.borderRadius =
            "50%";

        particle.style.background =
            "gold";

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.bottom =
            "0px";

        particle.style.zIndex =
            "1";

        document.body.appendChild(
            particle
        );

        let pos = 0;

        const move =
            setInterval(() => {

            pos++;

            particle.style.bottom =
                pos + "px";

            particle.style.opacity =
                1 - pos / 600;

            if (pos > 600) {

                clearInterval(move);

                particle.remove();
            }

        }, 15);

    }, 200);
}

/* --------------------------
   FLOATING HEARTS
--------------------------- */

function createHearts() {

    setInterval(() => {

        const heart =
            document.createElement("div");

        heart.innerHTML = "❤";

        heart.style.position =
            "fixed";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.bottom =
            "0px";

        heart.style.fontSize =
            "22px";

        heart.style.color =
            "#FFD700";

        heart.style.zIndex =
            "100";

        document.body.appendChild(
            heart
        );

        let pos = 0;

        const move =
            setInterval(() => {

            pos++;

            heart.style.bottom =
                pos + "px";

            heart.style.opacity =
                1 - pos / 500;

            if (pos > 500) {

                clearInterval(move);

                heart.remove();
            }

        }, 20);

    }, 1500);
}

/* --------------------------
   COUNTDOWN TIMER
--------------------------- */

function startCountdown() {

    const days =
        document.getElementById("days");

    const hours =
        document.getElementById("hours");

    const minutes =
        document.getElementById("minutes");

    const seconds =
        document.getElementById("seconds");

    if (!days) return;

    const targetDate =
        new Date(
            "2026-06-20T11:30:00"
        ).getTime();

    function updateCountdown() {

        const now =
            new Date().getTime();

        const distance =
            targetDate - now;

        if (distance < 0) {

            days.innerHTML = "00";
            hours.innerHTML = "00";
            minutes.innerHTML = "00";
            seconds.innerHTML = "00";

            return;
        }

        days.innerHTML =
            Math.floor(
                distance /
                (1000 * 60 * 60 * 24)
            );

        hours.innerHTML =
            Math.floor(
                (distance %
                (1000 * 60 * 60 * 24))
                /
                (1000 * 60 * 60)
            );

        minutes.innerHTML =
            Math.floor(
                (distance %
                (1000 * 60 * 60))
                /
                (1000 * 60)
            );

        seconds.innerHTML =
            Math.floor(
                (distance %
                (1000 * 60))
                / 1000
            );
    }

    updateCountdown();

    setInterval(
        updateCountdown,
        1000
    );
}

/* --------------------------
   WHATSAPP SHARE
--------------------------- */

function shareInvite() {

    const websiteLink =
        window.location.href;

    const message =

`💍 Engagement Invitation 💍

Chintala Suresh Babu ❤️
&
Sreeramula Mounika

📅 Date:
20 June 2026

⏰ Time:
11:30 AM

📍 Venue:
Seetha Ram Kalyana Mandapam
Balaji 11th Line,
Old Guntur,
Guntur

We warmly invite you
to bless the couple.

${websiteLink}`;

    window.open(
        "https://wa.me/?text=" +
        encodeURIComponent(
            message
        ),
        "_blank"
    );
}

/* --------------------------
   CARD ANIMATION
--------------------------- */

function animateCard() {

    const card =
        document.querySelector(".card");

    if (!card) return;

    card.style.opacity = "0";

    card.style.transform =
        "translateY(50px)";

    setTimeout(() => {

        card.style.transition =
            "all 1.5s ease";

        card.style.opacity = "1";

        card.style.transform =
            "translateY(0px)";

    }, 300);
}

/* --------------------------
   TAB TITLE CHANGE
--------------------------- */

const originalTitle =
    document.title;

window.addEventListener(
    "blur",
    () => {

        document.title =
            "💍 You're Invited!";
    }
);

window.addEventListener(
    "focus",
    () => {

        document.title =
            originalTitle;
    }
);

/* --------------------------
   INITIALIZE
--------------------------- */

window.onload = function () {

    animateCard();

    startCountdown();

    createLeaves();

    createParticles();

    createHearts();

    console.log(
        "Royal Engagement Website Loaded Successfully"
    );
};
