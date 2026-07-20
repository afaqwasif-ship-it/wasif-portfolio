import { useRef, useState } from "react";
import styles from "./Contact.module.css";

import {
  Mail,
  Phone,
  Globe,
  Clock3,
  Briefcase,
} from "lucide-react";

const Contact = () => {
  const formRef = useRef(null);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    // EmailJS integration later

    setTimeout(() => {
      setLoading(false);
      formRef.current.reset();
      alert("Message sent successfully!");
    }, 1200);
  };

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.container}>
        <div className={styles.grid}>

          {/* LEFT */}

          <div className={styles.left}>

            <div className={styles.badge}>
              LET'S WORK TOGETHER
            </div>

            <h2 className={styles.title}>
              <span>LET'S CREATE</span>
              <span>SOMETHING</span>
              <span className={styles.highlight}>
                EXTRAORDINARY
              </span>
            </h2>

            <p className={styles.description}>
              Whether you need cinematic editing,
              commercials, documentaries,
              social media campaigns or motion graphics,
              I'm ready to help turn your vision into
              something unforgettable.
            </p>

            <div className={styles.infoGrid}>

              {/* EMAIL */}

              <div className={styles.card}>
                <div className={styles.iconBox}>
                  <Mail size={24} />
                </div>

                <div className={styles.label}>
                  EMAIL
                </div>

                <a
                  href="mailto:afaqwasif@gmail.com"
                  className={styles.value}
                >
                  afaqwasif@gmail.com
                </a>
              </div>

              {/* WHATSAPP */}

              <a
                href="https://wa.me/923361851355"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.card} ${styles.cardLink}`}
              >
                <div className={styles.iconBox}>
                  <Phone size={24} />
                </div>

                <div className={styles.label}>
                  WHATSAPP
                </div>

                <div className={styles.value}>
                  +92 336 1851355
                </div>
              </a>

              {/* AVAILABLE */}

              <div className={styles.card}>
                <div className={styles.iconBox}>
                  <Globe size={24} />
                </div>

                <div className={styles.label}>
                  AVAILABLE
                </div>

                <div className={styles.value}>
                  Worldwide
                </div>
              </div>

              {/* RESPONSE */}

              <div className={styles.card}>
                <div className={styles.iconBox}>
                  <Clock3 size={24} />
                </div>

                <div className={styles.label}>
                  RESPONSE
                </div>

                <div className={styles.value}>
                  Within 2 Hours
                </div>
              </div>

            </div>

            <div className={styles.quote}>
              <p>
                Great stories deserve
                <strong> great editing.</strong>
                <br />
                Let's create something people
                will remember.
              </p>
            </div>

          </div>

          {/* RIGHT */}

          <div className={styles.formWrapper}>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className={styles.form}
            >

              <h3 className={styles.formTitle}>
                Start Your Project
              </h3>

              <p className={styles.formSubtitle}>
                Tell me about your project and I'll get back to you
                as soon as possible.
              </p>

              <div className={styles.field}>
                <label>Your Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className={styles.field}>
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                />
              </div>              <div className={styles.field}>
                <label>Your Message</label>

                <textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={loading}
              >
                {loading ? "SENDING..." : "LET'S TALK"}
              </button>

              <div className={styles.socials}>

                <a
                  href="https://www.youtube.com/@wasifafaq1799/videos"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                >
                  <Briefcase size={20} />
                </a>

                <a
                  href="https://www.behance.net/afaqwasif305f"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Behance"
                >
                  <Briefcase size={20} />
                </a>

                <a
                  href="https://www.linkedin.com/in/m-wasif-afaq-%E2%98%85-video-editor-animator-expert-1a8a65104/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Briefcase size={20} />
                </a>

              </div>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;