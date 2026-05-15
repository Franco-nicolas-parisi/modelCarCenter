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

// LIGHTBOX

const imagenesTrabajo = document.querySelectorAll(".trabajo img")
const lightbox = document.querySelector(".lightbox")
const lightboxImg = document.querySelector(".lightbox-img")
const cerrarLightbox = document.querySelector(".cerrar-lightbox")

imagenesTrabajo.forEach((img) => {
  img.addEventListener("click", () => {
    lightbox.classList.add("active")
    lightboxImg.src = img.src
  })
})

cerrarLightbox.addEventListener("click", () => {
  lightbox.classList.remove("active")
})

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active")
  }
})

// ANIMACIONES AL SCROLL

const elementosFade = document.querySelectorAll(".fade-in")

const mostrarElementos = () => {
  elementosFade.forEach((elemento) => {
    const topElemento = elemento.getBoundingClientRect().top

    if (topElemento < window.innerHeight - 100) {
      elemento.classList.add("visible")
    }
  })
}

window.addEventListener("scroll", mostrarElementos)

mostrarElementos()




