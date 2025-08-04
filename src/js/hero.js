// Hero video parallax
const heroVideo = document.querySelector(".hero-video");
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  heroVideo.style.transform = `translateY(${scrollY * 0.3}px)`;
});
