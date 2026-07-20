import { useState } from "react";
import { useGSAP } from "@gsap/react";

import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";
import ShowreelModal from "./ShowreelModal";

import { heroIntro } from "../../animations/hero/intro";
import { heroMouseTilt } from "../../animations/hero/mouseTilt";
import { heroParallax } from "../../animations/hero/parallax";

import styles from "./Hero.module.css";

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  useGSAP(() => {
    heroIntro();

    const cleanupTilt = heroMouseTilt();

    heroParallax();

    return () => {
      if (cleanupTilt) cleanupTilt();
    };
  });

  return (
    <>
      <section
        id="home"
        className={`bg-[#09090b] min-h-screen text-white overflow-hidden ${styles.hero}`}
      >
        <div className="max-w-[1450px] mx-auto px-8 lg:px-14">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-16 items-center min-h-screen">
            <HeroContent onOpen={() => setIsOpen(true)} />
            <HeroVisual />
          </div>
        </div>
      </section>

      <ShowreelModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}