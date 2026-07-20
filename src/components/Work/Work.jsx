import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";

import { workReveal } from "../../animations/work/reveal";
import { workHover } from "../../animations/work/hover";

import styles from "./Work.module.css";

export default function Work() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVideoVisible, setIsVideoVisible] = useState(false);

  useGSAP(() => {
    const cleanupReveal = workReveal(sectionRef.current);
    const cleanupHover = workHover(sectionRef.current);

    return () => {
      cleanupReveal?.();
      cleanupHover?.();
    };
  }, { scope: sectionRef });

  useEffect(() => {
    const videoContainer = sectionRef.current?.querySelector(".work-video");
    if (!videoContainer) return undefined;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window)) {
      const frame = window.requestAnimationFrame(() => {
        setShouldLoadVideo(!prefersReducedMotion);
        setIsVideoVisible(!prefersReducedMotion);
      });

      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !prefersReducedMotion) setShouldLoadVideo(true);
        setIsVideoVisible(
          !prefersReducedMotion && entry.isIntersecting && entry.intersectionRatio >= 0.2
        );
      },
      { threshold: [0, 0.2] }
    );

    observer.observe(videoContainer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!video || !shouldLoadVideo || !isVideoVisible || prefersReducedMotion) {
      video?.pause();
      return undefined;
    }

    video.play().catch(() => {});
    return () => video.pause();
  }, [isVideoVisible, shouldLoadVideo]);

  return (
    <section ref={sectionRef} id="work" className={styles.work} aria-labelledby="work-title">
      <div className={styles.container}>
        <div className={`${styles.topBar} work-topbar`}>
          <p className={styles.label}>Selected Work</p>
          <span className={styles.counter}>01 / 04</span>
        </div>

        <div className={`${styles.projectVideo} work-video`} aria-hidden="true">
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            poster="/projects/special-olympics/thumbnail.jpg"
            src={shouldLoadVideo ? "/videos/projects/special-olympics/preview.mp4" : undefined}
          />
        </div>

        <div className={styles.projectInfo}>
          <div className={`${styles.left} work-left`}>
            <h2 id="work-title">Special Olympics World Games Abu Dhabi 2019</h2>

            <p className={styles.meta}>
              Motion Graphics • Broadcast • Event Production
            </p>
          </div>

          <div className={`${styles.right} work-right`}>
            <p className={styles.description}>
              Delivered broadcast motion graphics and large-scale event visuals
              for one of the world's biggest sporting events, creating an
              engaging visual experience for athletes and audiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
