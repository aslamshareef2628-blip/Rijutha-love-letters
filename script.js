"use strict";

/* ============================================================
   RIJUTHA — ROMANTIC DIGITAL LOVE LETTER
   COMPLETE FIXED VANILLA JAVASCRIPT
============================================================ */


/* ============================================================
   CONFIGURATION
============================================================ */

const CONFIG = {
    particles: 55,
    floatingHearts: 12,
    petals: 5,
    heartParticles: 30,
    heartPoints: 5,
    pointDisplayTime: 4200,
    introDelay: 2000
};


/* ============================================================
   LETTER DATA
============================================================ */

const LETTERS = {
    untold: {
        title: "The Things I Never Said",
        eyebrow: "UNTOLD",
        subtitle: "",
        password: "1309",

        content: [
            `There are some things I may never be able to say perfectly, but I want you to know how much you truly mean to me. You became someone incredibly special to me—not because everything was perfect, but because of the little moments, the conversations, the laughter, the memories, and simply having you in my life.`,

            `I don't want to write this with ego, expectations, or the intention of making you feel guilty for anything. I just want to be honest.`,

            `You matter to me more than I can put into words.`,

            `I've made mistakes, I've misunderstood things, and I know there are things I could have handled better. But beneath all of that, there has always been something genuine in the way I cared about you.`,

            `I don't know what the future holds, and I don't want to force it into being something it isn't.`,

            `I just hope that whenever you think of me, you remember that there was someone who genuinely valued you, cared about your happiness, and was grateful for every moment you allowed him to be a part of your life.`,

            `Maybe some feelings are better left untold, but mine were always real. ❤️`
        ]
    },

    sorry: {
        title: "I'm Sorry For The Past",
        eyebrow: "SORRY FOR THE PAST",
        subtitle: "",
        password: "0326",

        content: [
            `I’m sorry for the things I did in the past that hurt you, for the moments when my words or actions made things harder for you, and for the times I failed to understand what you were feeling.`,

            `I know an apology cannot change what happened, but I want you to know that I genuinely understand my mistakes now.`,

            `I’m not saying sorry just to make things okay for the moment. I’m saying it because I truly want to become better.`,

            `I’ve thought a lot about where I went wrong, and I promise myself that I will never repeat those same mistakes again.`,

            `I will learn to understand instead of assuming, to listen instead of reacting, and to respect your feelings instead of letting my emotions control my actions.`,

            `I don’t want to give you empty promises; I want my actions to prove that I’ve learned from the past.`,

            `You never deserved to be hurt by the person who cared about you, and I’m truly sorry for every moment I made you feel that way.`,

            `I can’t change yesterday, but I can make sure I don’t become the same person who caused those moments again. ❤️`
        ]
    },

    promises: {
        title: "Promises I Want To Keep",
        eyebrow: "MY PROMISES",
        subtitle: "",
        password: "1434",

        content: [
            `I don’t want to make promises just because they sound beautiful. I want these to be promises I can actually live by.`,

            `I promise to respect you, your feelings, your space, and your choices, even when things are difficult.`,

            `I promise to listen to you instead of assuming what you feel, and to communicate with patience instead of reacting out of emotion.`,

            `I promise that when I make a mistake, I will accept it instead of defending myself, learn from it, and make sure I don’t repeat it.`,

            `I promise to never intentionally make you feel pressured, uncomfortable, or unheard.`,

            `I promise that I will never walk away from you simply because things become difficult.`,

            `As long as you allow me to be a part of your life, I will stay with the same genuine care I have for you today.`,

            `And no matter how much time passes, I don't think I could ever simply stop loving you. That feeling is something I carry sincerely, and I believe it will stay with me for the rest of my life.`,

            `Most importantly, I promise to let my actions speak louder than my words.`,

            `I know trust and comfort cannot be rebuilt overnight, but I’m willing to be patient and consistent.`,

            `These aren’t promises I expect you to believe just because I wrote them here. I want to earn the right for you to believe them through the way I treat you. ❤️`
        ]
    },

    final: {
        title: "The Final Letter",
        eyebrow: "FINAL LETTER",
        subtitle: "If you read nothing else, I hope you read this one.",
        password: "1326",

        content: [
            `If you’ve reached the end of this, then I hope you can feel the honesty behind every word I’ve written.`,

            `I didn’t make this for you to feel guilty, pressured, or responsible for my feelings. I made it because there are things I’ve carried in my heart that I wanted you to know at least once, properly and honestly.`,

            `I know I haven’t always been the person you deserved me to be. I know there were moments where I made things difficult, where I reacted instead of understanding, and where my actions may have made you question how genuine my feelings were.`,

            `I cannot erase those moments.`,

            `But I can learn from them.`,

            `And I promise you, I never want to be that version of myself again.`,

            `I don't know what your decision will be after this month. Maybe you'll feel that we should leave everything in the past, or maybe somewhere inside you, you'll feel that there is still something worth giving one more chance.`,

            `Whatever you decide, I want you to know that I will respect it.`,

            `But I also want to be honest about something.`,

            `If this chance passes, I don't think I'll simply stop caring about you and pretend that none of this ever mattered.`,

            `I won't chase you or force you to come back.`,

            `I won't disturb your peace.`,

            `But if life ever gives me another opportunity to show you who I can become, I will take it.`,

            `And every time life gives me a reason to become better, I will become better not just for you, but for myself too.`,

            `If you ever look back at me, I don't want you to see the same boy who made mistakes.`,

            `I want you to see someone who understood them, grew from them, and genuinely tried to become worthy of the trust he once had.`,

            `I don't want another chance because I'm afraid of losing you.`,

            `I want a chance because I believe that what we had deserves, at least once, to be looked at with a little more understanding.`,

            `If someday you feel that your heart is ready to give us one last try, I promise I won't take that opportunity for granted.`,

            `And if that day never comes, I'll still be grateful that I met you.`,

            `Because you changed something in me.`,

            `You made me feel things I had never felt before, gave me memories I'll never forget, and taught me that loving someone isn't only about wanting them beside you — it's also about learning how to love them better.`,

            `So I won't ask you to decide anything because of this letter.`,

            `I only want you to remember one thing when you think about me:`,

            `I loved you genuinely.`,

            `I made mistakes genuinely.`,

            `I regretted them genuinely.`,

            `And I am willing to become better genuinely.`,

            `Whatever happens after this month, I hope that somewhere in your heart, you remember the effort behind these words.`,

            `And if there is even a small part of you that ever wonders,`,

            `“What if we tried one more time?”`,

            `I hope you know that I would still be here, not as the same person you knew before, but as someone who learned how much you meant to him and chose to become better because of it.`,

            `I don't know what our future will be.`,

            `But if there is ever another chance, I'll be ready to make it count. ❤️`
        ]
    }
};


