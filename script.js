// Set this to true after all four dives and three frame-locked connectors are in assets/vid/.
const USE_SCRUB_CLIPS = false;
const sections = [
  {
    id: "garden",
    label: "The garden",
    still: USE_SCRUB_CLIPS ? "assets/still_garden.png" : "assets/garden.svg",
    clip: USE_SCRUB_CLIPS ? "assets/vid/dive_garden.mp4" : "",
    accent: "#78816b",
    eyebrow: "01 — Gathered at first light",
    title: "Where the day begins.",
    body: "Bergamot, green leaves and the first white jasmine gathered while the air is still cool.",
    tags: ["Slow harvested", "Botanical"],
    scroll: 1.5,
  },
  {
    id: "atelier",
    label: "The atelier",
    still: USE_SCRUB_CLIPS ? "assets/still_atelier.png" : "assets/atelier.svg",
    clip: USE_SCRUB_CLIPS ? "assets/vid/dive_atelier.mp4" : "",
    accent: "#a27768",
    eyebrow: "02 — Made by hand",
    title: "A little room for wonder.",
    body: "In our quiet atelier, each ingredient is distilled and studied before it ever meets another.",
    tags: ["Small batch", "Made in Grasse"],
    scroll: 1.5,
  },
  {
    id: "blend",
    label: "The blend",
    still: USE_SCRUB_CLIPS ? "assets/still_blend.png" : "assets/blend.svg",
    clip: USE_SCRUB_CLIPS ? "assets/vid/dive_blend.mp4" : "",
    accent: "#9a8069",
    eyebrow: "03 — Notes in balance",
    title: "A softer kind of lasting.",
    body: "Citrus opens into jasmine, then settles close to the skin with cedar, vetiver and soft musk.",
    tags: ["Citrus", "White floral", "Soft woods"],
    scroll: 1.55,
  },
  {
    id: "soft-hour",
    label: "No. 01 Soft Hour",
    still: USE_SCRUB_CLIPS ? "assets/still_hero.png" : "assets/hero.svg",
    clip: USE_SCRUB_CLIPS ? "assets/vid/dive_hero.mp4" : "",
    accent: "#ac7c70",
    eyebrow: "Serein — Eau de parfum",
    title: "Keep a little daylight.",
    body: "No. 01 Soft Hour. A considered fragrance for the moments you wish would stay.",
    tags: ["50 ml", "Made in France"],
    cta: {
      primary: { label: "Add to bag · $148", href: "#add-to-bag" },
      secondary: { label: "Explore the notes", href: "#scent-notes" },
    },
    scroll: 1.6,
  },
];

mountLetsScroll(document.getElementById("world"), {
  brand: { name: "SEREIN", href: "#top" },
  cta: { label: "Shop No. 01", href: "#add-to-bag" },
  hint: "scroll to follow the scent",
  diveScroll: 1.45,
  connScroll: 1.0,
  nav: true,
  atmosphere: true,
  sections,
  connectors: USE_SCRUB_CLIPS
    ? ["assets/vid/conn_1.mp4", "assets/vid/conn_2.mp4", "assets/vid/conn_3.mp4"]
    : [null, null, null],
});

let bagCount = 0;
let toastTimer;
const toast = document.querySelector(".toast");
function addToBag(event) {
  if (!event.target.closest('a[href="#add-to-bag"]')) return;
  event.preventDefault();
  bagCount += 1;
  document.querySelector(".bag__count").textContent = String(bagCount);
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}
document.addEventListener("click", addToBag);

document.querySelectorAll('a[href="#scent-notes"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector("#scent-notes").scrollIntoView({ behavior: "smooth" });
  });
});
