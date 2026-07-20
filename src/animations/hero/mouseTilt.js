import { gsap } from "gsap";

export function heroMouseTilt() {
  const monitor = document.querySelector(".hero-monitor");

  if (!monitor) return;

  const maxRotate = 8;

  const handleMove = (e) => {
    const rect = monitor.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * maxRotate * 2;
    const rotateX = -((y / rect.height) - 0.5) * maxRotate * 2;

    gsap.to(monitor, {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      transformOrigin: "center center",
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const reset = () => {
    gsap.to(monitor, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  monitor.addEventListener("mousemove", handleMove);
  monitor.addEventListener("mouseleave", reset);

  return () => {
    monitor.removeEventListener("mousemove", handleMove);
    monitor.removeEventListener("mouseleave", reset);
  };
}