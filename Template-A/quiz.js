const quizData = [
  {
    question: "What coding language was used to create this website?",
    options: ["HTML", "Java", "C#", "Lua"],
    answer: "HTML"
  },
  {
    question: "What is the rarest GMOD achievement?",
    options: ["Play Singleplayer", "Meet Garry", "Addict", "Secret Phase"],
    answer: "Meet Garry"
  },
  {
    question: "Deez what?",
    options: ["Knees", "Low Taper Fade", "Bees", "Nuts"],
    answer: "Nuts"
  },
  {
    question: "Who is the best video game character of all time?",
    options: ["Masterchief", "Kratos", "Price", "Spongebob", "Steve", "Fallout Survivor", "Snake", "Eminem", "John Fallout", "GMOD player", "Batman", "Duke Nukem", "Spiderman", "Atreus", "Freddy Fazbear", "Lee Harvey Oswald", "Charizard", "Sadie (RDR2)", "Frisk", "Franklin (GTA V)", "Doom Guy", "Postal Dude", ],
    answer: "Masterchief"
  },
  {
    question: "Who's the best rapper?",
    options: ["Eminem", "Diddy", "Drake 🤓☝", "Yuno Miles"],
    answer: "Yuno Miles"
  }
];
 
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
 
let currentQuestion = 0;
let score = 0;
 
function showQuestion() {
  const question = quizData[currentQuestion];
  questionElement.innerText = question.question;
 
  optionsElement.innerHTML = "";
  question.options.forEach(option => {
    const button = document.createElement("button");
    button.innerText = option;
    optionsElement.appendChild(button);
    button.addEventListener("click", selectAnswer);
    optionsElement.appendChild(document.createTextNode(" "));
  });
}
 
function selectAnswer(e) {
  const selectedButton = e.target;
  const answer = quizData[currentQuestion].answer;
 
  if (selectedButton.innerText === answer) {
    score++;
  }
 
  currentQuestion++;
 
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    showResult();
  }
}
 
function showResult() {
  quiz.innerHTML = `
<h1 style="color: var(--primary-purple);">Quiz Completed!</h1>
<p>Your score: ${score}/${quizData.length}</p>
  `;
}
 
showQuestion()