/* ============================================================
   SPECIAL HEART MESSAGES
============================================================ */

const HEART_MESSAGES = [
    "For every conversation I'll always remember.",
    "For every laugh that made an ordinary day special.",
    "For every little moment that became a memory.",
    "For everything I never knew how to say.",
    "For the person who became unexpectedly important to me."
];


/* ============================================================
   DOM ELEMENTS
============================================================ */

const openingScreen = document.getElementById("openingScreen");
const menuScreen = document.getElementById("menuScreen");
const letterScreen = document.getElementById("letterScreen");
const heartScreen = document.getElementById("heartScreen");

const fromHeartBtn = document.getElementById("fromHeartBtn");
const justForYouBtn = document.getElementById("justForYouBtn");

const letterButtons =
    document.querySelectorAll(".letter-card[data-letter]");

const passwordModal =
    document.getElementById("passwordModal");

const passwordForm =
    document.getElementById("passwordForm");

const passwordInput =
    document.getElementById("passwordInput");

const passwordClose =
    document.getElementById("passwordClose");

const togglePassword =
    document.getElementById("togglePassword");

const passwordError =
    document.getElementById("passwordError");

const letterBackBtn =
    document.getElementById("letterBackBtn");

const letterCloseBtn =
    document.getElementById("letterCloseBtn");

const letterTitle =
    document.getElementById("letterTitle");

const letterEyebrow =
    document.getElementById("letterEyebrow");

const letterSubtitle =
    document.getElementById("letterSubtitle");

const letterBody =
    document.getElementById("letterBody");

const letterCounter =
    document.getElementById("letterCounter");

const letterScroll =
    document.getElementById("letterScroll");

const readingProgress =
    document.getElementById("readingProgress");

const giantHeart =
    document.getElementById("giantHeart");

const heartIntro =
    document.getElementById("heartIntro");

const heartExperience =
    document.getElementById("heartExperience");

const heartResponse =
    document.getElementById("heartResponse");

const heartYours =
    document.getElementById("heartYours");

const heartPoints =
    document.getElementById("heartPoints");

const finalHeartMessage =
    document.getElementById("finalHeartMessage");

const heartBackBtn =
    document.getElementById("heartBackBtn");

const heartParticleField =
    document.getElementById("heartParticleField");

const heartOrbit =
    document.getElementById("heartOrbit");


/* ============================================================
   STATE
============================================================ */

/*
   IMPORTANT FIX:

   pendingLetter stores the selected letter.

   We NEVER clear pendingLetter until AFTER we have copied
   it into a local variable.

   This prevents the password modal from losing the selected
   letter before openLetter() is called.
*/

let currentLetter = null;
let pendingLetter = null;

let heartPointInteractions = 0;
let heartTouchCount = 0;

