"use strict";

const courses = [...document.querySelectorAll(".courses details")];
const query = document.querySelector("#query");
const clearButton = document.querySelector("#clear");
const statusLine = document.querySelector("#results");
const empty = document.querySelector("#empty");

function filterCourses() {
  const term = query.value.trim().toLocaleLowerCase(document.documentElement.lang);
  let count = 0;
  for (const course of courses) {
    course.hidden = !course.textContent.toLocaleLowerCase(document.documentElement.lang).includes(term);
    if (!course.hidden) count += 1;
  }
  clearButton.hidden = query.value.length === 0;
  empty.hidden = count !== 0;
  statusLine.textContent = count ? statusLine.dataset.subjects + ": " + count : empty.textContent;
}

document.querySelector(".search").hidden = false;
query.addEventListener("input", filterCourses);
clearButton.addEventListener("click", () => {
  query.value = "";
  filterCourses();
  query.focus();
});

const locales = [...document.querySelectorAll(".locales a")];
const navLinks = [...document.querySelectorAll("nav a")];
const sectionIds = ["overview", "projects", "studies", "profile", "contact"];
const sections = sectionIds.map(id => document.getElementById(id));
let currentSection = "overview";

function updateLinks() {
  for (const link of locales) {
    link.hash = currentSection;
  }
  for (const link of navLinks) {
    if (link.hash === "#" + currentSection) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function trackSection() {
  const marker = Math.min(180, window.innerHeight / 3);
  const explicit = location.hash.slice(1);
  let active = sections[0];
  for (const section of sections) {
    const box = section.getBoundingClientRect();
    if (box.top > marker) continue;
    if (box.bottom > marker && section.id === explicit) {
      active = section;
      break;
    }
    if (box.top > active.getBoundingClientRect().top + 1 || section.id === explicit) active = section;
  }
  const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1;
  const target = sections.find(section => section.id === explicit);
  const targetTop = target?.getBoundingClientRect().top;
  const visibleTarget = targetTop >= 0 && targetTop < window.innerHeight;
  currentSection = atBottom ? (visibleTarget ? target.id : "contact") : active.id;
  updateLinks();
}
window.addEventListener("scroll", trackSection, {passive:true});
window.addEventListener("hashchange", trackSection);
window.addEventListener("pageshow", trackSection);
trackSection();

const transferKey = "serdar-portfolio-language-transition";
for (const link of locales) {
  link.addEventListener("click", () => {
    try {
      sessionStorage.setItem(transferKey, JSON.stringify({
        target: link.hreflang,
        open: courses.filter(course => course.open).map(course => course.id)
      }));
    } catch { /* Native links still navigate when storage is unavailable. */ }
  });
}
try {
  const state = JSON.parse(sessionStorage.getItem(transferKey));
  sessionStorage.removeItem(transferKey);
  if (state?.target === document.documentElement.lang && Array.isArray(state.open)) {
    for (const course of courses) course.open = state.open.includes(course.id);
  }
} catch { /* A stale or inaccessible transfer leaves the default list available. */ }
