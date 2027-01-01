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
const CONSENT_VERSION = "02.01.2027";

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
  const consentText = [
    "ОТДЕЛЬНОЕ СОГЛАСИЕ НА ОБРАБОТКУ ПЕРСОНАЛЬНЫХ ДАННЫХ",
    `Версия документа: ${CONSENT_VERSION}.`,
    "Я подтверждаю, что свободно, своей волей и в своём интересе даю Кокоулину Игорю Леонидовичу согласие на обработку указанных в этом письме имени, контактных данных, направления спора и описания ситуации для получения и рассмотрения обращения, связи со мной и оценки возможности оказания юридической помощи.",
    "Разрешённые действия: получение, запись, систематизация, накопление, хранение, уточнение, извлечение, использование, передача в пределах указанных в политике каналов связи, блокирование и уничтожение данных; обработка с использованием средств автоматизации и без них.",
    "Форма сайта не отправляет письмо автоматически и не сохраняет данные обращения в базе сайта. Я самостоятельно проверяю и отправляю это письмо. Политика обработки персональных данных: https://tochka-spora.ru/privacy.html",
    "Согласие может быть отозвано письмом на tochka.spora@yandex.ru с темой «Отзыв согласия на обработку персональных данных»."
  ].join("\n");

  const body = [
    `Имя: ${data.get("name")}`,
    `Контакт: ${data.get("contact")}`,
    `Направление: ${data.get("topic")}`,
    "",
    "Описание ситуации:",
    data.get("message"),
    "",
    consentText,
    "",
    "Отправлено через сайт «Точка спора»."
  ].join("\n");

  hint.textContent = "Письмо подготовлено. Проверьте адрес получателя, текст обращения и отдельный блок согласия, затем отправьте письмо из почтового приложения.";
  hint.classList.remove("form-warning");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  form.reset();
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
