import { useGSAP } from "@gsap/react";
import { cursorFollow } from "../../animations/cursor/follow";
import styles from "./Cursor.module.css";

export default function Cursor() {
  useGSAP(() => {
    const cleanup = cursorFollow();

    return () => {
      if (cleanup) cleanup();
    };
  });

  return <div className={`${styles.cursor} custom-cursor`} />;
}