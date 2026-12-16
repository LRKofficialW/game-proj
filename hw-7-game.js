function playRockPaperScissors() {
  const options = ["камень", "ножницы", "бумага"];
  const userText = prompt("Что выбираешь: камень, ножницы или бумага?");
  if (userText === null) return;

  const userChoice = userText.trim().toLowerCase();
  if (!options.includes(userChoice)) {
    alert("Введи один вариант: камень, ножницы или бумага.");
    return;
  }

  const computerIndex = Math.floor(Math.random() * options.length);
  const computerChoice = options[computerIndex];
  let outcome = "Ничья.";

  if (
    (userChoice === "камень" && computerChoice === "ножницы") ||
    (userChoice === "ножницы" && computerChoice === "бумага") ||
    (userChoice === "бумага" && computerChoice === "камень")
  ) {
    outcome = "Ты победил!";
  } else if (userChoice !== computerChoice) {
    outcome = "Победил компьютер.";
  }

  alert(`Твой выбор: ${userChoice}. Выбор компьютера: ${computerChoice}. ${outcome}`);
}

function showRandomColor() {
  const hexSymbols = "0123456789ABCDEF";
  let colorCode = "#";

  for (let index = 0; index < 6; index++) {
    const symbolIndex = Math.floor(Math.random() * hexSymbols.length);
    colorCode += hexSymbols[symbolIndex];
  }

  document.body.style.backgroundColor = colorCode;
  alert(`Случайный цвет: ${colorCode}`);
}

const handGameButton = document.querySelector('[data-game="hands"]');
const colorGameButton = document.querySelector('[data-game="color"]');

if (handGameButton) handGameButton.addEventListener("click", playRockPaperScissors);
if (colorGameButton) colorGameButton.addEventListener("click", showRandomColor);