let finalAnimationStarted = false;

let pointMessageTimer = null;


/* ============================================================
   UTILITY
============================================================ */

function wait(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}


/* ============================================================
   SCREEN NAVIGATION
============================================================ */

function showScreen(screenToShow) {

    const screens = [
        openingScreen,
        menuScreen,
        letterScreen,
        heartScreen
    ];

    screens.forEach(screen => {

        if (screen === screenToShow) {

            screen.hidden = false;

            requestAnimationFrame(() => {
                screen.classList.add("active");
            });

        } else {

            screen.classList.remove("active");

            setTimeout(() => {

                if (!screen.classList.contains("active")) {
                    screen.hidden = true;
                }

            }, 700);
        }
    });
}


/* ============================================================
   OPENING BUTTON
============================================================ */

fromHeartBtn.addEventListener("click", async () => {

    createClickHearts(fromHeartBtn);

    fromHeartBtn.disabled = true;

    await wait(350);

    showScreen(menuScreen);

    fromHeartBtn.disabled = false;
});


/* ============================================================
   LETTER BUTTONS
============================================================ */

letterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const letterKey =
            button.dataset.letter;

        if (!LETTERS[letterKey]) {
            console.error(
                "Letter not found:",
                letterKey
            );
            return;
        }

        openPasswordModal(letterKey);
    });
});


/* ============================================================
   OPEN PASSWORD MODAL
============================================================ */

function openPasswordModal(letterKey) {

    /*
       IMPORTANT:

       Save the letter key here.
       Example:

       untold -> "untold"
       sorry -> "sorry"
       promises -> "promises"
       final -> "final"
    */

    pendingLetter = letterKey;

    passwordInput.value = "";

    passwordError.textContent = "";

    passwordError.classList.remove("shake");

    passwordInput.type = "password";

    togglePassword.textContent = "Show";

    togglePassword.setAttribute(
        "aria-label",
        "Show password"
    );

    passwordModal.hidden = false;

    requestAnimationFrame(() => {
        passwordInput.focus();
    });
}


/* ============================================================
   CLOSE PASSWORD MODAL
============================================================ */

function closePasswordModal() {

    passwordModal.hidden = true;

    passwordInput.value = "";

    passwordError.textContent = "";

    /*
       IMPORTANT:

       We intentionally DO NOT clear pendingLetter here.

       The password submit function saves the letter first,
       then closes the modal.

       This prevents the original bug.
    */
}


/* ============================================================
   PASSWORD CLOSE BUTTON
============================================================ */

passwordClose.addEventListener(
    "click",
    () => {

        closePasswordModal();

        /*
           User manually cancelled the modal,
           so now it is safe to clear the selection.
        */

        pendingLetter = null;
    }
);


/* ============================================================
   CLICK OUTSIDE PASSWORD MODAL
============================================================ */

passwordModal.addEventListener(
    "click",
    event => {

        if (event.target === passwordModal) {

            closePasswordModal();

            pendingLetter = null;
        }
    }
);


/* ============================================================
   SHOW / HIDE PASSWORD
============================================================ */

togglePassword.addEventListener(
    "click",
    () => {

        const currentlyHidden =
            passwordInput.type === "password";

        if (currentlyHidden) {

            passwordInput.type = "text";

            togglePassword.textContent = "Hide";

            togglePassword.setAttribute(
                "aria-label",
                "Hide password"
            );

        } else {

            passwordInput.type = "password";

            togglePassword.textContent = "Show";

            togglePassword.setAttribute(
                "aria-label",
                "Show password"
            );
        }
    }
);


/* ============================================================
   PASSWORD SUBMISSION
============================================================ */

passwordForm.addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        /*
           Safety check.
        */

        if (!pendingLetter) {

            passwordError.textContent =
                "Please select a letter first.";

            return;
        }


        /*
           IMPORTANT:

           Save pendingLetter BEFORE doing anything else.

           This is the actual fix.
        */

        const letterToOpen =
            pendingLetter;


        /*
           Verify the selected letter exists.
        */

        if (!LETTERS[letterToOpen]) {

            passwordError.textContent =
                "Something went wrong. Please try again.";

            console.error(
                "Invalid letter:",
                letterToOpen
            );

            return;
        }


        /*
           Get the correct password.
        */

        const correctPassword =
            LETTERS[letterToOpen].password;


        /*
           Get what the user typed.
        */

        const enteredPassword =
            passwordInput.value.trim();


        /*
           WRONG PASSWORD
        */

        if (enteredPassword !== correctPassword) {

            passwordError.textContent =
                "Not quite... try again ❤️";

            passwordError.classList.remove(
                "shake"
            );

            void passwordError.offsetWidth;

            passwordError.classList.add(
                "shake"
            );

            passwordInput.focus();

            return;
        }


        /*
           CORRECT PASSWORD
        */

        passwordError.textContent =
            "Unlocked gently ❤️";


        passwordInput.style.boxShadow =
            "0 0 30px rgba(220, 45, 85, .45)";


        createUnlockHearts();


        await wait(650);


        passwordInput.style.boxShadow = "";


        /*
           IMPORTANT FIX:

           We already saved:

           const letterToOpen = pendingLetter;

           So even if the modal is closed, we still know
           exactly which letter must be opened.
        */

        closePasswordModal();


        /*
           Now open the correct letter.
        */

        openLetter(letterToOpen);


        /*
           Clear the pending selection AFTER opening.
        */

        pendingLetter = null;
    }
);


