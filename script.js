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
const consent = document.querySelector("#personalDataConsent");

// Рабочий адрес для обращений с сайта.
const CONTACT_EMAIL = "tochka.spora@yandex.ru";

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  if (!consent?.checked) {
    hint.textContent = "Для подготовки обращения необходимо дать отдельное согласие на обработку персональных данных.";
    hint.classList.add("form-warning");
    consent?.focus();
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
    "Отметка отдельного согласия на обработку персональных данных: пользователь установил обязательный флажок формы перед подготовкой этого письма.",
    "Текст согласия и политика обработки данных доступны на сайте «Точка спора».",
    "Отправлено через сайт «Точка спора»."
  ].join("\n");

  hint.textContent = "Письмо подготовлено. Проверьте адрес получателя, текст обращения и отправьте письмо из почтового приложения.";
  hint.classList.remove("form-warning");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// Кнопка «Наверх».
const scrollTopButton = document.createElement("button");
scrollTopButton.className = "scroll-top";
scrollTopButton.type = "button";
scrollTopButton.setAttribute("aria-label", "Вернуться наверх");
scrollTopButton.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
document.body.appendChild(scrollTopButton);

const updateScrollTopButton = () => {
  scrollTopButton.classList.toggle("visible", window.scrollY > 320);
};
window.addEventListener("scroll", updateScrollTopButton, { passive: true });
updateScrollTopButton();
scrollTopButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
