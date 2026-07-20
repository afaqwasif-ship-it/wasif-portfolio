import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function workReveal(root) {
  const topBar = root?.querySelector(".work-topbar");
  const video = root?.querySelector(".work-video");
  const textElements = root?.querySelectorAll(".work-left > *");
  const description = root?.querySelector(".work-right");

  if (!root || !topBar || !video || !textElements?.length || !description) return undefined;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = (value) => (prefersReducedMotion ? 0 : value);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: "top 70%",
      toggleActions: prefersReducedMotion ? "play none none none" : "play none none reverse",
    },
  });

  tl.from(topBar, {
    y: 40,
    opacity: 0,
    duration: duration(0.7),
  })
    .from(
      video,
      {
        y: 60,
        scale: 1.08,
        opacity: 0,
        duration: duration(1),
        ease: "power3.out",
      },
      prefersReducedMotion ? 0 : "-=0.3"
    )
    .from(
      textElements,
      {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: duration(0.6),
      },
      prefersReducedMotion ? 0 : "-=0.5"
    )
    .from(
      description,
      {
        y: 30,
        opacity: 0,
        duration: duration(0.6),
      },
      prefersReducedMotion ? 0 : "-=0.4"
    );

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