/* ============================================================
   OPEN LETTER
============================================================ */

function openLetter(letterKey) {

    console.log(
        "Opening letter:",
        letterKey
    );


    const letter =
        LETTERS[letterKey];


    if (!letter) {

        console.error(
            "Cannot open letter. Invalid key:",
            letterKey
        );

        return;
    }


    currentLetter = letterKey;


    /*
       Set title.
    */

    letterTitle.textContent =
        letter.title;


    /*
       Set eyebrow.
    */

    letterEyebrow.textContent =
        letter.eyebrow;


    /*
       Set subtitle.
    */

    letterSubtitle.textContent =
        letter.subtitle;


    /*
       Hide subtitle when empty.
    */

    if (letter.subtitle) {

        letterSubtitle.style.display =
            "block";

    } else {

        letterSubtitle.style.display =
            "none";
    }


    /*
       Clear previous letter.
    */

    letterBody.innerHTML = "";


    /*
       Create paragraphs.
    */

    letter.content.forEach(
        paragraph => {

            const p =
                document.createElement("p");

            p.textContent =
                paragraph;

            letterBody.appendChild(p);
        }
    );


    /*
       Signature is already inside HTML.
    */


    letterCounter.textContent =
        `${letter.eyebrow} • A letter from Shareef`;


    /*
       Reset reading position.
    */

    letterScroll.scrollTop = 0;

    readingProgress.style.width =
        "0%";


    /*
       Show letter screen.
    */

    showScreen(letterScreen);


    /*
       Make absolutely sure the scroll position
       is reset after the screen becomes visible.
    */

    setTimeout(() => {

        letterScroll.scrollTop = 0;

        readingProgress.style.width =
            "0%";

    }, 50);
}


/* ============================================================
   BACK TO MENU
============================================================ */

function returnToMenu() {

    currentLetter = null;

    showScreen(menuScreen);
}


letterBackBtn.addEventListener(
    "click",
    returnToMenu
);


letterCloseBtn.addEventListener(
    "click",
    returnToMenu
);


/* ============================================================
   READING PROGRESS
============================================================ */

letterScroll.addEventListener(
    "scroll",
    () => {

        const scrollTop =
            letterScroll.scrollTop;

        const scrollHeight =
            letterScroll.scrollHeight;

        const clientHeight =
            letterScroll.clientHeight;

        const maxScroll =
            scrollHeight - clientHeight;


        if (maxScroll <= 0) {

            readingProgress.style.width =
                "100%";

            return;
        }


        const progress =
            (scrollTop / maxScroll) * 100;


        readingProgress.style.width =
            `${Math.min(
                100,
                Math.max(0, progress)
            )}%`;
    },
    {
        passive: true
    }
);


/* ============================================================
   JUST FOR YOU
============================================================ */

justForYouBtn.addEventListener(
    "click",
    openHeartExperience
);


async function openHeartExperience() {

    resetHeartExperience();

    showScreen(heartScreen);


    await wait(450);


    createHeartParticles();


    await wait(CONFIG.introDelay);


    heartIntro.classList.add("hide");


    await wait(700);


    heartExperience.classList.add(
        "visible"
    );
}


/* ============================================================
   RESET HEART EXPERIENCE
============================================================ */

function resetHeartExperience() {

    clearTimeout(pointMessageTimer);


    heartTouchCount = 0;

    heartPointInteractions = 0;

    finalAnimationStarted = false;


    heartIntro.classList.remove(
        "hide"
    );


    heartExperience.classList.remove(
        "visible"
    );


    heartResponse.classList.remove(
        "visible"
    );


    heartYours.classList.remove(
        "visible"
    );


    heartResponse.textContent = "";

    heartYours.textContent = "";


    finalHeartMessage.classList.remove(
        "visible"
    );


    heartPoints.innerHTML = "";

    heartParticleField.innerHTML = "";

    heartOrbit.innerHTML = "";


    giantHeart.classList.remove(
        "touched"
    );


    giantHeart.style.animation = "";

    giantHeart.style.transform = "";

    giantHeart.style.filter = "";

    giantHeart.style.boxShadow = "";


    heartPoints.style.opacity = "";

    heartPoints.style.display = "";

    heartPoints.style.pointerEvents =
        "";


    createOrbitStars();

    createHeartPoints();
}


