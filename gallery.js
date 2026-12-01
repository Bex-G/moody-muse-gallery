import items from "./items.js";

console.log(items);

document.getElementById("kitty").addEventListener("click", () => {
  const audio = new Audio("./assets/meow.mp3");
  audio.play();
});
