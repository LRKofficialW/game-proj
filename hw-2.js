// Задание 1
const password = "mini-game-2026";
const enteredPassword = prompt("Введите пароль");

if (enteredPassword === password) {
  alert("Пароль введен верно");
} else {
  alert("Пароль введен неправильно");
}

// Задание 2
const valuesToCheck = [0, 10, -3, 2];

for (const c of valuesToCheck) {
  if (c > 0 && c < 10) {
    console.log("Верно");
  } else {
    console.log("Неверно");
  }
}

// Задание 3
const d = 75;
const e = 120;

if (d > 100 || e > 100) {
  console.log("Верно");
} else {
  console.log("Неверно");
}

// Задание 4
const a = "2";
const b = "3";
alert(Number(a) + Number(b));

// Задание 5
const monthNumber = 12;

if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) {
  console.log("Некорректный номер месяца");
} else {
  switch (monthNumber) {
    case 12:
    case 1:
    case 2:
      console.log("Зима");
      break;
    case 3:
    case 4:
    case 5:
      console.log("Весна");
      break;
    case 6:
    case 7:
    case 8:
      console.log("Лето");
      break;
    case 9:
    case 10:
    case 11:
      console.log("Осень");
      break;
  }
}
