const images = [
  "./imgs/portfolio-divertissement.avif",
  "./imgs/portfolio-finance.avif",
  "./imgs/portfolio-pub.avif",
  "./imgs/portfolio-tech.avif",
  "./imgs/portfolio-energie.avif",
  "./imgs/portfolio-immo.avif",
  "./imgs/portfolio-sante.avif",
  "./imgs/portfolio-tourisme.avif",
  "./imgs/portfolio-divertissement.avif",
  "./imgs/portfolio-finance.avif",
  "./imgs/portfolio-pub.avif",
  "./imgs/portfolio-tech.avif",
  "./imgs/portfolio-energie.avif",
  "./imgs/portfolio-immo.avif",
  "./imgs/portfolio-sante.avif",
  "./imgs/portfolio-tourisme.avif",
]

const base = document.querySelector(".base");

images.forEach((image, index) => {
  const img = document.createElement("img");
  img.src = image;
  img.style.transform = `rotate(${index * 360 / images.length}deg) translateX(700px) rotateY(90deg)
  rotateZ(-90deg)`;
  base.appendChild(img);
});

gsap.fromTo(".hero", {
  perspective: 500,
}, {
  perspective: 20000,
  ease: "none",
  scrollTrigger: {
    trigger: ".intro",
    start: "top top",
    end: "bottom center",
    scrub: 1,
  },
});