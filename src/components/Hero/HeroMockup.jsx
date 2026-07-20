import FloatingBadge from "./FloatingBadge";
import styles from "./Hero.module.css";

export default function HeroMockup() {
  return (
    <div className={`${styles.mockupWrapper} hero-monitor`}>

      {/* Red Glow */}
      <div className={styles.glow}></div>

      {/* Floating Screen */}
      <div className={`${styles.screen} ${styles.floating}`}>

        <video
          className={styles.video}
          src="/videos/showreel.mp4"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero/premiere.jpg"
        />

      </div>

    </div>
  );
}