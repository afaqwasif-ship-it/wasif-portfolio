import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import styles from "./Hero.module.css";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export default function ShowreelModal({ isOpen, onClose, youtubeId }) {
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isMuted, setIsMuted] = useState(true);
  const backdropRef = useRef(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const videoRef = useRef(null);
  const lastFocusedElement = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const frame = window.requestAnimationFrame(() => setIsRendered(true));
    return () => window.cancelAnimationFrame(frame);
  }, [isOpen]);

  useEffect(() => {
    if (!isRendered) return undefined;

    const scrollPosition = window.scrollY;
    const previousBodyStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    };

    Object.assign(document.body.style, {
      overflow: "hidden",
      position: "fixed",
      top: `-${scrollPosition}px`,
      width: "100%",
    });

    return () => {
      Object.assign(document.body.style, previousBodyStyles);
      window.scrollTo(0, scrollPosition);
    };
  }, [isRendered]);

  useEffect(() => {
    if (!isRendered) return undefined;

    const backdrop = backdropRef.current;
    const dialog = dialogRef.current;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    animationRef.current?.kill();

    if (isOpen) {
      lastFocusedElement.current = document.activeElement;

      gsap.set(backdrop, { autoAlpha: 0 });
      gsap.set(dialog, { autoAlpha: 0, y: 32, scale: 0.96 });

      const timeline = gsap.timeline()
        .to(backdrop, { autoAlpha: 1, duration: prefersReducedMotion ? 0 : 0.25, ease: "power2.out" })
        .to(
          dialog,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: prefersReducedMotion ? 0 : 0.45,
            ease: "power3.out",
          },
          prefersReducedMotion ? 0 : "-=0.12"
        );
      animationRef.current = timeline;

      const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);
      videoRef.current?.play().catch(() => {});

      return () => {
        window.clearTimeout(focusTimer);
        timeline.kill();
      };
    }

    const timeline = gsap.timeline({
      onComplete: () => {
        videoRef.current?.pause();
        setIsMuted(true);
        setIsRendered(false);
        lastFocusedElement.current?.focus?.();
      },
    })
      .to(dialog, {
        autoAlpha: 0,
        y: 20,
        scale: 0.97,
        duration: prefersReducedMotion ? 0 : 0.22,
        ease: "power2.in",
      })
      .to(
        backdrop,
        { autoAlpha: 0, duration: prefersReducedMotion ? 0 : 0.2, ease: "power2.in" },
        prefersReducedMotion ? 0 : "-=0.08"
      );
    animationRef.current = timeline;

    return () => timeline.kill();
  }, [isOpen, isRendered]);

  useEffect(() => {
    if (!isRendered) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.code === "Space") {
        if (youtubeId) return;

        const isInteractiveElement = event.target instanceof HTMLElement
          && event.target.closest("button, a, input, select, textarea, [contenteditable='true']");
        if (isInteractiveElement) return;

        event.preventDefault();
        const video = videoRef.current;
        if (!video) return;
        video.paused ? video.play().catch(() => {}) : video.pause();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = dialogRef.current?.querySelectorAll(FOCUSABLE_SELECTOR);
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!dialogRef.current.contains(document.activeElement)) {
        event.preventDefault();
        firstElement.focus();
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isRendered, onClose, youtubeId]);

  const toggleMute = () => {
    setIsMuted((previousValue) => !previousValue);
  };

  if (!isRendered) return null;

  return (
    <div
      ref={backdropRef}
      className={styles.showreelBackdrop}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        className={styles.showreelDialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="showreel-title"
        aria-describedby="showreel-description"
      >
        <h2 id="showreel-title" className="sr-only">
          {youtubeId ? "YouTube video" : "Wasif Afaq showreel"}
        </h2>
        <p id="showreel-description" className="sr-only">
          {youtubeId
            ? "Embedded YouTube video. Press Escape to close."
            : "Video showreel. Press Space to play or pause and Escape to close."}
        </p>

        <button
          ref={closeButtonRef}
          type="button"
          className={styles.showreelClose}
          onClick={onClose}
          aria-label="Close showreel"
        >
          <span aria-hidden="true">×</span>
        </button>

        {youtubeId ? (
          <iframe
            className={styles.showreelVideo}
            src={isOpen ? `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1` : undefined}
            title="Embedded YouTube video"
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            frameBorder="0"
          />
        ) : (
          <video
            ref={videoRef}
            className={styles.showreelVideo}
            src="/videos/showreel.mp4"
            poster="/images/hero/premiere.jpg"
            autoPlay
            muted={isMuted}
            playsInline
            onClick={(event) => {
              const video = event.currentTarget;
              video.paused ? video.play().catch(() => {}) : video.pause();
            }}
          />
        )}

        {!youtubeId && (
          <button
            type="button"
            className={styles.showreelMute}
            onClick={toggleMute}
            aria-pressed={!isMuted}
            aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
          >
            {isMuted ? "Unmute" : "Mute"}
          </button>
        )}
      </section>
    </div>
  );
}
