"use strict";

const previewDialog = document.querySelector(".preview-dialog");
if (typeof previewDialog?.showModal === "function") {
  const previewTitle = previewDialog.querySelector("h2");
  const previewImage = previewDialog.querySelector("img");
  let activePreview;
  for (const link of document.querySelectorAll(".project-preview")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const heading = link.closest(".project-entry").querySelector("h2, h3");
      if (!heading) return;
      event.preventDefault();
      activePreview = link;
      previewTitle.textContent = heading.textContent;
      previewImage.alt = link.querySelector("img").alt;
      previewImage.src = link.href;
      previewDialog.showModal();
    });
  }
  previewDialog.addEventListener("click", event => {
    if (event.target !== previewDialog) return;
    const {left, right, top, bottom} = previewDialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      previewDialog.close();
    }
  });
  previewDialog.addEventListener("close", () => {
    activePreview?.focus({preventScroll: true});
  });
}