/* ============================================================
   ORBIT STARS
============================================================ */

function createOrbitStars() {

    heartOrbit.innerHTML = "";


    for (let i = 0; i < 3; i++) {

        const star =
            document.createElement("span");

        star.className =
            "orbit-star";

        heartOrbit.appendChild(star);
    }
}


/* ============================================================
   HEART BACK BUTTON
============================================================ */

heartBackBtn.addEventListener(
    "click",
    () => {

        resetHeartExperience();

        showScreen(menuScreen);
    }
);


/* ============================================================
   GIANT HEART INTERACTION
============================================================ */

giantHeart.addEventListener(
    "click",
    handleHeartTouch
);


giantHeart.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();

            handleHeartTouch();
        }
    }
);


function handleHeartTouch() {

    if (finalAnimationStarted) {
        return;
    }


    heartTouchCount++;


    giantHeart.classList.remove(
        "touched"
    );


    void giantHeart.offsetWidth;


    giantHeart.classList.add(
        "touched"
    );


    createHeartRipple();

    createSmallHeartBurst();


    /*
       First heart touch.
    */

    if (heartTouchCount === 1) {

        heartResponse.textContent =
            "If I could put everything I feel into one heart, it would still not be enough. ❤️";


        heartResponse.classList.add(
            "visible"
        );


        setTimeout(() => {

            heartYours.textContent =
                "This one is yours.";


            heartYours.classList.add(
                "visible"
            );

        }, 900);
    }


    /*
       After all points are discovered
       and the heart is touched enough,
       start final experience.
    */

    if (
        heartPointInteractions >=
        CONFIG.heartPoints &&
        heartTouchCount >= 3
    ) {

        setTimeout(() => {

            if (!finalAnimationStarted) {

                startFinalHeartAnimation();
            }

        }, 900);
    }
}


/* ============================================================
   HEART PARTICLES
============================================================ */

function createHeartParticles() {

    heartParticleField.innerHTML = "";


    const fragment =
        document.createDocumentFragment();


    for (
        let i = 0;
        i < CONFIG.heartParticles;
        i++
    ) {

        const particle =
            document.createElement("span");


        particle.className =
            "heart-particle";


        particle.style.left =
            `${Math.random() * 100}%`;


        particle.style.top =
            `${Math.random() * 100}%`;


        particle.style.setProperty(
            "--size",
            `${1 + Math.random() * 3}px`
        );


        particle.style.setProperty(
            "--opacity",
            `${0.15 + Math.random() * 0.5}`
        );


        particle.style.setProperty(
            "--duration",
            `${4 + Math.random() * 7}s`
        );


        particle.style.setProperty(
            "--move-x",
            `${-30 + Math.random() * 60}px`
        );


        particle.style.animationDelay =
            `${-Math.random() * 8}s`;


        fragment.appendChild(
            particle
        );
    }


    heartParticleField.appendChild(
        fragment
    );
}


/* ============================================================
   HEART POINTS
============================================================ */

function createHeartPoints() {

    heartPoints.innerHTML = "";


    const positions = [
        {
            left: "29%",
            top: "35%"
        },
        {
            left: "67%",
            top: "31%"
        },
        {
            left: "21%",
            top: "55%"
        },
        {
            left: "76%",
            top: "57%"
        },
        {
            left: "50%",
            top: "72%"
        }
    ];


    positions.forEach(
        (position, index) => {

            const point =
                document.createElement("button");


            point.type = "button";

            point.className =
                "heart-point";


            point.setAttribute(
                "aria-label",
                `Heart message ${index + 1}`
            );


            point.style.left =
                position.left;


            point.style.top =
                position.top;


            point.style.animationDelay =
                `${index * 0.3}s`;


            point.dataset.message =
                HEART_MESSAGES[index];


            point.addEventListener(
                "click",
                event => {

                    event.stopPropagation();


                    if (
                        point.dataset.used ===
                        "true"
                    ) {
                        return;
                    }


                    showHeartPointMessage(
                        point,
                        point.dataset.message
                    );
                }
            );


            heartPoints.appendChild(point);
        }
    );
}


/* ============================================================
   HEART POINT MESSAGE
============================================================ */

