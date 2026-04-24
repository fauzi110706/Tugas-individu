window.addEventListener("load", () => {
  const text = document.querySelector(".hero2-text");
  const img = document.querySelector(".hero2-img");

  text.style.opacity = 0;
  text.style.transform = "translateX(-50px)";

  img.style.opacity = 0;
  img.style.transform = "translateX(50px)";

  setTimeout(() => {
    text.style.transition = "1s";
    img.style.transition = "1s";

    text.style.opacity = 1;
    text.style.transform = "translateX(0)";

    img.style.opacity = 1;
    img.style.transform = "translateX(0)";
  }, 200);
});
function openModal(title, desc, img, tools, role, date) {
  const modal = document.getElementById("modal");

  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-desc").innerText = desc;
  document.getElementById("modal-img").src = img;

  document.getElementById("modal-tools").innerText = tools;
  document.getElementById("modal-role").innerText = role;
  document.getElementById("modal-date").innerText = date;

  modal.style.display = "flex";
}
function closeModal() {
  document.getElementById("modal").style.display = "none";
}
AOS.init({
  duration: 1000,
  once: true
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".menu a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

document.querySelectorAll(".card-3d").forEach(card => {

  const inner = card.querySelector(".card-inner");

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y / rect.height - 0.5) * 20;
    const rotateY = (x / rect.width - 0.5) * 20;

    inner.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`; // 🔥 tambah scale
  });

  card.addEventListener("mouseleave", () => {
    inner.style.transform =
      "rotateX(0) rotateY(0) scale(1)";
  });

});

