alert("hello animal lovers");
// MOBILE MENU FUNCTIONALITY
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll("#navLinks a");

  // Open/close menu
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show-menu");
  });

  // Close menu when a link is clicked
  links.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show-menu");
    });
  });
});
