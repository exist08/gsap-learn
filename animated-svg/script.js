const anurag = document.getElementById("anurag");
const pathLength = anurag.getTotalLength();

console.log("Path Length:", pathLength);

// Set initial state - line is invisible
gsap.set(anurag, {
  strokeDasharray: pathLength,
  strokeDashoffset: pathLength,
});

// Animate the stroke drawing in
gsap.to(anurag, {
  strokeDashoffset: 0,
  duration: 3,
  ease: "power2.inOut",
  delay: 0.5,
});

// Optional: Fill in the text after drawing
gsap.to(anurag, {
  fill: "#00ff88",
  duration: 0.5,
  delay: 2,
});
gsap.to(".loading", {
  scale: .5,
  duration: 0.5,
  delay: 3,
})
gsap.to(".loading", {
  scale: .2,
  rotateY: 720,
  duration: 1,
  x: -2000,
  delay: 4,
  onComplete: () => {
    gsap.to(".loading", {
      display: "none",
    });
  },
})