function showHeartPointMessage(
    point,
    message
) {

    heartPointInteractions++;


    point.dataset.used =
        "true";


    const rect =
        point.getBoundingClientRect();


    const messageCard =
        document.createElement("div");


    messageCard.className =
        "point-message";


    messageCard.textContent =
        message;


    document.body.appendChild(
        messageCard
    );


    const cardRect =
        messageCard.getBoundingClientRect();


    const margin = 12;


    let left =
        rect.left +
        rect.width / 2 -
        cardRect.width / 2;


    let top =
        rect.top -
        cardRect.height -
        20;


    left =
        Math.max(
            margin,
            Math.min(
                left,
                window.innerWidth -
                cardRect.width -
                margin
            )
        );


    if (top < margin) {

        top =
            rect.bottom + 20;
    }


    messageCard.style.left =
        `${left}px`;


    messageCard.style.top =
        `${top}px`;


    clearTimeout(pointMessageTimer);


    pointMessageTimer =
        setTimeout(() => {

            messageCard.classList.add(
                "fade-out"
            );


            setTimeout(() => {

                messageCard.remove();

            }, 700);

        }, CONFIG.pointDisplayTime);
}


/* ============================================================
   HEART RIPPLE
============================================================ */

function createHeartRipple() {

    const ripple =
        document.createElement("span");


    ripple.style.position =
        "fixed";


    ripple.style.left =
        "50%";


    ripple.style.top =
        "50%";


    ripple.style.width =
        "80px";


    ripple.style.height =
        "80px";


    ripple.style.borderRadius =
        "50%";


    ripple.style.border =
        "1px solid rgba(232, 53, 91, .55)";


    ripple.style.pointerEvents =
        "none";


    ripple.style.zIndex =
        "40";


    ripple.style.transform =
        "translate(-50%, -50%) scale(.4)";


    ripple.style.opacity =
        "0.8";


    ripple.style.transition =
        "transform 1000ms ease-out, opacity 1000ms ease-out";


    document.body.appendChild(
        ripple
    );


    requestAnimationFrame(() => {

        ripple.style.transform =
            "translate(-50%, -50%) scale(6)";


        ripple.style.opacity =
            "0";
    });


    setTimeout(() => {

        ripple.remove();

    }, 1100);
}


/* ============================================================
   SMALL HEART BURST
============================================================ */

function createSmallHeartBurst() {

    const total = 14;


    for (let i = 0; i < total; i++) {

        const heart =
            document.createElement("span");


        heart.className =
            "release-heart";


        heart.textContent =
            "♥";


        const angle =
            (Math.PI * 2 * i) /
            total;


        const distance =
            100 +
            Math.random() * 120;


        const moveX =
            Math.cos(angle) *
            distance;


        const moveY =
            Math.sin(angle) *
            distance;


        heart.style.left =
            "50%";


        heart.style.top =
            "50%";


        heart.style.setProperty(
            "--size",
            `${7 + Math.random() * 9}px`
        );


        heart.style.setProperty(
            "--move-x",
            `${moveX}px`
        );


        heart.style.setProperty(
            "--move-y",
            `${moveY}px`
        );


        heart.style.setProperty(
            "--rotate",
            `${-60 + Math.random() * 120}deg`
        );


        heart.style.setProperty(
            "--duration",
            `${900 + Math.random() * 500}ms`
        );


        document.body.appendChild(
            heart
        );


        setTimeout(() => {

            heart.remove();

        }, 1500);
    }
}


/* ============================================================
   FINAL HEART ANIMATION
============================================================ */

async function startFinalHeartAnimation() {

    if (finalAnimationStarted) {
        return;
    }


    finalAnimationStarted = true;


    heartResponse.classList.remove(
        "visible"
    );


    heartYours.classList.remove(
        "visible"
    );


    giantHeart.style.animation =
        "none";


    giantHeart.style.transform =
        "rotate(-45deg) scale(1.15)";


    giantHeart.style.filter =
        "brightness(1.3) saturate(1.2)";


    giantHeart.style.boxShadow =
        `
        -18px 20px 55px rgba(0,0,0,.75),
        inset 14px 15px 35px rgba(255,110,137,.18),
        inset -20px -22px 45px rgba(38,0,10,.48),
        0 0 80px rgba(224,35,78,.72),
        0 0 180px rgba(160,8,40,.45)
        `;


    await wait(700);


    releaseEverythingFromHeart();


    await wait(1800);


    finalHeartMessage.classList.add(
        "visible"
    );


    heartPoints.style.opacity =
        "0";


    heartPoints.style.pointerEvents =
        "none";


    setTimeout(() => {

        heartPoints.style.display =
            "none";

    }, 700);
}


/* ============================================================
   RELEASE EVERYTHING FROM HEART
============================================================ */

