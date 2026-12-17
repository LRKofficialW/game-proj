// Задания с массивами
function runArrayPractice() {
  // 1. Выводим элементы до числа 10 включительно.
  const firstNumbers = [1, 5, 4, 10, 0, 3];
  for (const number of firstNumbers) {
    console.log(number);
    if (number === 10) break;
  }

  // 2. Ищем позицию числа 4.
  console.log(firstNumbers.indexOf(4));

  // 3. Соединяем числа пробелами.
  console.log([1, 3, 5, 10, 20].join(" "));

  // 4. Собираем таблицу из единиц.
  const matrix = [];
  for (let rowNumber = 0; rowNumber < 3; rowNumber++) {
    const row = [];
    for (let columnNumber = 0; columnNumber < 3; columnNumber++) {
      row.push(1);
    }
    matrix.push(row);
  }
  console.log(matrix);

  // 5. Добавляем три двойки в конец массива.
  const ones = [1, 1, 1];
  ones.push(2, 2, 2);
  console.log(ones);

  // 6. Убираем букву и сортируем числа по возрастанию.
  const mixedValues = [9, 8, 7, "a", 6, 5];
  const orderedValues = mixedValues.sort((first, second) => first - second);
  const sortedNumbers = orderedValues.filter((value) => value !== "a");
  console.log(sortedNumbers);

  // 7. Проверяем ответ пользователя.
  const guessText = prompt("Угадай число из набора: 9, 8, 7, 6, 5");
  if (guessText !== null) {
    const possibleNumbers = [9, 8, 7, 6, 5];
    alert(possibleNumbers.includes(Number(guessText)) ? "Угадал" : "Не угадал");
  }

  // 8. Переворачиваем строку через массив символов.
  console.log("abcdef".split("").reverse().join(""));

  // 9. Складываем два вложенных массива в один.
  const numberGroups = [[1, 2, 3], [4, 5, 6]];
  console.log([...numberGroups[0], ...numberGroups[1]]);

  // 10. Выводим суммы соседних чисел.
  const neighboringNumbers = [2, 4, 6, 8, 10];
  for (let index = 0; index < neighboringNumbers.length - 1; index++) {
    console.log(neighboringNumbers[index] + neighboringNumbers[index + 1]);
  }

  // 11–13. Работаем с элементами и строками.
  function getSquares(numbers) {
    return numbers.map((number) => number ** 2);
  }
  function getWordLengths(words) {
    return words.map((word) => word.length);
  }
  function keepNegative(numbers) {
    return numbers.filter((number) => number < 0);
  }
  console.log(getSquares([1, 2, 3, 4]));
  console.log(getWordLengths(["массив", "урок", "JavaScript"]));
  console.log(keepNegative([-4, 3, -2, 0, 5]));

  // 14. Получаем случайные значения и оставляем чётные.
  const randomValues = [];
  for (let index = 0; index < 10; index++) {
    randomValues.push(Math.floor(Math.random() * 11));
  }
  const evenValues = randomValues.filter((number) => number % 2 === 0);
  console.log(randomValues, evenValues);

  // 15. Считаем среднее шести случайных чисел.
  const sample = [];
  for (let index = 0; index < 6; index++) {
    sample.push(Math.floor(Math.random() * 10) + 1);
  }
  const average = sample.reduce((sum, number) => sum + number, 0) / sample.length;
  console.log(sample, average);
}

runArrayPractice();
