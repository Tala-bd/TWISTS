const megaman = document.querySelector('.megaman');
const audio = document.getElementById("bg-audio");
const title = document.querySelector('.reality');
const titleWidth = title.offsetWidth;
const lineOne = document.querySelector('.one');
const lineTwo = document.querySelector('.two');
const lineThree = document.querySelector('.three');
const lineFour = document.querySelector('.four');
const lineFive = document.querySelector('.five');
const lineSix = document.querySelector('.six');
const lineSeven = document.querySelector('.seven');

audio.addEventListener('ended', () => {
    document.querySelector('.itachi').classList.remove('talking');
});

function moveMegaman() {
    megaman.style.left = "1600px";

    const startTime = performance.now();
    const duration = 2000;

    function syncReveal() {
    const megamanPosition = megaman.getBoundingClientRect();
    const titlePosition = title.getBoundingClientRect();

    const progress = Math.max(0, Math.min(1,
        (megamanPosition.left - titlePosition.left) / titlePosition.width
    ));

    title.style.clipPath =
        `inset(0 ${(1 - progress) * 100}% 0 0)`;

    if (progress < 1) {
        requestAnimationFrame(syncReveal);
    }
}

    requestAnimationFrame(syncReveal);
}
document.addEventListener("click", () => {
    audio.currentTime = 0;

    audio.play().then(() => {
        megaman.style.left = "0px";
        moveMegaman();

   setTimeout(() => {
    lineOne.classList.add('show');
    document.querySelector('.itachi').classList.add('talking');
}, 5000);

setTimeout(() => {
    document.querySelector('.itachi').classList.remove('talking');
}, 11000);

        setTimeout(() => {
            lineTwo.classList.add('show');
        }, 12000);

        setTimeout(() => {
            lineThree.classList.add('show');
        }, 17000);

        setTimeout(() => {
            lineFour.classList.add('show');
        }, 18000);

        setTimeout(() => {
            lineFive.classList.add('show');
        }, 21000);

        setTimeout(() => {
            lineSix.classList.add('show');
        }, 25000);

        setTimeout(() => {
            lineSeven.classList.add('show');
        }, 28000);

    }).catch(error => {
        console.log("Audio could not play:", error);
    });
    // Line 2
setTimeout(() => {
    document.querySelector('.itachi').classList.add('talking');
}, 12000);

setTimeout(() => {
    document.querySelector('.itachi').classList.remove('talking');
}, 15000);

// Line 3
setTimeout(() => {
    document.querySelector('.itachi').classList.add('talking');
}, 17000);

// Line 4
setTimeout(() => {
    document.querySelector('.itachi').classList.add('talking');
}, 18000);

setTimeout(() => {
    document.querySelector('.itachi').classList.remove('talking');
}, 20000);

// Line 5
setTimeout(() => {
    document.querySelector('.itachi').classList.add('talking');
}, 21000);

setTimeout(() => {
    document.querySelector('.itachi').classList.remove('talking');
}, 24000);

// Line 6
setTimeout(() => {
    document.querySelector('.itachi').classList.add('talking');
}, 25000);

setTimeout(() => {
    document.querySelector('.itachi').classList.remove('talking');
}, 27000);

// Line 7
setTimeout(() => {
    document.querySelector('.itachi').classList.add('talking');
}, 28000);

}, { once: true });
