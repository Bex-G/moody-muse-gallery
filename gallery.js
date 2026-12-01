import items from "./items.js";

function populate(items) {
  const gallery = document.getElementById("gallery");
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const card = document.createElement("div");
    card.className = "gallery-item";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", "view " + item.name);
    btn.className = "gallery-image-btn";
    const img = document.createElement("img");
    img.src = item.img;
    img.alt = "";
    img.loading = "lazy";
    btn.append(img);
    btn.addEventListener("click", (e) => {
      openModal(item, e);
    });
    card.append(btn);
    fragment.append(card);
  }
  gallery.append(fragment);
}

let lastFocusedElement = null;
const closeBtn = document.getElementById("closeBtn");

function openModal(item, event) {
  if (!item) return;

  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("img01");
  const imgName = document.getElementById("imgName");
  const media = document.getElementById("media");
  const description = document.getElementById("description");

  if (!modal || !modalImg) return;

  lastFocusedElement = event?.currentTarget || document.activeElement;

  modal.hidden = false;
  modal.style.display = "block";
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
  const modal = document.getElementById("imgModal");
  if (!modal) return;

  modal.style.display = "none";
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
  const modal = document.getElementById("imgModal");
  const isOpen = modal && !modal.hidden && modal.style.display !== "none";

  if (event.key === "Escape" && isOpen) {
    closeModal();
  }
});

// just for fun!
const audio = new Audio("./assets/meow.mp3");

const kittyBtn = document.getElementById("kittyBtn");
if (kittyBtn) {
  kittyBtn.addEventListener("click", () => {
    audio.play().catch((error) => {
      console.warn("could not play meow sound:", error);
    });
  });
}
