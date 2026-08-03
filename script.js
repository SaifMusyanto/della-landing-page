const header = document.querySelector("#site-header");
const drawer = document.querySelector("#menu-drawer");
const scrim = document.querySelector(".scrim");
const menuButton = document.querySelector(".menu-button");
const drawerClose = document.querySelector(".drawer-close");

document.querySelectorAll("[data-disabled]").forEach((link) => {
  link.setAttribute("aria-disabled", "true");
  link.addEventListener("click", (event) => event.preventDefault());
});

function setDrawer(open) {
  drawer.classList.toggle("open", open);
  scrim.classList.toggle("visible", open);
  document.body.classList.toggle("no-scroll", open);
  drawer.setAttribute("aria-hidden", String(!open));
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => setDrawer(true));
drawerClose.addEventListener("click", () => setDrawer(false));
scrim.addEventListener("click", () => setDrawer(false));
drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setDrawer(false)));
document.addEventListener("keydown", (event) => event.key === "Escape" && setDrawer(false));

const syncHeader = () => header.classList.toggle("is-hero", scrollY < 70);
addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

document.querySelectorAll(".feature-panel").forEach((panel) => {
  const activate = () => {
    document.querySelectorAll(".feature-panel").forEach((item) => item.classList.remove("active"));
    panel.classList.add("active");
  };
  panel.addEventListener("mouseenter", activate);
  panel.addEventListener("focus", activate);
});

const featureData = [...document.querySelectorAll(".feature-panel")].map((panel) => ({
  image: panel.querySelector("img").getAttribute("src"),
  alt: panel.querySelector("img").alt,
  title: panel.querySelector("h3").textContent,
  copy: panel.querySelector("p").textContent
}));
let featureIndex = 0;
const mobileTrack = document.querySelector(".mobile-feature-track");
function drawFeature() {
  const item = featureData[featureIndex];
  mobileTrack.innerHTML = `<article class="mobile-card"><img src="${item.image}" alt="${item.alt}"><h3>${item.title}</h3><hr><p>${item.copy}</p></article>`;
}
document.querySelector(".mobile-feature .previous").addEventListener("click", () => { featureIndex = (featureIndex - 1 + featureData.length) % featureData.length; drawFeature(); });
document.querySelector(".mobile-feature .next").addEventListener("click", () => { featureIndex = (featureIndex + 1) % featureData.length; drawFeature(); });
drawFeature();

const locationForm = document.querySelector(".location-form");
const result = document.querySelector(".location-result");
function showLocation(message) {
  result.innerHTML = `<h3 style="font-size:36px">Hasil</h3><p>${message}</p>`;
  result.classList.add("visible");
}
locationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const postcode = locationForm.querySelector("input").value.trim();
  showLocation(`Menampilkan restoran DELLA terdekat dari <strong>${postcode}</strong>. Hubungkan formulir demo ini ke API lokasi pilihan Anda.`);
});
document.querySelector(".use-location").addEventListener("click", () => {
  if (!navigator.geolocation) return showLocation("Geolokasi tidak didukung oleh peramban ini.");
  showLocation("Mencari DELLA terdekat…");
  navigator.geolocation.getCurrentPosition(
    () => showLocation("Lokasi ditemukan. Hubungkan demo ini ke API lokasi untuk menampilkan restoran DELLA terdekat."),
    () => showLocation("Kami tidak dapat mengakses lokasi Anda. Coba masukkan kode pos.")
  );
});

document.querySelectorAll(".promo-image").forEach((promo) => {
  const image = promo.querySelector("img");
  const gallery = promo.dataset.gallery.split(",");
  let timer;
  let index = 0;
  promo.addEventListener("mouseenter", () => {
    timer = setInterval(() => { index = (index + 1) % gallery.length; image.src = gallery[index]; }, 850);
  });
  promo.addEventListener("mouseleave", () => { clearInterval(timer); index = 0; image.src = gallery[0]; });
  promo.addEventListener("mousemove", (event) => {
    const bounds = promo.getBoundingClientRect();
    promo.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
    promo.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
  });
});

const articleTrack = document.querySelector(".article-track");
document.querySelector(".article-slider .previous").addEventListener("click", () => articleTrack.scrollBy({ left: -articleTrack.clientWidth * .7, behavior: "smooth" }));
document.querySelector(".article-slider .next").addEventListener("click", () => articleTrack.scrollBy({ left: articleTrack.clientWidth * .7, behavior: "smooth" }));

const brandStoryModal = document.querySelector(".brand-story-modal");
document.querySelector(".brand-story-button").addEventListener("click", () => brandStoryModal.showModal());
document.querySelector(".modal-close").addEventListener("click", () => brandStoryModal.close());
brandStoryModal.addEventListener("click", (event) => {
  const rect = brandStoryModal.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) brandStoryModal.close();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("in-view"));
}, { threshold: .03, rootMargin: "0px 0px 80px 0px" });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

