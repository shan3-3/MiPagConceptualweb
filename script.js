// FAVORITOS
let favoritos = [];

function addToFavorites(imageSrc) {
  if (favoritos.includes(imageSrc)) {
    alert("Esta imagen ya está en favoritos ❤️");
    return;
  }
  favoritos.push(imageSrc);
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  alert("Imagen agregada a favoritos ❤️");
}

window.onload = function() {
  // Mostrar favoritos
  if (window.location.pathname.includes("favoritos.html")) {
    let favDiv = document.getElementById("favoritos-contenido");
    favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    favoritos.forEach(src => {
      let img = document.createElement("img");
      img.src = src;
      img.style.width = "200px";
      img.style.margin = "10px";
      img.style.borderRadius = "15px";
      favDiv.appendChild(img);
    });
  }

  // Inicializar slider si existe
  if (document.querySelector(".slides")) {
    showSlide(currentSlide);
  }
};

// SLIDER
let currentSlide = 0;

function showSlide(index) {
  let slides = document.querySelectorAll(".slides img");
  if (index >= slides.length) currentSlide = 0;
  if (index < 0) currentSlide = slides.length - 1;

  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === currentSlide) slide.classList.add("active");
  });
}

function changeSlide(n) {
  currentSlide += n;
  showSlide(currentSlide);
}
