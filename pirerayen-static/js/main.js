document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");

  function handleScrollShadow() {
    if (window.scrollY > 10) {
      navbar.classList.add("shadow-sm");
    } else {
      navbar.classList.remove("shadow-sm");
    }
  }

  handleScrollShadow();
  window.addEventListener("scroll", handleScrollShadow);
});

