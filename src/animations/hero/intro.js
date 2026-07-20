import { gsap } from "gsap";

export function heroIntro() {
  const tl = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  tl.from(".hero-badge", {
    y: -40,
    opacity: 0,
    duration: 0.6,
  })
    .from(
      ".hero-title",
      {
        y: 80,
        opacity: 0,
        duration: 1,
      },
      "-=0.2"
    )
    .from(
      ".hero-subtitle",
      {
        y: 40,
        opacity: 0,
        duration: 0.7,
      },
      "-=0.6"
    )
    .from(
      ".hero-buttons > *",
      {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.5,
      },
      "-=0.4"
    )
    .from(
      ".hero-stats > *",
      {
        y: 20,
        opacity: 0,
        stagger: 0.12,
        duration: 0.5,
      },
      "-=0.3"
    )
    .from(
      ".hero-monitor",
      {
        scale: 0.92,
        opacity: 0,
        rotateY: -12,
        duration: 1.2,
      },
      "-=1"
    );

  return tl;
}