// ===== Данные =====
const parts = [
  { icon: "🧠", name: "Процессор (CPU)", text: "«Мозг» компьютера. Выполняет команды программ и все вычисления.", facts: ["Измеряется в ГГц", "Имеет несколько ядер", "Производители: Intel, AMD"] },
  { icon: "🔲", name: "Материнская плата", text: "Главная плата, которая соединяет все комплектующие между собой.", facts: ["Содержит сокет для процессора", "Слоты для памяти и видеокарты", "Разъёмы USB, звук, сеть"] },
  { icon: "📊", name: "Оперативная память (ОЗУ)", text: "Быстрая временная память для запущенных программ. Очищается при выключении.", facts: ["Обычно 8–32 ГБ", "Тип: DDR4, DDR5", "Больше ОЗУ — больше программ одновременно"] },
  { icon: "💽", name: "Накопитель (SSD/HDD)", text: "Постоянное хранилище для операционной системы, программ и файлов.", facts: ["SSD быстрее HDD в 5–10 раз", "Объём: 256 ГБ – 4 ТБ", "Данные сохраняются без питания"] },
  { icon: "🎮", name: "Видеокарта (GPU)", text: "Обрабатывает графику и выводит изображение на монитор.", facts: ["Важна для игр и 3D", "Используется в ИИ", "Производители: NVIDIA, AMD"] },
  { icon: "🔌", name: "Блок питания", text: "Преобразует ток из розетки и питает все компоненты компьютера.", facts: ["Мощность: 400–1000 Вт", "Сертификат 80 PLUS", "Защита от перепадов"] },
  { icon: "❄️", name: "Система охлаждения", text: "Отводит тепло от процессора и видеокарты, предотвращая перегрев.", facts: ["Воздушная (кулеры)", "Жидкостная (СВО)", "Термопаста"] },
  { icon: "🖥️", name: "Периферия", text: "Внешние устройства для ввода и вывода информации.", facts: ["Монитор, колонки, принтер", "Клавиатура, мышь", "Веб-камера, микрофон"] },
];

const types = {
  desktop: { icon: "🖥️", title: "Настольный компьютер", text: "Системный блок с монитором, клавиатурой и мышью. Легко модернизировать и ремонтировать.", pros: ["Высокая мощность", "Апгрейд", "Доступная цена"] },
  laptop: { icon: "💻", title: "Ноутбук", text: "Портативный компьютер со встроенным экраном, клавиатурой и аккумулятором.", pros: ["Мобильность", "Аккумулятор", "Всё в одном"] },
  tablet: { icon: "📱", title: "Планшет", text: "Компактное устройство с сенсорным экраном для чтения, видео и интернета.", pros: ["Лёгкий", "Сенсорный экран", "Долгая работа"] },
  server: { icon: "🗄️", title: "Сервер", text: "Мощный компьютер, работающий круглосуточно и обслуживающий сайты, базы данных и сети.", pros: ["Работа 24/7", "Надёжность", "Много пользователей"] },
  super: { icon: "🚀", title: "Суперкомпьютер", text: "Огромные вычислительные системы для науки: моделирование климата, космоса, медицины.", pros: ["Квадриллионы операций/с", "Наука", "Тысячи процессоров"] },
};

const questions = [
  { q: "Какое устройство называют «мозгом» компьютера?", a: ["Видеокарта", "Процессор", "Блок питания", "Монитор"], c: 1 },
  { q: "Что происходит с данными в ОЗУ при выключении?", a: ["Сохраняются", "Переносятся на SSD", "Стираются", "Сжимаются"], c: 2 },
  { q: "В каком году появился ENIAC?", a: ["1946", "1971", "1981", "1995"], c: 0 },
  { q: "Какое устройство относится к устройствам ввода?", a: ["Принтер", "Колонки", "Монитор", "Клавиатура"], c: 3 },
  { q: "Сколько бит в одном байте?", a: ["4", "8", "16", "1024"], c: 1 },
];

// ===== Шапка, меню, тема =====
const header = document.getElementById("header");
const nav = document.getElementById("nav");
const burger = document.getElementById("burger");
const toTop = document.getElementById("toTop");
const themeBtn = document.getElementById("themeBtn");

burger.addEventListener("click", () => {
  nav.classList.toggle("open");
  burger.classList.toggle("open");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  burger.classList.remove("open");
}));

function setTheme(light) {
  document.body.classList.toggle("light", light);
  themeBtn.textContent = light ? "☀️" : "🌙";
  localStorage.setItem("theme", light ? "light" : "dark");
}
setTheme(localStorage.getItem("theme") === "light");
themeBtn.addEventListener("click", () => setTheme(!document.body.classList.contains("light")));

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Подсветка активного пункта меню + тень шапки
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 20);
  toTop.classList.toggle("show", y > 500);
  let current = "home";
  sections.forEach(s => { if (y >= s.offsetTop - 120) current = s.id; });
  nav.querySelectorAll(".nav__link").forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
});

