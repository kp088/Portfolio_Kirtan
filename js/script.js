var menuBtn = document.getElementById("menu-btn");
var navLinks = document.getElementById("nav-links");

// ----- Mobile menu -----
menuBtn.addEventListener("click", function () {
  var isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close the menu after a link is clicked
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ----- Footer year -----
document.getElementById("year").textContent = new Date().getFullYear();
