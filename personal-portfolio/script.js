//MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
});

// CLOSE MENU AFTER CLICK
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// DARK MODE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  themeToggle.textContent =
    document.body.classList.contains("dark") ? "☀️" : "◐";
});

// PROFILE PHOTO
const profilePhoto = document.getElementById("profilePhoto");
const portraitFallback = document.getElementById("portraitFallback");

profilePhoto.addEventListener("load", () => {
  profilePhoto.style.display = "block";
  portraitFallback.style.display = "none";
});

profilePhoto.addEventListener("error", () => {
  profilePhoto.style.display = "none";
  portraitFallback.style.display = "grid";
});

// FOOTER YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();

// PROJECT LINKS
document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Add your actual project demo URL here.");
  });
});