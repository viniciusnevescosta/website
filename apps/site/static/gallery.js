const links = Array.from(document.querySelectorAll(".gallery-grid figure a"));
const viewer = document.createElement("dialog");
viewer.className = "photo-viewer";
viewer.setAttribute("aria-label", "Photograph");
viewer.innerHTML = '<img alt=""><p></p><footer><button type="button">Previous</button><button type="button" autofocus>Close</button><button type="button">Next</button></footer>';
document.body.append(viewer);
const [previous, close, next] = viewer.querySelectorAll("button");
let current = 0;
function show(index) {
  current = (index + links.length) % links.length;
  const link = links[current];
  const image = viewer.querySelector("img");
  image.src = link.href;
  image.alt = link.querySelector("img").alt;
  viewer.querySelector("p").textContent = link.nextElementSibling.textContent;
}
links.forEach((link, index) => link.addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  show(index);
  viewer.showModal();
}));
previous.onclick = () => show(current - 1);
next.onclick = () => show(current + 1);
close.onclick = () => viewer.close();
viewer.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") show(current - 1);
  if (event.key === "ArrowRight") show(current + 1);
});
