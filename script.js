const PAGE_DATA = {
  home: {
    image: "./assets/pages/home.png",
    width: 1502,
    height: 5198,
    title: "Abilix PartnerX - Home",
    alt: "Abilix PartnerX home page, exactly matching page 1 of the supplied PDF",
    anchors: {
      solutions: 1450,
      about: 2250,
      resources: 4150,
    },
  },
  products: {
    image: "./assets/pages/products.png",
    width: 1440,
    height: 3935,
    title: "Abilix PartnerX - Products",
    alt: "Abilix PartnerX products listing, exactly matching page 2 of the supplied PDF",
  },
  curriculum: {
    image: "./assets/pages/curriculum.png",
    width: 1441,
    height: 3356,
    title: "Abilix PartnerX - Curriculum",
    alt: "Abilix PartnerX curriculum page, exactly matching page 3 of the supplied PDF",
  },
  wer: {
    image: "./assets/pages/wer.png",
    width: 1446,
    height: 1773,
    title: "Abilix PartnerX - WER",
    alt: "Abilix PartnerX WER gateway, exactly matching page 4 of the supplied PDF",
  },
};

const SHARED_HEADER_1502 = [
  { label: "Home", x: 112, y: 10, w: 130, h: 62, page: "home" },
  { label: "Products", x: 735, y: 10, w: 95, h: 62, page: "products" },
  { label: "Solutions", x: 835, y: 10, w: 100, h: 62, page: "home", anchor: "solutions" },
  { label: "Curriculum", x: 940, y: 10, w: 110, h: 62, page: "curriculum" },
  { label: "WER", x: 1052, y: 10, w: 72, h: 62, page: "wer" },
  { label: "Resources", x: 1125, y: 10, w: 108, h: 62, page: "home", anchor: "resources" },
  { label: "About Abilix", x: 1234, y: 8, w: 145, h: 65, page: "home", anchor: "about" },
];

const SHARED_HEADER_1440 = [
  { label: "Home", x: 112, y: 10, w: 130, h: 62, page: "home" },
  { label: "Products", x: 702, y: 10, w: 96, h: 62, page: "products" },
  { label: "Solutions", x: 798, y: 10, w: 100, h: 62, page: "home", anchor: "solutions" },
  { label: "Curriculum", x: 898, y: 10, w: 110, h: 62, page: "curriculum" },
  { label: "WER", x: 1008, y: 10, w: 70, h: 62, page: "wer" },
  { label: "Resources", x: 1078, y: 10, w: 108, h: 62, page: "home", anchor: "resources" },
  { label: "About Abilix", x: 1186, y: 8, w: 140, h: 65, page: "home", anchor: "about" },
];

const HOTSPOTS = {
  home: [
    ...SHARED_HEADER_1502,
    { label: "Modular - Learn More", x: 124, y: 2850, w: 362, h: 430, page: "products" },
    { label: "Krypton - Learn More", x: 490, y: 2850, w: 362, h: 430, page: "products" },
    { label: "Creative - Learn More", x: 856, y: 2850, w: 362, h: 430, page: "products" },
    { label: "School Krypton - Learn More", x: 1222, y: 2850, w: 278, h: 430, page: "products" },
    { label: "Learn more about WER", x: 780, y: 3675, w: 280, h: 85, page: "wer" },
  ],
  products: [...SHARED_HEADER_1440],
  curriculum: [...SHARED_HEADER_1440],
  wer: [
    ...SHARED_HEADER_1440,
    {
      label: "Go to WER external website",
      x: 196,
      y: 980,
      w: 230,
      h: 80,
      external: "http://en.wergame.org/",
    },
  ],
};

const canvas = document.getElementById("page-canvas");
const pageImage = document.getElementById("page-image");
const hotspotLayer = document.getElementById("hotspots");

function parseRoute() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const page = PAGE_DATA[parts[0]] ? parts[0] : "home";
  return { page, anchor: parts[1] };
}

function percent(value, total) {
  return `${(value / total) * 100}%`;
}

function makeHotspot(item, page) {
  const node = document.createElement("a");
  node.className = "hotspot";
  node.setAttribute("aria-label", item.label);
  node.title = item.label;
  node.style.left = percent(item.x, page.width);
  node.style.top = percent(item.y, page.height);
  node.style.width = percent(item.w, page.width);
  node.style.height = percent(item.h, page.height);

  if (item.external) {
    node.href = item.external;
    node.target = "_blank";
    node.rel = "noopener noreferrer";
  } else {
    node.href = `#/${item.page}${item.anchor ? `/${item.anchor}` : ""}`;
  }

  return node;
}

function centerHomeAnchor(anchorName, page) {
  const targetY = page.anchors?.[anchorName];
  if (typeof targetY !== "number") return;

  requestAnimationFrame(() => {
    const scale = canvas.getBoundingClientRect().width / page.width;
    const top = canvas.offsetTop + targetY * scale - window.innerHeight / 2;
    window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
  });
}

function render() {
  const route = parseRoute();
  const page = PAGE_DATA[route.page];

  document.title = page.title;
  canvas.style.maxWidth = `${page.width}px`;
  pageImage.src = page.image;
  pageImage.alt = page.alt;
  hotspotLayer.replaceChildren(...HOTSPOTS[route.page].map((item) => makeHotspot(item, page)));

  if (route.page === "home" && route.anchor) {
    if (pageImage.complete) centerHomeAnchor(route.anchor, page);
    else pageImage.addEventListener("load", () => centerHomeAnchor(route.anchor, page), { once: true });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

window.addEventListener("hashchange", render);
window.addEventListener("resize", () => {
  const route = parseRoute();
  if (route.page === "home" && route.anchor) centerHomeAnchor(route.anchor, PAGE_DATA.home);
});
window.addEventListener("DOMContentLoaded", render);
