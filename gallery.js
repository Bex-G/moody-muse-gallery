import items from "./items.js";

function populate(items) {
  const gallery = document.getElementById("gallery");
  const fragment = document.createDocumentFragment();
  for (const item of items) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", "view " + item.name);
    btn.className = "gallery-img-btn";
    const img = document.createElement("img");
    img.src = item.img;
    img.alt = "";
    img.loading = "lazy";
    btn.append(img);
    btn.addEventListener("click", (e) => {
      openModal(item, e);
    });
    fragment.append(btn);
  }
  gallery.append(fragment);
}

let lastFocusedElement = null;
const closeBtn = document.getElementById("closeBtn");
const modal = document.getElementById("imgModal");

function openModal(item, event) {
  if (!item) return;

  const modalImg = document.getElementById("img01");
  const imgName = document.getElementById("imgName");
  const media = document.getElementById("media");
  const description = document.getElementById("description");

  if (!modal || !modalImg) return;

  lastFocusedElement = event?.currentTarget || document.activeElement;

  modal.hidden = false;
  modalImg.src = item.img || "";
  modalImg.alt = item.name || "Artwork preview";
  if (imgName) imgName.textContent = item.name || "";
  if (media) media.textContent = item.media || "";
  if (description) description.textContent = item.description || "";

  if (closeBtn) {
    closeBtn.focus();
  }
}

function closeModal() {
  if (!modal) return;

  modal.hidden = true;

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
  lastFocusedElement = null;
}

// program to run
populate(items);

if (closeBtn) {
  closeBtn.addEventListener("click", closeModal);
}

document.addEventListener("keydown", (event) => {
  const isOpen = modal && !modal.hidden;

  if (event.key === "Escape" && isOpen) {
    closeModal();
  }
});

// just for fun!
const audio = new Audio("./assets/sounds/meow.mp3");

const kittyBtn = document.getElementById("kittyBtn");
if (kittyBtn) {
  kittyBtn.addEventListener("click", () => {
    audio.play().catch((error) => {
      console.warn("could not play meow sound:", error);
    });
  });
}
