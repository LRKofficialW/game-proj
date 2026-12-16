// Дополнительные задания с массивами. Вызовите runArrayPractice() в консоли браузера.
function runArrayPractice() {
  // Задание 1
  const firstArray = [1, 5, 4, 10, 0, 3];
  for (const value of firstArray) {
    console.log(value);
    if (value === 10) break;
  }

  // Задание 2
  console.log(firstArray.indexOf(4));

  // Задание 3
  console.log([1, 3, 5, 10, 20].join(" "));

  // Задание 4
  const matrix = [];
  for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
    const row = [];
    for (let columnIndex = 0; columnIndex < 3; columnIndex++) row.push(1);
    matrix.push(row);
  }
  console.log(matrix);

  // Задание 5
  const repeatedOnes = [1, 1, 1];
  repeatedOnes.push(2, 2, 2);
  console.log(repeatedOnes);

  // Задание 6
  const mixedValues = [9, 8, 7, "a", 6, 5];
  const sortedNumbers = mixedValues.sort((first, second) => first - second).filter((value) => value !== "a");
  console.log(sortedNumbers);

  // Задание 7
  const guessingNumbers = [9, 8, 7, 6, 5];
  const guessedNumber = Number(prompt("Угадайте число от 5 до 9"));
  alert(guessingNumbers.includes(guessedNumber) ? "Угадал" : "Не угадал");

  // Задание 8
  console.log("abcdef".split("").reverse().join(""));

  // Задание 9
  const nestedNumbers = [[1, 2, 3], [4, 5, 6]];
  console.log([...nestedNumbers[0], ...nestedNumbers[1]]);

  // Задание 10
  const pairNumbers = [2, 4, 6, 8, 10];
  for (let index = 0; index < pairNumbers.length - 1; index++) {
    console.log(pairNumbers[index] + pairNumbers[index + 1]);
  }

  // Задания 11–15
  const squareNumbers = (numbers) => numbers.map((number) => number ** 2);
  const getStringLengths = (strings) => strings.map((string) => string.length);
  const getNegativeNumbers = (numbers) => numbers.filter((number) => number < 0);
  const randomNumbers = Array.from({ length: 10 }, () => Math.floor(Math.random() * 11));
  const evenNumbers = randomNumbers.filter((number) => number % 2 === 0);
  const averageNumbers = Array.from({ length: 6 }, () => Math.floor(Math.random() * 10) + 1);

  console.log(squareNumbers([1, 2, 3, 4]));
  console.log(getStringLengths(["массив", "урок", "JavaScript"]));
  console.log(getNegativeNumbers([-4, 3, -2, 0, 5]));
  console.log(randomNumbers, evenNumbers);
  console.log(averageNumbers, averageNumbers.reduce((sum, number) => sum + number, 0) / averageNumbers.length);
}

const quizQuestions = [
  { question: "Какого цвета небо?", options: ["1. Красного", "2. Синего", "3. Зелёного"], answer: 2 },
  { question: "Сколько дней в неделе?", options: ["1. Шесть", "2. Семь", "3. Восемь"], answer: 2 },
  { question: "Сколько пальцев на одной руке?", options: ["1. Четыре", "2. Пять", "3. Шесть"], answer: 2 },
];

function promptForInteger(question, minimum, maximum) {
  while (true) {
    const input = prompt(question);
    if (input === null) return null;

    const value = Number(input);
    if (input.trim() === "" || !Number.isInteger(value)) {
      alert("Введи целое число.");
      continue;
    }
    if (minimum !== undefined && (value < minimum || value > maximum)) {
      alert(`Число должно быть от ${minimum} до ${maximum}.`);
      continue;
    }
    return value;
  }
}

function randomInteger(minimum, maximum) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function playGuessingGame() {
  const secretNumber = randomInteger(1, 100);

  while (true) {
    const guess = promptForInteger("Угадай число от 1 до 100", 1, 100);
    if (guess === null) return;
    if (guess === secretNumber) {
      alert("Ты угадал!");
      return;
    }
    alert(guess < secretNumber ? "Загаданное число больше." : "Загаданное число меньше.");
  }
}

