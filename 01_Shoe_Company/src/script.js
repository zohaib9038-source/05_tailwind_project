let header = document.querySelector("header");
let nav = document.querySelector("header nav");
let navigation = document.querySelector("header #navigation");
let cross = document.querySelector("header #cross");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("bg-black/70", "backdrop-blur-xs");
  } else {
    header.classList.remove("bg-black/70", "backdrop-blur-xs");
  }
});

// navigation.addEventListener("click", (e) => {
//   cross.classList.toggle("hidden");
//   nav.classList.toggle("hidden");
//   nav.classList.toggle("clickAble");
// });
header.addEventListener("click", (e) => {
  if (e.target.dataset.toggle == "navigation") {
    navigation.classList.add("hidden");
    cross.classList.remove("hidden");
    nav.classList.remove("hidden");
    nav.classList.add("clickAble");
  } else if (e.target.dataset.toggle == "cross") {
     navigation.classList.remove("hidden");
    cross.classList.add("hidden");
    nav.classList.add("hidden");
    nav.classList.remove("clickAble");
  }
});
