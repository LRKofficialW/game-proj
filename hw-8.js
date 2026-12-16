// Задание 1. Переключаем видимость заголовка.
const headingToToggle = document.querySelector("#toggle-heading");
const toggleHeadingButton = document.querySelector("#toggle-button");

toggleHeadingButton.addEventListener("click", () => {
  headingToToggle.hidden = !headingToToggle.hidden;
  toggleHeadingButton.textContent = headingToToggle.hidden ? "Показать" : "Скрыть";
  toggleHeadingButton.setAttribute("aria-expanded", String(!headingToToggle.hidden));
});

// Задание 2. Меняем цвет абзаца.
const coloredParagraph = document.querySelector("#color-text");
const colorTextButton = document.querySelector("#color-button");

colorTextButton.addEventListener("click", () => {
  coloredParagraph.style.color = "blue";
});

// Задание 3. Меняем содержимое заголовка.
const greetingHeading = document.querySelector("#greeting");
const greetingChangeButton = document.querySelector("#greeting-button");

greetingChangeButton.addEventListener("click", () => {
  greetingHeading.textContent = "Привет, мир!";
});

// Задание 4. Обновляем описания в первом наборе.
document.querySelectorAll("#description-set .description").forEach((paragraph) => {
  paragraph.textContent = "Измененный текст";
});

// Задание 5. Выбираем только абзацы description во втором наборе.
document.querySelectorAll("#paragraph-set p.description").forEach((paragraph) => {
  paragraph.textContent = "Новый текст";
});

// Задание 6. Добавляем новый абзац в конец документа.
const appendParagraphButton = document.querySelector("#add-button");
appendParagraphButton.addEventListener("click", () => {
  const paragraph = document.createElement("p");
  paragraph.className = "added-paragraph";
  paragraph.textContent = "Новый абзац";
  document.body.appendChild(paragraph);
});

// Задание 7. Удаляем по одному первому описанию за нажатие.
const removeParagraphButton = document.querySelector("#remove-button");
removeParagraphButton.addEventListener("click", () => {
  const firstDescription = document.querySelector("#remove-set p.description");
  if (firstDescription) firstDescription.remove();
  removeParagraphButton.disabled = !document.querySelector("#remove-set p.description");
});
