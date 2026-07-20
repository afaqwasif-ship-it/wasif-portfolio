import { gsap } from "gsap";

export function workHover(root) {
  const container = root?.querySelector(".work-video");
  const video = container?.querySelector("video");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!video || !canHover.matches || prefersReducedMotion.matches) return undefined;

  const enter = () => {
    gsap.to(video, {
      scale: 1.035,
      duration: 0.7,
      ease: "power3.out",
      overwrite: true,
    });
  };

  const leave = () => {
    gsap.to(video, {
      scale: 1,
      duration: 0.8,
      ease: "power3.out",
      overwrite: true,
    });
  };

  container.addEventListener("pointerenter", enter);
  container.addEventListener("pointerleave", leave);

  return () => {
    container.removeEventListener("pointerenter", enter);
    container.removeEventListener("pointerleave", leave);
    gsap.killTweensOf(video);
  };
}
