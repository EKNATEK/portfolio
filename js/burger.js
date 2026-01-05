// Burger menu toggle
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector("nav ul");

  hamburger.addEventListener("click", function () {
    navMenu.classList.toggle("open");

    // Skift mellem hamburger ikon og X
    if (navMenu.classList.contains("open")) {
      hamburger.textContent = "✕";
    } else {
      hamburger.textContent = "☰";
    }
  });

  // Luk menu når der klikkes på et link
  const navLinks = document.querySelectorAll("nav ul li a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navMenu.classList.remove("open");
      hamburger.textContent = "☰";
    });
  });

  // Luk menu hvis der klikkes udenfor
  document.addEventListener("click", function (event) {
    const isClickInsideNav = navMenu.contains(event.target);
    const isClickOnHamburger = hamburger.contains(event.target);

    if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      hamburger.textContent = "☰";
    }
  });
});
