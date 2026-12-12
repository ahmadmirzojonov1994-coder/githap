// ===== 1. Тёмная / светлая тема =====
const themeBtn = document.getElementById("themeBtn");

// Вспоминаем выбранную тему
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});


// ===== 2. Эффект печатающегося текста =====
const phrases = [
  "Начинающий веб-разработчик",
  "Изучаю HTML, CSS и JavaScript",
  "Люблю создавать новое"
];
const typingEl = document.getElementById("typing");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const current = phrases[phraseIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingEl.textContent = current.slice(0, charIndex);

  let speed = deleting ? 40 : 90;

  if (!deleting && charIndex === current.length) {
    speed = 1500;          // пауза, когда фраза напечатана
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();


// ===== 3. Список дел (сохраняется в браузере) =====
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const todoCount = document.getElementById("todoCount");

let todos = JSON.parse(localStorage.getItem("todos") || "[]");

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("done");

    const text = document.createElement("span");
    text.textContent = todo.text;
    text.title = "Нажмите, чтобы отметить выполненным";
    text.addEventListener("click", () => {
      todos[index].done = !todos[index].done;
      saveTodos();
      renderTodos();
    });

    const del = document.createElement("button");
    del.textContent = "🗑️";
    del.className = "delete-btn";
    del.title = "Удалить";
    del.addEventListener("click", () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    li.append(text, del);
    todoList.appendChild(li);
  });

  const left = todos.filter(t => !t.done).length;
  todoCount.textContent = todos.length
    ? `Осталось задач: ${left} из ${todos.length}`
    : "Пока задач нет — добавьте первую!";
}

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  todoInput.value = "";
  saveTodos();
  renderTodos();
});

renderTodos();


// ===== 4. Проверка формы контактов =====
const contactForm = document.getElementById("contactForm");
const formResult = document.getElementById("formResult");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formResult.textContent = "Пожалуйста, заполните все поля.";
    formResult.className = "form-result error";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    formResult.textContent = "Введите правильный email.";
    formResult.className = "form-result error";
    return;
  }

  formResult.textContent = `Спасибо, ${name}! Сообщение получено.`;
  formResult.className = "form-result success";
  contactForm.reset();
});


// ===== 5. Текущий год в подвале =====
document.getElementById("year").textContent = new Date().getFullYear();
