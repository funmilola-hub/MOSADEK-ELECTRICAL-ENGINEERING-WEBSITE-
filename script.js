const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const themeToggle = document.querySelector("#theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const currentYear = document.querySelector("#current-year");
const businessEmail = "mosesadekoje4@gmail.com";
const themeStorageKey = "mosadek-theme";

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem(themeStorageKey);
} catch {
  // Use the device preference if browser storage is unavailable.
}

const prefersDark = Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
const initialTheme = savedTheme === "light" || savedTheme === "dark"
  ? savedTheme
  : (prefersDark ? "dark" : "light");

function setTheme(theme, saveChoice) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    const label = themeToggle.querySelector(".theme-toggle-label");
    const icon = themeToggle.querySelector(".theme-toggle-icon");
    if (label) label.textContent = isDark ? "Light mode" : "Dark mode";
    if (icon) icon.textContent = isDark ? "☀" : "☾";
  }

  if (themeMeta) {
    themeMeta.setAttribute("content", isDark ? "#111111" : "#ffffff");
  }

  if (saveChoice) {
    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch {
      // Theme still changes for this visit if browser storage is unavailable.
    }
  }
}

setTheme(initialTheme, false);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme, true);
  });
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    });
  });
}

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const subject = "Electrical service enquiry — MOSADEK ELECTRICAL ENGINEERING";
    const body = [
      `Name: ${formData.get("name")}`,
      `Contact details: ${formData.get("contact")}`,
      "",
      "Message:",
      formData.get("message"),
    ].join("\n");
    const mailto = `mailto:${businessEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formStatus.textContent = `Your email app should open with this enquiry addressed to ${businessEmail}. Review it there and press Send to email us. If no app opens, email us directly at ${businessEmail}.`;
    window.location.href = mailto;
  });
}