function releaseEverythingFromHeart() {

    const totalHearts =
        window.innerWidth < 600
            ? 110
            : 180;


    const totalParticles =
        window.innerWidth < 600
            ? 80
            : 120;


    const originX =
        window.innerWidth / 2;


    const originY =
        window.innerHeight / 2;


    /*
       RELEASE HEARTS
    */

    for (
        let i = 0;
        i < totalHearts;
        i++
    ) {

        const heart =
            document.createElement("span");


        heart.className =
            "release-heart";


        heart.textContent =
            Math.random() > 0.12
                ? "♥"
                : "♡";


        heart.style.left =
            `${originX}px`;


        heart.style.top =
            `${originY}px`;


        const angle =
            Math.random() *
            Math.PI *
            2;


        const distance =
            100 +
            Math.random() *
            Math.max(
                window.innerWidth,
                window.innerHeight
            ) *
            0.75;


        const moveX =
            Math.cos(angle) *
            distance;


        const moveY =
            Math.sin(angle) *
            distance;


        heart.style.setProperty(
            "--size",
            `${5 + Math.random() * 13}px`
        );


        heart.style.setProperty(
            "--move-x",
            `${moveX}px`
        );


        heart.style.setProperty(
            "--move-y",
            `${moveY}px`
        );


        heart.style.setProperty(
            "--rotate",
            `${-120 + Math.random() * 240}deg`
        );


        heart.style.setProperty(
            "--duration",
            `${1800 + Math.random() * 2800}ms`
        );


        heart.style.animationDelay =
            `${Math.random() * 700}ms`;


        document.body.appendChild(
            heart
        );


        setTimeout(() => {

            heart.remove();

        }, 5500);
    }


    /*
       RELEASE PARTICLES
    */

    for (
        let i = 0;
        i < totalParticles;
        i++
    ) {

        const particle =
            document.createElement("span");


        particle.className =
            "release-particle";


        particle.style.left =
            `${originX}px`;


        particle.style.top =
            `${originY}px`;


        const angle =
            Math.random() *
            Math.PI *
            2;


        const distance =
            80 +
            Math.random() * 600;


        particle.style.setProperty(
            "--size",
            `${1 + Math.random() * 4}px`
        );


        particle.style.setProperty(
            "--move-x",
            `${Math.cos(angle) * distance}px`
        );


        particle.style.setProperty(
            "--move-y",
            `${Math.sin(angle) * distance}px`
        );


        particle.style.setProperty(
            "--duration",
            `${1200 + Math.random() * 2300}ms`
        );


        document.body.appendChild(
            particle
        );


        setTimeout(() => {

            particle.remove();

        }, 4500);
    }
}


/* ============================================================
   GLOBAL RIPPLE EFFECT
============================================================ */

document
    .querySelectorAll(".ripple-button")
    .forEach(button => {

        button.addEventListener(
            "click",
            createRipple
        );

    });


function createRipple(event) {

    const button =
        event.currentTarget;


    const rect =
        button.getBoundingClientRect();


    const ripple =
        document.createElement("span");


    ripple.className =
        "ripple";


    ripple.style.left =
        `${event.clientX - rect.left}px`;


    ripple.style.top =
        `${event.clientY - rect.top}px`;


    button.appendChild(
        ripple
    );


    setTimeout(() => {

        ripple.remove();

    }, 750);
}


/* ============================================================
   CLICK HEARTS
============================================================ */

function createClickHearts(button) {

    const rect =
        button.getBoundingClientRect();


    for (let i = 0; i < 9; i++) {

        const heart =
            document.createElement("span");


        heart.className =
            "release-heart";


        heart.textContent =
            "♥";


        heart.style.left =
            `${rect.left + rect.width / 2}px`;


        heart.style.top =
            `${rect.top + rect.height / 2}px`;


        heart.style.setProperty(
            "--size",
            `${7 + Math.random() * 9}px`
        );


        heart.style.setProperty(
            "--move-x",
            `${-100 + Math.random() * 200}px`
        );


        heart.style.setProperty(
            "--move-y",
            `${-70 - Math.random() * 100}px`
        );


        heart.style.setProperty(
            "--rotate",
            `${-100 + Math.random() * 200}deg`
        );


        heart.style.setProperty(
            "--duration",
            `${700 + Math.random() * 500}ms`
        );


        document.body.appendChild(
            heart
        );


        setTimeout(() => {

            heart.remove();

        }, 1500);
    }
}


/* ============================================================
   UNLOCK HEARTS
============================================================ */

function createUnlockHearts() {

    const modal =
        document.querySelector(
            ".password-modal"
        );


    if (!modal) {
        return;
    }


    const rect =
        modal.getBoundingClientRect();


    for (let i = 0; i < 12; i++) {

        const heart =
            document.createElement("span");


        heart.className =
            "release-heart";


        heart.textContent =
            "♥";


        heart.style.left =
            `${rect.left + rect.width / 2}px`;


        heart.style.top =
            `${rect.top + 90}px`;


        heart.style.setProperty(
            "--size",
            `${6 + Math.random() * 10}px`
        );


        heart.style.setProperty(
            "--move-x",
            `${-120 + Math.random() * 240}px`
        );


        heart.style.setProperty(
            "--move-y",
            `${-100 - Math.random() * 100}px`
        );


        heart.style.setProperty(
            "--rotate",
            `${-120 + Math.random() * 240}deg`
        );


        heart.style.setProperty(
            "--duration",
            `${700 + Math.random() * 700}ms`
        );


        document.body.appendChild(
            heart
        );


        setTimeout(() => {

            heart.remove();

        }, 1700);
    }
}


