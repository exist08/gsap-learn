

gsap.to(".box", {
  x: "80vw",
  ease: "none",
  scrollTrigger: {
    trigger: ".intro",
    start: "top top",
    end: "bottom center",
    scrub: true,
  },
});



// gsap.to(".name-upper-half", {
//   y: "-50%",
//   ease: "none",
//   scrollTrigger: {
//     trigger: ".intro",
//     start: "top top",
//     end: "bottom center",
//     scrub: true,
//   },
// });

// gsap.to(".name-lower-half", {
//   y: "50%",
//   ease: "none",
//   scrollTrigger: {
//     trigger: ".intro",
//     start: "top top",
//     end: "bottom center",
//     scrub: true,
//   },
// });


let tl = gsap.timeline();
let tl2 = gsap.timeline();

const ANIMATION_DURATION = 1.3;
const DELAY = 1;
const EASE = "power1.in";

tl.to(".name-upper-half", {
  y: "-101%",
  ease: EASE,
  delay: DELAY,
  duration: ANIMATION_DURATION,
})

tl2.to(".name-lower-half", {
  y: "101%",
  ease: EASE,
  delay: DELAY,
  duration: ANIMATION_DURATION,
});