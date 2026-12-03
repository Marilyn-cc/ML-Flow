// =====================================
// Pair Quiz Show: the brain
// Press Ctrl + F and search for CHANGE ME
// to find everything you can make your own.
// =====================================


// ---------- CHANGE ME 1: YOUR 5 QUESTIONS ----------
// For each question write:
//   text    = the question
//   a, b, c, d = the four answers
//   correct = the letter of the RIGHT answer: "a", "b", "c" or "d"
//
// Example:
//   text: "Which animal is the fastest on land?",
//   a: "Lion", b: "Cheetah", c: "Zebra", d: "Elephant",
//   correct: "b"

const q1 = {
  text: "YOUR QUESTION 1 GOES HERE",
  a: "Answer A",
  b: "Answer B",
  c: "Answer C",
  d: "Answer D",
  correct: "a"          // CHANGE ME if A is not the right answer
};

const q2 = {
  text: "YOUR QUESTION 2 GOES HERE",
  a: "Answer A",
  b: "Answer B",
  c: "Answer C",
  d: "Answer D",
  correct: "b"          // CHANGE ME if B is not the right answer
};

const q3 = {
  text: "YOUR QUESTION 3 GOES HERE",
  a: "Answer A",
  b: "Answer B",
  c: "Answer C",
  d: "Answer D",
  correct: "c"          // CHANGE ME if C is not the right answer
};

const q4 = {
  text: "YOUR QUESTION 4 GOES HERE",
  a: "Answer A",
  b: "Answer B",
  c: "Answer C",
  d: "Answer D",
  correct: "d"          // CHANGE ME if D is not the right answer
};

const q5 = {
  text: "YOUR QUESTION 5 GOES HERE",
  a: "Answer A",
  b: "Answer B",
  c: "Answer C",
  d: "Answer D",
  correct: "a"          // CHANGE ME if A is not the right answer
};

const q6 = {
  text: "YOUR QUESTION 6 GOES HERE",
  a: "Answer A",
  b: "Answer B",
  c: "Answer C",
  d: "Answer D",
  correct: "b"          // CHANGE ME if B is not the right answer
};

const q7 = {
  text: "YOUR QUESTION 7 GOES HERE",
  a: "Answer A",
  b: "Answer B",
  c: "Answer C",
  d: "Answer D",
  correct: "c"          // CHANGE ME if C is not the right answer
};

const q8 = {
  text: "YOUR QUESTION 8 GOES HERE",
  a: "Answer A",
  b: "Answer B",
  c: "Answer C",
  d: "Answer D",
  correct: "d"          // CHANGE ME if D is not the right answer
};

const q9 = {
  text: "YOUR QUESTION 9 GOES HERE",
  a: "Answer A",
  b: "Answer B",
  c: "Answer C",
  d: "Answer D",
  correct: "a"          // CHANGE ME if A is not the right answer
};

const q10 = {
  text: "YOUR QUESTION 10 GOES HERE",
  a: "Answer A",
  b: "Answer B",
  c: "Answer C",
  d: "Answer D",
  correct: "b"          // CHANGE ME if B is not the right answer
};




// ---------- CHANGE ME 2: YOUR MESSAGES ----------
const rightMessage = "Correct! +1 point";                 // CHANGE ME: when they get it right
const wrongMessage = "Not quite.";                         // CHANGE ME: when they get it wrong
const timeUpMessage = "Time is up!";                       // CHANGE ME: when the clock runs out

const perfectMessage = "PERFECT! Quiz champions!";         // CHANGE ME: 5 out of 5
const goodMessage = "Great job, team!";                    // CHANGE ME: 3 or 4 out of 5
const tryAgainMessage = "Good try. Play again!";           // CHANGE ME: 0, 1 or 2 out of 5

// CHANGE ME 3: how many seconds for each question? (try 5, 15 or 20)
const timePerQuestion = 10;


