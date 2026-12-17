let timer = document.querySelector(".timer");
let textDisplay = document.querySelector(".textDisplay");
let paragraph = document.getElementById("paragraph");
let start = document.querySelector(".start");
let reStart = document.querySelector(".restart");
let wpm = document.getElementById("wpm");
let accuracy = document.getElementById("accuracy");

const para = [
  "Every day is a new opportunity to learn something useful. Small steps taken consistently can lead to great achievements. Stay focused and never stop improving yourself.",
  "Technology has changed the way people communicate, work, and learn. Computers and smartphones help us complete many tasks faster and connect with people around the world",
  "Learning programming requires patience and regular practice. Writing code, finding mistakes, and solving problems will help you become a better developer over time.",
  "A healthy lifestyle includes eating nutritious food, drinking enough water, exercising regularly, and getting proper sleep. Good habits can improve both physical and mental health.",
  "Success does not happen overnight. It requires dedication, discipline, hard work, and the courage to learn from failures. Keep moving forward even when things become difficult",
];
let randomIndex = Math.floor(Math.random() * 5);

let originalText = para[randomIndex];

textDisplay.textContent = para[randomIndex];
let startTime = 0;
let elapsedTime = 0;
let testStarted = false;

paragraph.addEventListener("input", (event) => {
  if (!testStarted) return;

  let typedText = event.target.value;

  textDisplay.innerHTML = "";

  let correctChars = 0;
  let totalChars = typedText.length;

  // Compare each character
  for (let i = 0; i < originalText.length; i++) {
    let span = document.createElement("span");
    span.textContent = originalText[i];

    if (i < typedText.length) {
      if (originalText[i] === typedText[i]) {
        correctChars++;
        span.classList.add("correct");
      } else {
        span.classList.add("incorrect");
      }
    }

    textDisplay.appendChild(span);
  }

  // Calculate accuracy
  let accuracyPercentage = 0;

  if (totalChars > 0) {
    accuracyPercentage = (correctChars / totalChars) * 100;
  }

  // Calculate elapsed time
  elapsedTime = (Date.now() - startTime) / 1000;

  let wpmValue = 0;

  if (elapsedTime > 0) {
    wpmValue = Math.round(totalChars / 5 / (elapsedTime / 60));
  }

  wpm.textContent = wpmValue;
  accuracy.textContent = accuracyPercentage.toFixed(1) + "%";
});

let timeInterval;

start.addEventListener("click", () => {
  startTime = Date.now();
  let timeLeft = 60;
  paragraph.disabled = false;
  clearInterval(timeInterval);
  testStarted = true;

  timeInterval = setInterval(() => {
    timeLeft--;
    timer.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timeInterval);
      paragraph.disabled = true;
      alert("TIMES UP");
      testStarted = false;
    }
  }, 1000);
});

reStart.addEventListener("click", () => {
  startTime = 0;
  testStarted = false;
  clearInterval(timeInterval);
  timer.textContent = "60";
  paragraph.disabled = false;
  paragraph.value = "";

  let randomIndex = Math.floor(Math.random() * para.length);
  originalText = para[randomIndex];

  textDisplay.textContent = originalText;

  wpm.textContent = "0";
  accuracy.textContent = "0%";
});
