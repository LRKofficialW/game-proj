// Задание 1
console.log("js".toUpperCase());

// Задание 2
function findWordsStartingWith(words, startText) {
  const beginning = startText.toLowerCase();
  return words.filter((word) => word.toLowerCase().startsWith(beginning));
}

console.log(findWordsStartingWith(["JavaScript", "Java", "Python", "Jest"], "ja"));

// Задание 3
const decimalNumber = 32.58884;
console.log(Math.floor(decimalNumber));
console.log(Math.ceil(decimalNumber));
console.log(Math.round(decimalNumber));

// Задание 4
const scoreValues = [52, 53, 49, 77, 21, 32];
console.log(Math.min(...scoreValues));
console.log(Math.max(...scoreValues));

// Задание 5
function showRandomNumber() {
  console.log(Math.floor(Math.random() * 10) + 1);
}

showRandomNumber();

// Задание 6
function makeRandomList(limit) {
  if (!Number.isInteger(limit) || limit < 0) return [];

  const list = [];
  const listLength = Math.floor(limit / 2);
  for (let index = 0; index < listLength; index++) {
    list.push(Math.floor(Math.random() * (limit + 1)));
  }
  return list;
}

console.log(makeRandomList(10));

// Задание 7
function getRandomFromRange(firstLimit, secondLimit) {
  const lowest = Math.ceil(Math.min(firstLimit, secondLimit));
  const highest = Math.floor(Math.max(firstLimit, secondLimit));
  return Math.floor(Math.random() * (highest - lowest + 1)) + lowest;
}

console.log(getRandomFromRange(1, 10));

// Задание 8
console.log(new Date());

// Задание 9
const currentDate = new Date();
const dateInSeventyThreeDays = new Date(currentDate);
dateInSeventyThreeDays.setDate(dateInSeventyThreeDays.getDate() + 73);
console.log(dateInSeventyThreeDays);

// Задание 10
function formatRussianDate(date) {
  const monthNames = [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
  ];
  const weekdayNames = [
    "воскресенье", "понедельник", "вторник", "среда",
    "четверг", "пятница", "суббота",
  ];
  const twoDigits = (number) => String(number).padStart(2, "0");

  return `Дата: ${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()} — это ${weekdayNames[date.getDay()]}. Время: ${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}:${twoDigits(date.getSeconds())}`;
}

console.log(formatRussianDate(new Date()));
