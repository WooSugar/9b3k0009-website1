const scenes = [
  { file: "hero", title: "雷射舞池", alt: "兩位動漫化身在綠色雷射燈光交錯的舞池裡跳舞" },
  { file: "world", title: "星光世界", alt: "兩個帶著發光飛翼的化身，在藍色星空與光線環繞的世界飛行" },
  { file: "social", title: "化身合照", alt: "動漫少女、噴火龍與其他造型的玩家化身一起合照" },
  { file: "game", title: "虛擬桌遊之夜", alt: "多位玩家化身圍坐在擺著棋子與骰子的桌邊" }
];
const heroImage = document.querySelector("#hero-img");
const count = document.querySelector("#count");
const scene = document.querySelector("#scene");
let currentScene = 0;

function showScene(index) {
  currentScene = (index + scenes.length) % scenes.length;
  const selected = scenes[currentScene];
  heroImage.src = "images/" + selected.file + ".jpg";
  heroImage.alt = selected.alt;
  count.textContent = String(currentScene + 1).padStart(2, "0");
  scene.textContent = "VRChat 實景 ／ " + selected.title;
}

showScene(0);
document.querySelector("#prev").addEventListener("click", () => showScene(currentScene - 1));
document.querySelector("#next").addEventListener("click", () => showScene(currentScene + 1));

const viewer = document.querySelector("#viewer");
const fullImage = document.querySelector("#full-image");
document.querySelectorAll("[data-photo]").forEach(button => {
  const selected = scenes[Number(button.dataset.photo)];
  button.querySelector("img").alt = selected.alt;
  button.addEventListener("click", () => {
    fullImage.src = "images/" + selected.file + ".jpg";
    fullImage.alt = selected.alt;
    document.querySelector("#full-caption").textContent = selected.title + "　·　VRChat 遊戲畫面";
    viewer.setAttribute("aria-label", selected.title);
    viewer.showModal();
  });
});
document.querySelector("#close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", event => {
  if (event.target === viewer) {
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  }
});

const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "收合導覽" : "展開導覽");
}
menu.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => toggleMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
const links = [...nav.querySelectorAll("a")];
function highlightSection() {
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const active = atEnd ? links.at(-1) : [...links].reverse().find(link =>
    document.querySelector(link.hash).getBoundingClientRect().top <= window.innerHeight * .4
  ) || links[0];
  links.forEach(link => {
    link.classList.toggle("active", link === active);
    if (link === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
highlightSection();
window.addEventListener("scroll", highlightSection, { passive: true });

