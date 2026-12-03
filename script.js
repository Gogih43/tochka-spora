const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.textContent = "☰";
  });
});

const form = document.querySelector("#requestForm");
const hint = document.querySelector("#formHint");

// Перед публикацией замените адрес ниже на рабочую почту проекта.
const CONTACT_EMAIL = "ВАШ_EMAIL";

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  if (CONTACT_EMAIL === "ВАШ_EMAIL") {
    hint.textContent = "Форма подготовлена, но перед публикацией необходимо указать рабочий адрес электронной почты в файле script.js.";
    hint.classList.add("form-warning");
    return;
  }

  const data = new FormData(form);
  const subject = `Обращение с сайта «Точка спора» — ${data.get("topic")}`;
  const body = [
    `Имя: ${data.get("name")}`,
    `Контакт: ${data.get("contact")}`,
    `Направление: ${data.get("topic")}`,
    "",
    "Описание ситуации:",
    data.get("message"),
    "",
    "Отправлено через сайт «Точка спора»."
  ].join("\n");

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
