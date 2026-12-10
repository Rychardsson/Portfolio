"use strict";

const page = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

function syncThemeControl() {
  const isLight = page.dataset.theme === "light";
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.querySelector(".theme-icon").textContent = isLight ? "☾" : "☼";
  themeColor.content = isLight ? "#f3f5ef" : "#111714";
}

function track(event, category, label, value = 1) {
  window.gtag?.("event", event, {
    event_category: category,
    event_label: label,
    value,
  });
}

themeToggle.hidden = false;
syncThemeControl();
themeToggle.addEventListener("click", () => {
  const theme = page.dataset.theme === "light" ? "dark" : "light";
  page.dataset.theme = theme;
  syncThemeControl();

  try {
    localStorage.setItem("theme", theme);
  } catch {
    // A preferência continua aplicada na página atual.
  }
  track("theme_change", "user_preference", theme);
});

const menuButton = document.querySelector("#mobile-menu-button");
const navigation = document.querySelector("#site-nav");
const mobileViewport = window.matchMedia("(max-width: 54rem)");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.hidden = mobileViewport.matches && !open;
}

function syncMenu() {
  const focusWasInNavigation = navigation.contains(document.activeElement);
  const focusWasOnToggle = document.activeElement === menuButton;
  menuButton.hidden = !mobileViewport.matches;
  navigation.classList.toggle("is-disclosure", mobileViewport.matches);
  setMenu(false);

  if (mobileViewport.matches && focusWasInNavigation) menuButton.focus();
  if (!mobileViewport.matches && focusWasOnToggle) navigation.querySelector("a").focus();
}

syncMenu();
mobileViewport.addEventListener("change", syncMenu);

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") === "false");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});

document.addEventListener("focusin", (event) => {
  if (event.target !== menuButton && !navigation.contains(event.target)) setMenu(false);
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !mobileViewport.matches) return;

  const section = document.getElementById(link.hash.slice(1));
  section.setAttribute("tabindex", "-1");
  section.focus({ preventScroll: true });
  setMenu(false);
});

const form = document.querySelector("#contact-form");
const textFields = [form.elements.name, form.elements.message];
const minimumMessages = ["Informe um nome com pelo menos 2 caracteres.", "Escreva uma mensagem com pelo menos 10 caracteres."];

textFields.forEach((field) => {
  field.addEventListener("input", () => field.setCustomValidity(""));
});

form.addEventListener("submit", (event) => {
  if (form.elements._honey.value.trim()) {
    event.preventDefault();
    return;
  }

  textFields.forEach((field, index) => {
    field.setCustomValidity(field.value.trim().length < field.minLength ? minimumMessages[index] : "");
  });
  if (!form.reportValidity()) {
    event.preventDefault();
    return;
  }

  track("form_submit", "contact", "contact_form_submit");
});

document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  if (link.dataset.project) track("project_click", "portfolio_projects", link.dataset.project);
  if (link.dataset.social) track("social_click", "social_media", link.dataset.social);
  if (link.id === "back-to-top") track("back_to_top", "navigation", "back_to_top_button");
  if (link.hash && link.getAttribute("href").startsWith("#")) {
    track("navigation", "scroll_navigation", link.hash.slice(1));
  }
});

const navSections = [...navigation.querySelectorAll("a")].map((link) => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
}));
const header = document.querySelector("#main-header");
const scrollDepths = [25, 50, 75, 100];
let updatePending = false;

function updateScrollState() {
  const activationLine = header.getBoundingClientRect().bottom + 24;
  const reachedBottom = window.innerHeight + window.scrollY >= page.scrollHeight - 2;
  const active = reachedBottom
    ? navSections.at(-1)
    : navSections.findLast(({ section }) => section.getBoundingClientRect().top <= activationLine);
  navSections.forEach(({ link }) => {
    if (link === active?.link) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });

  const scrollRange = page.scrollHeight - window.innerHeight;
  const percent = scrollRange > 0 ? Math.round(window.scrollY / scrollRange * 100) : 0;
  while (scrollDepths.length && percent >= scrollDepths[0]) {
    const depth = scrollDepths.shift();
    track("scroll_depth", "engagement", depth + "_percent", depth);
  }
  updatePending = false;
}

function scheduleScrollUpdate() {
  if (updatePending) return;
  updatePending = true;
  window.requestAnimationFrame(updateScrollState);
}

window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate);
window.addEventListener("load", scheduleScrollUpdate);
updateScrollState();
track("page_load", "application", "portfolio_loaded");
