const openButton = document.getElementById("openLetter");
const envelope = document.querySelector(".envelope");
const letterPage = document.getElementById("letterPage");
const instruction = document.querySelector(".instruction");


// ================================================
// OPEN LETTER
// ================================================

openButton.addEventListener("click", () => {

    // Prevent the seal from being clicked twice
    if (envelope.classList.contains("open")) {
        return;
    }

    // Open the envelope
    envelope.classList.add("open");

    // Fade out the instruction
    instruction.style.opacity = "0";

    // Wait for the envelope animation
    setTimeout(() => {

        // Show the letter
        letterPage.classList.add("visible");

        // Allow scrolling on the letter
        document.body.style.overflow = "hidden";

    }, 900);

});


// ================================================
// THANGO NAME EXPERIENCE
// ================================================

const openThango = document.getElementById("openThango");
const thangoPage = document.getElementById("thangoPage");
const thangoStart = document.getElementById("thangoStart");


// Open Thango experience

openThango.addEventListener("click", () => {

    thangoPage.classList.add("visible");

    document.body.style.overflow = "hidden";

});


// ================================================
// SCROLL TO THANGO MEANING
// ================================================

thangoStart.addEventListener("click", () => {

    const thangoMeaning = document.querySelector(".thango-meaning");

    thangoMeaning.scrollIntoView({
        behavior: "smooth"
    });

});
