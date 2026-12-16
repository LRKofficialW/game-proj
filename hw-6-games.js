function askGameNumber(question, minValue, maxValue) {
  while (true) {
    const text = prompt(question);
    if (text === null) return null;

    const number = Number(text);
    if (text.trim() === "" || !Number.isInteger(number)) {
      alert("Введи целое число.");
      continue;
    }
    if (minValue !== undefined && (number < minValue || number > maxValue)) {
      alert(`Нужно выбрать число от ${minValue} до ${maxValue}.`);
      continue;
    }
    return number;
  }
}

function playNumberGuess() {
  const hiddenNumber = Math.floor(Math.random() * 100) + 1;

  while (true) {
    const attempt = askGameNumber("Угадай число от 1 до 100", 1, 100);
    if (attempt === null) return;
    if (attempt === hiddenNumber) {
      alert("Ты угадал число!");
      return;
    }
    alert(attempt < hiddenNumber ? "Загаданное число больше." : "Загаданное число меньше.");
  }
}

function createMathExample() {
  const actions = ["+", "−", "×", "÷"];
  const action = actions[Math.floor(Math.random() * actions.length)];
  let first = Math.floor(Math.random() * 10) + 1;
  let second = Math.floor(Math.random() * 10) + 1;

  if (action === "−" && first < second) {
    const savedFirst = first;
    first = second;
    second = savedFirst;
  }
  if (action === "÷") first *= second;

  let result;
  if (action === "+") result = first + second;
  else if (action === "−") result = first - second;
  else if (action === "×") result = first * second;
  else result = first / second;

  return { first, second, action, result };
}

function playMathExample() {
  const example = createMathExample();
  const answer = askGameNumber(`${example.first} ${example.action} ${example.second} = ?`);
  if (answer === null) return;
  alert(answer === example.result ? "Верно!" : `Неправильно. Ответ: ${example.result}.`);
}

function playTextFlip() {
  const text = prompt("Введи текст, который нужно перевернуть.");
  if (text === null) return;
  if (text.trim() === "") {
    alert("Сначала введи текст.");
    return;
  }

  let letters;
  if (typeof Intl.Segmenter === "function") {
    letters = Array.from(new Intl.Segmenter("ru", { granularity: "grapheme" }).segment(text), (part) => part.segment);
  } else {
    letters = Array.from(text);
  }
  alert(letters.reverse().join(""));
}

const guessButton = document.querySelector('[data-game="guess"]');
const mathButton = document.querySelector('[data-game="arithmetic"]');
const reverseButton = document.querySelector('[data-game="text"]');

if (guessButton) guessButton.addEventListener("click", playNumberGuess);
if (mathButton) mathButton.addEventListener("click", playMathExample);
if (reverseButton) reverseButton.addEventListener("click", playTextFlip);
