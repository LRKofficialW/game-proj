const quizQuestions = [
  {
    question: "Какой цвет небо?",
    options: ["1. Красный", "2. Синий", "3. Зеленый"],
    correctAnswer: 2,
  },
  {
    question: "Сколько дней в неделе?",
    options: ["1. Шесть", "2. Семь", "3. Восемь"],
    correctAnswer: 2,
  },
  {
    question: "Сколько у человека пальцев на одной руке?",
    options: ["1. Четыре", "2. Пять", "3. Шесть"],
    correctAnswer: 2,
  },
];

function runQuiz() {
  let correctCount = 0;

  for (const question of quizQuestions) {
    const response = prompt(`${question.question}\n${question.options.join("\n")}`);
    if (response === null) return;
    if (Number(response) === question.correctAnswer) correctCount++;
  }

  alert(`Правильных ответов: ${correctCount} из ${quizQuestions.length}`);
}

const quizCardButton = document.querySelector('[data-game="quiz"]');
if (quizCardButton) quizCardButton.addEventListener("click", runQuiz);
