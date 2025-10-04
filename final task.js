const questions = [
  {
    question: "What is 9 * 9?",
    options: ["81", "18", "9", "72"],
    correct: "81"
  },
  {
    question: "what is 44 + 40 = ?",
    options: ["88", "68", "84", "90"],
    correct: "84"
  },
  {
    question: "Which is a programming language?",
    options: ["Python", "Snake", "Parrot", "Cobra"],
    correct: "Python"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    correct: "Mars"
  },
  {
    question: "What is the capital of India?",
    options: ["Agra", "New Delhi", "Chennai", "Delhi"],
    correct: "New Delhi"
  },
  {
    question: "which one of the following is list?",
    options:["[1,2,3]","(a,b,c)","[a b c]","(1 2 3)"],
    correct: "[1,2,3]"
  },
  {
    question: "which is odd one?",
    options:["C","C++","Python","DSA"],
    correct: "DSA"
  },
  {
    question:"which ocean is largest?",
    options:["Alantic","Indian","Pacific","arctic"],
    correct:"Pacific"
  },
  {
    question:"what is the national animal of India?",
    options:["tiger","cat","elephant","horse"],
    correct:"tiger"
  },
  {
    question:"how many states are there in India?",
    options:["25","28","27","21"],
    correct:"28"
  }
];

let userData = {};


function register() 
{
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = parseInt(document.getElementById("age").value);
  const errorMsg = document.getElementById("errorMsg");

  try 
  {
    if (!name || !email || isNaN(age)) 
    {
      throw "All fields are required.";
    }
    if (age < 12)
    {
      throw "Age must be greater than or equal to 12";
    }

    userData = { name, email, age };
    errorMsg.textContent = "";

    document.getElementById("registrationSection").classList.add("sectionhidden");
    document.getElementById("quizSection").classList.remove("sectionhidden");

    showQuiz();
  } 
  catch (error) 
  {
    errorMsg.textContent = error;
  }
}

let currentQuestionIndex = 0;
let score = 0;
let selectedQuestions = [];

function showQuiz() {
  const quizContainer = document.getElementById("quizContainer");
  quizContainer.innerHTML = "";

  selectedQuestions = questions.sort(() => 0.5 - Math.random()).slice(0, 3);

  selectedQuestions.forEach((q, index) => {
    const qDiv = document.createElement("div");
    qDiv.id = `qPage${index}`;
    qDiv.style.display = "none"; // hide initially
    qDiv.innerHTML = `<p><strong>Q${index + 1}: ${q.question}</strong></p>`;
    q.options.forEach(opt => {
      qDiv.innerHTML += `<label>
          <input type="radio" name="option" value="${opt}"> ${opt}
        </label><br>`;
    });

    if (index < selectedQuestions.length - 1) {
      qDiv.innerHTML += `<button onclick="nextQuestion()">Next</button>`;
    } else {
      qDiv.innerHTML += `<button onclick="submitQuiz()">Submit</button>`;
    }

    quizContainer.appendChild(qDiv);
  });

  currentQuestionIndex = 0;
  document.getElementById("quizSection").classList.remove("sectionhidden");
  document.getElementById(`qPage${currentQuestionIndex}`).style.display = "block";
}

function nextQuestion() {
  const selected = document.querySelector(`#qPage${currentQuestionIndex} input[name="option"]:checked`);
  if (!selected) {
    alert("Please select an option!");
    return;
  }

  if (selected.value === selectedQuestions[currentQuestionIndex].correct) score++;

  document.getElementById(`qPage${currentQuestionIndex}`).style.display = "none";
  currentQuestionIndex++;
  document.getElementById(`qPage${currentQuestionIndex}`).style.display = "block";
}

function submitQuiz() {
  const selected = document.querySelector(`#qPage${currentQuestionIndex} input[name="option"]:checked`);
  if (!selected) {
    alert("Please select an option!");
    return;
  }

  if (selected.value === selectedQuestions[currentQuestionIndex].correct) score++;

  document.getElementById("quizSection").classList.add("sectionhidden");
  document.getElementById("resultSection").classList.remove("sectionhidden");

  const percentage = (score / selectedQuestions.length) * 100;
  let grade = "";
  if (percentage >= 80) grade = "A";
  else if (percentage >= 60) grade = "B";
  else if (percentage >= 40) grade = "C";
  else grade = "D";

  const timestamp = new Date().toLocaleString();
  const resultData = { ...userData, score, percentage: `${percentage}%`, grade, timestamp };

  document.getElementById("resultSummary").innerHTML =
    `Score: ${score}/${selectedQuestions.length} <br> Percentage: ${percentage}% <br> Grade: ${grade} <br> Time: ${timestamp}`;

  document.getElementById("jsonOutput").textContent = JSON.stringify(resultData, null, 2);
}
