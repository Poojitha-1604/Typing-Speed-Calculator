const textDisplay = document.getElementById("textDisplay");
const textInput = document.getElementById("textInput");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");

const texts = [
  "Practice makes perfect, so keep typing until you master your speed.",
  "The quick brown fox jumps over the lazy dog.",
  "Typing is an essential skill that improves with daily practice.",
  "Consistency and accuracy are more important than raw speed."
];

let currentText = "";
let startTime = null;
let timerRunning = false;

// Function to get random text
function getRandomText() {
  return texts[Math.floor(Math.random() * texts.length)];
}

// Start typing test
startBtn.addEventListener("click", () => {
  currentText = getRandomText();
  textDisplay.textContent = currentText;
  textInput.value = "";
  textInput.disabled = false;
  textInput.focus();
  result.textContent = "";
  startTime = null;
  timerRunning = false;
});

// Detect typing progress
textInput.addEventListener("input", () => {
  const typed = textInput.value;

  // Start timer on first keystroke
  if (!timerRunning && typed.length === 1) {
    timerRunning = true;
    startTime = new Date().getTime();
  }

  // Stop timer once full text matches
  if (typed === currentText) {
    const endTime = new Date().getTime();
    const totalTime = (endTime - startTime) / 1000;
    const wordCount = currentText.split(" ").length;
    const wpm = Math.round((wordCount / totalTime) * 60);

    result.innerHTML = `
      ⏱ Time Taken: <b>${totalTime.toFixed(2)}</b> seconds<br>
      🚀 Speed: <b>${wpm}</b> WPM
    `;
    textInput.disabled = true;
  }
});

// Reset test
resetBtn.addEventListener("click", () => {
  textDisplay.textContent = "Click 'Start Test' to get your sentence.";
  textInput.value = "";
  textInput.disabled = true;
  result.textContent = "";
});
