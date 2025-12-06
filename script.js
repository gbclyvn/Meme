// script.js

// 1. Select elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const mainSection = document.getElementById('mainSection');
const resultSection = document.getElementById('result');

// 2. Set initial values
let yesFontSize = 1.2; // Start size sa font (rem)
let yesPadding = 10;   // Start size sa padding (px)
let clickCount = 0;    // Ihap sa clicks

// Mga text nga mugawas sa "No" button
const phrases = [
    "Dli",
    "Sure na?",
    "Weh?",
    "Ayaw pag drama",
    "Hunahunaa tarong",
    "Pindota na ang Yes",
    "Angkon na oy",
    "Last na ni!",
    "Dli lagi..."
];

// 3. Logic para sa "No" button
noBtn.addEventListener('click', function() {
    clickCount++;
    
    // Padak-on ang Yes button exponentially
    yesFontSize += 0.5;
    yesPadding += 5;

    // Apply styles to Yes Button
    yesBtn.style.fontSize = `${yesFontSize}rem`;
    yesBtn.style.padding = `${yesPadding}px ${yesPadding * 2.5}px`;
    
    // Change text sa No button looping through the array
    const phraseIndex = clickCount % phrases.length;
    noBtn.innerText = phrases[phraseIndex];

    // Optional: I-shake gamay ang screen pag click sa ika-5 nga beses
    if(clickCount === 5) {
        document.body.style.animation = "shake 0.5s";
        setTimeout(() => {
            document.body.style.animation = "none";
        }, 500);
    }
});

// 4. Logic para sa "Yes" button
yesBtn.addEventListener('click', function() {
    // Tago-on ang question
    mainSection.style.display = 'none';
    
    // Ipakita ang result
    resultSection.style.display = 'block';
});