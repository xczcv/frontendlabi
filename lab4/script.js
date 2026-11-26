const titles = [
  document.getElementById("films"),
  document.querySelector("#film-list"),
];
titles.forEach((element, index) => {
  element.tabIndex = 0;
  function recolor() {
    const next = element.classList.contains("selected")
      ? "alternate"
      : "selected";
    element.classList.remove("selected", "alternate");
    element.classList.add(next);
  }
  element.addEventListener("click", recolor);
  element.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      recolor();
    }
  });
});
const album = document.getElementById("photos");
const original = album.firstElementChild.cloneNode(true);
const pictures = ["sunset", "harbour", "walk", "scooters"];
const captions = [
  "Вечір над затокою",
  "Човни у порту",
  "Прогулянка набережною",
  "Скутери біля пальм",
];
let added = 1;
let width = 384;
function updateAlbum() {
  album
    .querySelectorAll("img")
    .forEach((image) => (image.style.width = width + "px"));
  document.getElementById("smaller").disabled =
    !album.children.length || width <= 192;
  document.getElementById("larger").disabled =
    !album.children.length || width >= 768;
  document.getElementById("remove").disabled = !album.children.length;
}
document.getElementById("add").onclick = () => {
  const figure = original.cloneNode(true);
  const index = added++ % pictures.length;
  const image = figure.querySelector("img");
  image.src = "../assets/" + pictures[index] + ".jpg";
  image.alt = captions[index];
  figure.querySelector("figcaption").textContent = captions[index];
  album.append(figure);
  updateAlbum();
};
document.getElementById("remove").onclick = () => {
  album.lastElementChild?.remove();
  updateAlbum();
};
document.getElementById("larger").onclick = () => {
  width += 64;
  updateAlbum();
};
document.getElementById("smaller").onclick = () => {
  width -= 64;
  updateAlbum();
};
updateAlbum();
