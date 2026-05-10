//MENU

const menuToggle = document.querySelector(".menu-toggle")
const navLinks = document.querySelector("nav ul")
const linksMenu = document.querySelectorAll("nav ul a")

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active")
})

linksMenu.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active")
  })
})

//NAV

const navbar = document.querySelector("nav")

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})