// =====================================
// The rest of the code makes the game work.
// You can change it later if you want a challenge!
// =====================================

let questionNumber = 1;
let score = 0;
let locked = false;        // stops players clicking twice
let timeLeft = timePerQuestion;
let timer = null;          // we keep the timer here so we can stop it

// Gives back the right question for a number
function getQuestion(n) {
  if (n === 1) {
    return q1;
  } else if (n === 2) {
    return q2;
  } else if (n === 3) {
    return q3;
  } else if (n === 4) {
    return q4;
  } else {
    return q5;
  }
}

// Puts the question and answers on the page
function showQuestion() {
  const q = getQuestion(questionNumber);
  document.getElementById("question").innerHTML = q.text;
  document.getElementById("a").innerHTML = "A: " + q.a;
  document.getElementById("b").innerHTML = "B: " + q.b;
  document.getElementById("c").innerHTML = "C: " + q.c;
  document.getElementById("d").innerHTML = "D: " + q.d;
  document.getElementById("progress-text").innerHTML = "Question " + questionNumber + " of 5";
  startTimer();
}

// Runs when a player clicks an answer button
function answer(choice) {
  if (locked) {
    return;
  }
  locked = true;
  clearInterval(timer);
  const q = getQuestion(questionNumber);

  if (choice === q.correct) {
    score = score + 1;
    document.getElementById("score").innerHTML = score;
    document.getElementById("message").innerHTML = rightMessage;
    document.getElementById(choice).className = "right";
  } else {
    document.getElementById("message").innerHTML = wrongMessage + " The answer was " + q.correct.toUpperCase();
    document.getElementById(choice).className = "wrong";
    document.getElementById(q.correct).className = "right";
  }

  // Wait 1.5 seconds, then go to the next question
  setTimeout(nextQuestion, 1500);
}

// Puts the buttons back to normal
function resetButtons() {
  document.getElementById("a").className = "";
  document.getElementById("b").className = "";
  document.getElementById("c").className = "";
  document.getElementById("d").className = "";
  document.getElementById("message").innerHTML = "";
}

function nextQuestion() {
  if (questionNumber < 5) {
    questionNumber = questionNumber + 1;
    locked = false;
    resetButtons();
    showQuestion();
  } else {
    endGame();
  }
}

// The countdown timer
function startTimer() {
  timeLeft = timePerQuestion;
  document.getElementById("time").innerHTML = timeLeft;
  document.getElementById("bar").style.width = "100%";
  clearInterval(timer);
  timer = setInterval(tick, 1000);      // run tick() every second
}

function tick() {
  timeLeft = timeLeft - 1;
  document.getElementById("time").innerHTML = timeLeft;
  document.getElementById("bar").style.width = timeLeft / timePerQuestion * 100 + "%";
  if (timeLeft === 0) {
    clearInterval(timer);
    timeUp();
  }
}

// Time ran out before anyone answered
function timeUp() {
  locked = true;
  const q = getQuestion(questionNumber);
  document.getElementById("message").innerHTML = timeUpMessage + " The answer was " + q.correct.toUpperCase();
  document.getElementById(q.correct).className = "right";
  setTimeout(nextQuestion, 1500);
}

// The end of the quiz: the win message
function endGame() {
  clearInterval(timer);
  let text = "You scored " + score + " out of 5. ";
  if (score === 5) {
    text = text + perfectMessage;
  } else if (score >= 3) {
    text = text + goodMessage;
  } else {
    text = text + tryAgainMessage;
  }
  document.getElementById("question").innerHTML = "Quiz finished!";
  document.getElementById("answers").style.display = "none";
  document.getElementById("time").innerHTML = 0;
  document.getElementById("bar").style.width = "0%";
  document.getElementById("message").innerHTML = text;
  document.getElementById("again").style.display = "inline-block";
}

// Start the quiz! Keep this as the LAST line of the file.
showQuestion();