// ===== Устройство компьютера =====
const partsList = document.getElementById("partsList");
const partInfo = document.getElementById("partInfo");

function showPart(i) {
  const p = parts[i];
  partInfo.innerHTML = `<div class="fade-in"><div class="big">${p.icon}</div><h3>${p.name}</h3><p>${p.text}</p><ul>${p.facts.map(f => `<li>${f}</li>`).join("")}</ul></div>`;
  partsList.querySelectorAll(".part-btn").forEach((b, j) => b.classList.toggle("active", i === j));
}
parts.forEach((p, i) => {
  const btn = document.createElement("button");
  btn.className = "part-btn";
  btn.innerHTML = `<span>${p.icon}</span>${p.name}`;
  btn.addEventListener("click", () => showPart(i));
  partsList.appendChild(btn);
});
showPart(0);

// ===== Вкладки =====
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContent = document.getElementById("tabContent");

function showTab(key) {
  const t = types[key];
  tabContent.innerHTML = `<div class="big fade-in">${t.icon}</div><div class="fade-in"><h3>${t.title}</h3><p>${t.text}</p><div class="pros">${t.pros.map(x => `<span>${x}</span>`).join("")}</div></div>`;
  tabBtns.forEach(b => b.classList.toggle("active", b.dataset.tab === key));
}
tabBtns.forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));
showTab("desktop");

// ===== Тест =====
const quizBox = document.getElementById("quizBox");
let qIndex = 0, score = 0;

function renderQuestion() {
  const item = questions[qIndex];
  quizBox.innerHTML = `
    <div class="quiz__progress"><div style="width:${(qIndex / questions.length) * 100}%"></div></div>
    <span class="quiz__count">Вопрос ${qIndex + 1} из ${questions.length}</span>
    <h3>${item.q}</h3>
    <div class="quiz__options">${item.a.map((a, i) => `<button class="quiz__opt" data-i="${i}">${a}</button>`).join("")}</div>`;
  quizBox.querySelectorAll(".quiz__opt").forEach(btn => btn.addEventListener("click", () => answer(+btn.dataset.i)));
}

function answer(i) {
  const item = questions[qIndex];
  const opts = quizBox.querySelectorAll(".quiz__opt");
  opts.forEach(o => (o.disabled = true));
  opts[item.c].classList.add("correct");
  if (i === item.c) score++; else opts[i].classList.add("wrong");

  const next = document.createElement("button");
  next.className = "btn btn--primary quiz__next";
  next.textContent = qIndex < questions.length - 1 ? "Следующий вопрос →" : "Показать результат";
  next.addEventListener("click", () => { qIndex++; qIndex < questions.length ? renderQuestion() : renderResult(); });
  quizBox.appendChild(next);
}

function renderResult() {
  const pct = Math.round((score / questions.length) * 100);
  const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📚";
  quizBox.innerHTML = `
    <div class="quiz__progress"><div style="width:100%"></div></div>
    <div class="quiz__result fade-in"><div class="big">${emoji}</div><h3>Ваш результат: ${score} из ${questions.length} (${pct}%)</h3>
    <p>${pct >= 80 ? "Отлично! Вы хорошо знаете компьютер." : pct >= 50 ? "Неплохо! Повторите материал." : "Посмотрите презентацию ещё раз."}</p>
    <button class="btn btn--primary" id="restart">Пройти заново</button></div>`;
  document.getElementById("restart").addEventListener("click", () => { qIndex = 0; score = 0; renderQuestion(); });
}
renderQuestion();

// ===== Форма =====
const form = document.getElementById("contactForm");
const success = document.getElementById("formSuccess");

function setError(input, msg) {
  const group = input.parentElement;
  group.classList.toggle("error", !!msg);
  group.querySelector("small").textContent = msg || "";
  return !msg;
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.querySelector("#name");
  const email = form.querySelector("#email");
  const message = form.querySelector("#message");
  const ok = [
    setError(name, name.value.trim().length < 2 ? "Введите имя (минимум 2 символа)" : ""),
    setError(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? "" : "Введите корректный email"),
    setError(message, message.value.trim().length < 10 ? "Сообщение — минимум 10 символов" : ""),
  ].every(Boolean);
  if (ok) {
    form.reset();
    success.classList.add("show");
    setTimeout(() => success.classList.remove("show"), 4000);
  }
});

// ===== Анимация появления и счётчики =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll(".counter").forEach(animateCounter);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

function animateCounter(el) {
  const target = +el.dataset.target;
  let n = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const timer = setInterval(() => {
    n = Math.min(target, n + step);
    el.textContent = n + "+";
    if (n >= target) clearInterval(timer);
  }, 30);
}

document.getElementById("year").textContent = new Date().getFullYear();