function makeArithmeticQuestion() {
  const signs = ["+", "−", "×", "÷"];
  const sign = signs[randomInteger(0, signs.length - 1)];
  let first = randomInteger(1, 10);
  let second = randomInteger(1, 10);

  if (sign === "−" && first < second) {
    const previousFirst = first;
    first = second;
    second = previousFirst;
  }
  if (sign === "÷") {
    first *= second;
  }
  return { first, second, sign };
}

function getArithmeticAnswer(question) {
  if (question.sign === "+") return question.first + question.second;
  if (question.sign === "−") return question.first - question.second;
  if (question.sign === "×") return question.first * question.second;
  return question.first / question.second;
}

function playArithmeticGame() {
  const question = makeArithmeticQuestion();
  const answer = getArithmeticAnswer(question);
  const guess = promptForInteger(`${question.first} ${question.sign} ${question.second} = ?`);
  if (guess === null) return;
  alert(guess === answer ? "Верно!" : `Правильный ответ: ${answer}.`);
}

function playReverseText() {
  const text = prompt("Введи текст, который нужно перевернуть.");
  if (text === null) return;
  if (text.trim() === "") {
    alert("Сначала введи текст.");
    return;
  }

  const parts = typeof Intl.Segmenter === "function"
    ? Array.from(new Intl.Segmenter("ru", { granularity: "grapheme" }).segment(text), (part) => part.segment)
    : Array.from(text);
  alert(parts.reverse().join(""));
}

function playRockPaperScissors() {
  const choices = ["камень", "ножницы", "бумага"];
  const input = prompt("Выбери: камень, ножницы или бумага.");
  if (input === null) return;

  const playerChoice = input.trim().toLowerCase();
  if (!choices.includes(playerChoice)) {
    alert("Напиши «камень», «ножницы» или «бумага».");
    return;
  }

  const computerChoice = choices[randomInteger(0, choices.length - 1)];
  const winningPairs = [
    ["камень", "ножницы"],
    ["ножницы", "бумага"],
    ["бумага", "камень"],
  ];
  let result = "Ничья!";
  if (winningPairs.some(([winner, loser]) => playerChoice === winner && computerChoice === loser)) {
    result = "Ты победил!";
  } else if (playerChoice !== computerChoice) {
    result = "Победил компьютер.";
  }
  alert(`Твой выбор: ${playerChoice}. Компьютер выбрал: ${computerChoice}. ${result}`);
}

function playQuiz() {
  let score = 0;
  for (const item of quizQuestions) {
    const answer = promptForInteger(`${item.question}\n${item.options.join("\n")}`, 1, 3);
    if (answer === null) return;
    if (answer === item.answer) score++;
  }
  alert(`Правильных ответов: ${score} из ${quizQuestions.length}`);
}

function generateRandomColor() {
  const digits = "0123456789ABCDEF";
  let color = "#";
  for (let index = 0; index < 6; index++) {
    color += digits[randomInteger(0, digits.length - 1)];
  }

  const card = document.querySelector("#game-color");
  const image = card.querySelector(".mini-game__art");
  image.style.backgroundColor = color;
  image.style.opacity = "0";
  card.style.backgroundColor = color;
  alert(`Случайный цвет: ${color}`);
}

function playMiniGame(gameName) {
  if (gameName === "number") return playGuessingGame();
  if (gameName === "math") return playArithmeticGame();
  if (gameName === "reverse") return playReverseText();
  if (gameName === "hands") return playRockPaperScissors();
  if (gameName === "quiz") return playQuiz();
  if (gameName === "color") return generateRandomColor();
}

document.querySelectorAll(".mini-game__button").forEach((button) => {
  button.addEventListener("click", () => playMiniGame(button.dataset.game));
});
