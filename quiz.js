// Quiz data array with questions, options, and correct answer index
const quizData = [
  {
    question: "Which method retrieves a specific HTML element by its ID?",
    options: ["getElementById()", "querySelector()", "getElementsByClassName()", "querySelectorAll()"],
    answer: 0
  },
  {
    question: "Which method is used to add a node as the last child of a node?",
    options: ["insertBefore()", "appendChild()", "removeChild()", "replaceChild()"],
    answer: 1
  },
  {
    question: "which symbol is used to increment a variable's value by 1?",
    options: ["--", "+=", "-=", "++"],
    answer: 3
  }
  
];

// Initialize score and current question index
let score = 0;
let currentQuestionIndex = 0;


// Get references to DOM elements
const startButton = document.getElementById('start-button');
const quizContainer = document.getElementById('quiz-container');
const optionsContainer = document.getElementById('options-container');
const currentQuestion = quizData[currentQuestionIndex];
const nextButton = document.getElementById('next-button');
const questionContainer = document.getElementById('question-container');
const scoreContainer = document.getElementById('score-container');
const scoreDisplay = document.getElementById('score');
const restartButton = document.getElementById('restart-button');
restartButton.style.display = "none";
nextButton.disabled = true;
quizContainer.classList.add('hidden');
optionsContainer.classList.add('hidden');
nextButton.style.display = "none";
scoreContainer.style.backgroundColor = "transparent";

// Event listener for the start button to begin the quiz
startButton.addEventListener('click', () => {
  quizContainer.classList.remove('hidden');
  optionsContainer.classList.remove('hidden');
  startButton.style.display = 'none';
  nextButton.style.display = 'block';
  loadQuestion();
});
// Hide the quiz container initially
quizContainer.classList.add('hidden');
// Display the first question and options
function loadQuestion() {
  questionContainer.innerText = currentQuestion.question;
  optionsContainer.innerHTML = '';
  currentQuestion.options.forEach((option, index) => {
    let optionButton = document.createElement('button');
    optionButton.textContent = option;
    optionButton.addEventListener('click', () => selectOption(index));
    optionsContainer.appendChild(optionButton);
  });
} 

// Function to handle option selection
function selectOption(selectedIndex) {
  const allButtons = document.querySelectorAll('#options-container button');
  allButtons.forEach(button => {
    button.disabled = true;
    nextButton.disabled = false;
  });
  if (selectedIndex === quizData[currentQuestionIndex].answer) {
    allButtons[selectedIndex].style.backgroundColor = "green";
    score++;
  } else {
    allButtons[selectedIndex].style.backgroundColor = "red";
  }
}

// Function to load the next question or show the score if quiz is over
 function nextQuestion() {
  currentQuestionIndex++; 
  nextButton.disabled = true;
  if (currentQuestionIndex < quizData.length) {
    questionContainer.innerText = quizData[currentQuestionIndex].question;
    optionsContainer.innerHTML = quizData[currentQuestionIndex].options.map((option, index) => {
      return `<button onclick="selectOption(${index})">${option}</button>`;
    }).join('');
    
  } else {
    nextButton.style.display = "none";
    optionsContainer.style.display = "none";
    questionContainer.innerText = '';
    quizContainer.classList.add('hidden');
    scoreDisplay.innerText = `Your score: ${score} out of ${quizData.length}`;
    restartButton.style.display = "block";
    scoreContainer.style.backgroundColor = "none"
  }
}

// Event Listeners for the next question button
nextButton.addEventListener("click", nextQuestion);
nextButton.addEventListener("click", updateButtons);

// Function to reset button states for the next question
function updateButtons() {
  const allButtons = document.querySelectorAll('#options-container button');
  allButtons.forEach(button => {
    button.disabled = false;
    button.style.backgroundColor = '';
  });
}

// Event Listener for the restart button to reset the quiz
restartButton.addEventListener('click', () => {
  currentQuestionIndex = 0;
    loadQuestion();
  nextButton.style.display = "block";
  scoreDisplay.innerText = '';
  scoreContainer.classList.add('hidden');
  quizContainer.classList.remove('hidden');
  optionsContainer.style.display = "block";
  restartButton.style.display = "none";
  score = 0;
  nextButton.disabled = true;
  quizContainer.classList.add('hidden');
});