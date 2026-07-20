import { gsap } from "gsap";

export function cursorFollow() {
  const cursor = document.querySelector(".custom-cursor");

  if (!cursor) return;

  const xTo = gsap.quickTo(cursor, "x", {
    duration: 0.18,
    ease: "power3.out",
  });

  const yTo = gsap.quickTo(cursor, "y", {
    duration: 0.18,
    ease: "power3.out",
  });

  function move(e) {
    xTo(e.clientX);
    yTo(e.clientY);
  }

  window.addEventListener("mousemove", move);

  return () => {
    window.removeEventListener("mousemove", move);
  };
}