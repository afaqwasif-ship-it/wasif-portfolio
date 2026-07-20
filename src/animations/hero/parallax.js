import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function heroParallax() {
  const monitor = document.querySelector(".hero-monitor");

  if (!monitor) return;

  gsap.to(monitor, {
    y: -140,
    ease: "none",
    scrollTrigger: {
      trigger: "#home",
      start: "top top",
      end: "bottom top",
      scrub: 0.8,
    },
  });
}