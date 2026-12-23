const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");
const openGift = document.getElementById("openGift");
const revealButton = document.getElementById("revealSurprise");
const surpriseMessage = document.getElementById("surpriseMessage");

openGift.addEventListener("click", () => {
  opening.classList.add("opening-leave");
  opening.style.transition = "opacity .8s ease, transform .8s ease";
  opening.style.opacity = "0";
  opening.style.transform = "scale(1.025)";
  window.setTimeout(() => {
    opening.hidden = true;
    mainContent.classList.remove("is-hidden");
    mainContent.classList.add("reveal");
    document.body.classList.add("gift-opened");
    window.scrollTo({top: 0, behavior: "instant"});
  }, 650);
});

revealButton.addEventListener("click", () => {
  surpriseMessage.hidden = false;
  surpriseMessage.classList.add("reveal");
  revealButton.textContent = "Khusus untuk kamu ♥";
  revealButton.disabled = true;
});

document.getElementById("year").textContent = new Date().getFullYear();

// Gentle reveal for sections as they enter the viewport.
const revealItems = document.querySelectorAll("[data-animate], .timeline-item, .reason-card, .memory-card, .promise-card");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  revealItems.forEach((item) => observer.observe(item));
}

// Photos: put files in assets/photos named hero, foto-1 ... foto-8.
const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"];
document.querySelectorAll("[data-photo]").forEach((slot) => {
  const name = slot.dataset.photo;
  const tryLoad = (i) => {
    if (i >= EXTENSIONS.length) return; // keep the placeholder
    const img = new Image();
    img.onload = () => {
      slot.replaceChildren(img);
      slot.classList.add("has-photo");
    };
    img.onerror = () => tryLoad(i + 1);
    img.alt = "Kenangan kita";
    img.src = `assets/photos/${name}.${EXTENSIONS[i]}`;
  };
  tryLoad(0);
});
