import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function galleryReveal(root) {
  const heading = root?.querySelector(".gallery-heading");
  const items = root?.querySelectorAll(".gallery-item");

  if (!root || !heading || !items?.length) return undefined;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: "top 75%",
      toggleActions: prefersReducedMotion ? "play none none none" : "play none none reverse",
    },
  });

  timeline
    .from(heading, {
      y: prefersReducedMotion ? 0 : 24,
      autoAlpha: 0,
      duration: prefersReducedMotion ? 0 : 0.55,
      ease: "power3.out",
    })
    .from(
      items,
      {
        y: prefersReducedMotion ? 0 : 30,
        autoAlpha: 0,
        duration: prefersReducedMotion ? 0 : 0.5,
        stagger: prefersReducedMotion ? 0 : 0.06,
        ease: "power3.out",
      },
      prefersReducedMotion ? 0 : "-=0.2"
    );

  return () => {
    timeline.scrollTrigger?.kill();
    timeline.kill();
  };
}
