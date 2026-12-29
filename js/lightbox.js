const images = document.querySelectorAll(".galerie img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeButton = document.querySelector("#lightbox button");
let lastFocusedImage = null;

images.forEach(function(img) {
img.addEventListener("click", function() {
lightboxImg.src = img.src;
lightboxImg.alt = img.alt;
lightbox.style.display = "flex";
lastFocusedImage = img;
closeButton.focus();
});
img.addEventListener("keydown", function(event) {
if (event.key === "Enter" || event.key === " ") {
event.preventDefault();
img.click();
}
});
});  

closeButton.addEventListener("click", function() {
lightbox.style.display = "none";
lastFocusedImage.focus();
});

document.addEventListener("keydown", function(event) {
if (event.key === "Escape" && lightbox.style.display === "flex") {
lightbox.style.display = "none";
lastFocusedImage.focus();
}  
});

lightbox.addEventListener("click", function(event) {
if (event.target === lightbox) {
lightbox.style.display = "none";
lastFocusedImage.focus();
}
});

