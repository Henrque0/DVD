const dvd = document.getElementById("dvd");
let x = 0;
let y = 0;
let speedX = 3;
let speedY = 3;
const images = [
  "img/dvd.jpg",
  "img/dvd1.jpg"
];
let currentImage = 0;
function changeColor() {
  currentImage++;
  if (currentImage >= images.length) {
    currentImage = 0;
  }
  dvd.src = images[currentImage];
}
function animate() {
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;
  const logoWidth = dvd.clientWidth;
  const logoHeight = dvd.clientHeight;
  x += speedX;
  y += speedY;
  if (x <= 0 || x + logoWidth >= screenWidth) {
    speedX = -speedX;
    changeColor();
  }
  if (y <= 0 || y + logoHeight >= screenHeight) {
    speedY = -speedY;
    changeColor();
  }
  dvd.style.left = x + "px";
  dvd.style.top = y + "px";
  requestAnimationFrame(animate);
}
animate();