// Задание 1. Сортируем людей по возрасту.
const people = [
  { name: "Глеб", age: 29 },
  { name: "Анна", age: 17 },
  { name: "Олег", age: 7 },
  { name: "Оксана", age: 47 },
];

console.log(people.sort((firstPerson, secondPerson) => firstPerson.age - secondPerson.age));

// Задание 2. Создаём функцию-фильтр с правилом.
function isPositive(value) {
  return value > 0;
}

function isMale(person) {
  return person.gender === "male";
}

function filterItems(items, rule) {
  const result = [];
  for (let index = 0; index < items.length; index++) {
    if (rule(items[index], index, items)) result.push(items[index]);
  }
  return result;
}

console.log(filterItems([3, -4, 1, 9], isPositive));

const peopleWithGender = [
  { name: "Глеб", gender: "male" },
  { name: "Анна", gender: "female" },
  { name: "Олег", gender: "male" },
  { name: "Оксана", gender: "female" },
];
console.log(filterItems(peopleWithGender, isMale));

// Задание 3. Показываем время каждые три секунды и завершаем через полминуты.
let dateLogCount = 0;
const dateInterval = setInterval(() => {
  console.log(new Date());
  dateLogCount++;
}, 3000);

setTimeout(() => {
  if (dateLogCount < 10) console.log(new Date());
  clearInterval(dateInterval);
  console.log("30 секунд прошло");
}, 30000);

// Задания 4 и 5. Отложенный вызов функции.
function delayForSecond(callback) {
  setTimeout(callback, 1000);
}

function sayHi(name) {
  console.log(`Привет, ${name}!`);
}

delayForSecond(() => {
  console.log("Привет, Глеб!");
});

delayForSecond(() => sayHi("Глеб"));
