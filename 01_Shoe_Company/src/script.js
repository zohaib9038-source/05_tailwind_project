let header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("bg-black/70", "backdrop-blur-xs");
  } else {
    header.classList.remove("bg-black/70", "backdrop-blur-xs");
  }
});