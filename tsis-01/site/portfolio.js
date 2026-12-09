"use strict";

const root = document.documentElement;

const menu = document.querySelector("#menu");
const menuButton = document.querySelector(".menu-toggle");
const compactMenu = matchMedia("(max-width: 860px)");
function showMenu(open) {
  menu.hidden = compactMenu.matches && !open;
  menuButton.setAttribute("aria-expanded", String(!menu.hidden));
}
function fitMenu() {
  const focusWasInMenu = menu.contains(document.activeElement);
  menuButton.hidden = !compactMenu.matches;
  showMenu(!compactMenu.matches);
  if (focusWasInMenu && menu.hidden) menuButton.focus();
}
fitMenu();
compactMenu.addEventListener("change", fitMenu);
menuButton.addEventListener("click", () => {
  const opening = menu.hidden;
  showMenu(opening);
  if (opening) menu.querySelector("a").focus();
});
document.querySelector(".mast").addEventListener("keydown", event => {
  if (event.key === "Escape" && compactMenu.matches && !menu.hidden) {
    showMenu(false);
    menuButton.focus();
  }
});

const query = document.querySelector("#query");
if (query) {
  const rows = [...document.querySelectorAll(".courses details")];
  const clear = document.querySelector("#clear");
  const status = document.querySelector("#results");
  const empty = document.querySelector("#empty");
  function filter() {
    const locale = root.lang;
    const value = query.value.trim().toLocaleLowerCase(locale);
    let count = 0;
    for (const row of rows) {
      row.hidden = !row.textContent.toLocaleLowerCase(locale).includes(value);
      if (!row.hidden) count++;
    }
    clear.hidden = !query.value;
    empty.hidden = count !== 0;
    status.textContent = count ? status.dataset.subjects + ": " + count : empty.textContent;
  }
  query.closest(".search").hidden = false;
  query.addEventListener("input", filter);
  clear.addEventListener("click", () => {
    query.value = "";
    filter();
    query.focus();
  });
}