/* ============================================================
   BACKGROUND PARTICLES
============================================================ */

function createBackgroundParticles() {

    const container =
        document.getElementById(
            "particleField"
        );


    if (!container) {
        return;
    }


    const fragment =
        document.createDocumentFragment();


    for (
        let i = 0;
        i < CONFIG.particles;
        i++
    ) {

        const particle =
            document.createElement("span");


        particle.className =
            "particle";


        particle.style.left =
            `${Math.random() * 100}%`;


        particle.style.top =
            `${Math.random() * 100}%`;


        particle.style.setProperty(
            "--duration",
            `${6 + Math.random() * 10}s`
        );


        particle.style.setProperty(
            "--opacity",
            `${0.15 + Math.random() * 0.5}`
        );


        particle.style.setProperty(
            "--move-x",
            `${-40 + Math.random() * 80}px`
        );


        particle.style.animationDelay =
            `${-Math.random() * 12}s`;


        fragment.appendChild(
            particle
        );
    }


    container.appendChild(
        fragment
    );
}


/* ============================================================
   FLOATING HEARTS
============================================================ */

function createFloatingHearts() {

    const container =
        document.getElementById(
            "floatingHearts"
        );


    if (!container) {
        return;
    }


    const fragment =
        document.createDocumentFragment();


    for (
        let i = 0;
        i < CONFIG.floatingHearts;
        i++
    ) {

        const heart =
            document.createElement("span");


        heart.className =
            "floating-heart";


        heart.textContent =
            Math.random() > 0.25
                ? "♥"
                : "♡";


        heart.style.left =
            `${Math.random() * 100}%`;


        heart.style.bottom =
            `${-10 - Math.random() * 20}%`;


        heart.style.setProperty(
            "--size",
            `${8 + Math.random() * 12}px`
        );


        heart.style.setProperty(
            "--duration",
            `${15 + Math.random() * 15}s`
        );


        heart.style.setProperty(
            "--move-x",
            `${-70 + Math.random() * 140}px`
        );


        heart.style.setProperty(
            "--rotate",
            `${-40 + Math.random() * 80}deg`
        );


        heart.style.animationDelay =
            `${-Math.random() * 20}s`;


        fragment.appendChild(
            heart
        );
    }


    container.appendChild(
        fragment
    );
}


/* ============================================================
   ROSE PETALS
============================================================ */

function createRosePetals() {

    const container =
        document.getElementById(
            "petalField"
        );


    if (!container) {
        return;
    }


    const fragment =
        document.createDocumentFragment();


    for (
        let i = 0;
        i < CONFIG.petals;
        i++
    ) {

        const petal =
            document.createElement("span");


        petal.className =
            "rose-petal";


        petal.style.left =
            `${Math.random() * 100}%`;


        petal.style.top =
            `${-20 - Math.random() * 20}%`;


        petal.style.setProperty(
            "--duration",
            `${22 + Math.random() * 12}s`
        );


        petal.style.setProperty(
            "--move-x",
            `${-100 + Math.random() * 200}px`
        );


        petal.style.animationDelay =
            `${-Math.random() * 25}s`;


        fragment.appendChild(
            petal
        );
    }


    container.appendChild(
        fragment
    );
}


/* ============================================================
   ESCAPE KEY
============================================================ */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            !passwordModal.hidden
        ) {

            closePasswordModal();

            pendingLetter = null;
        }
    }
);


/* ============================================================
   VISIBILITY / PERFORMANCE
============================================================ */

document.addEventListener(
    "visibilitychange",
    () => {

        const animatedElements =
            document.querySelectorAll(
                ".particle, .floating-heart, .rose-petal, .heart-particle"
            );


        animatedElements.forEach(
            element => {

                if (document.hidden) {

                    element.style.animationPlayState =
                        "paused";

                } else {

                    element.style.animationPlayState =
                        "running";
                }
            }
        );
    }
);


/* ============================================================
   INITIALIZE
============================================================ */

function initialize() {

    createBackgroundParticles();

    createFloatingHearts();

    createRosePetals();

    createOrbitStars();

    console.log(
        "❤️ Rijutha Romantic Website loaded successfully."
    );

    console.log(
        "Password mapping:",
        {
            UNTOLD: "1309",
            SORRY_FOR_THE_PAST: "0326",
            MY_PROMISES: "1434",
            FINAL_LETTER: "1326"
        }
    );
}


/* ============================================================
   START WEBSITE
============================================================ */

initialize();