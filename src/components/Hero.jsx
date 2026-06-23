import { WebGLCanvas } from './WebGLCanvas';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} id="home">
      {/* WebGL interactive background */}
      <WebGLCanvas />

      {/* Decorative grid overlay */}
      <div className={styles.gridOverlay} aria-hidden />

      {/* Content */}
      <div className={`container ${styles.content}`}>
        <div className={styles.tag}>
          <span className={styles.tagDot} />
          EST. 1998 · SEBI &amp; IRDAI REGULATED
        </div>

        <h1 className={styles.headline}>
          <span className={styles.headlineLine1}>Protect What</span>
          <span className={styles.headlineLine2}>Matters Most.</span>
          <span className={styles.headlineLine3}>Build the Future</span>
          <span className={styles.headlineLine4}>You Deserve.</span>
        </h1>

        <p className={styles.subtext}>
          Personalized insurance and financial planning solutions designed
          to protect your family, grow your wealth, and achieve lasting
          financial confidence — generation after generation.
        </p>

        <div className={styles.ctas}>
          <a href="#contact" className={`${styles.ctaPrimary} shimmer-btn`}>
            Book a Free Consultation
            <ArrowRight />
          </a>
          <a href="#services" className={styles.ctaGhost}>
            Explore Services
            <ArrowRight />
          </a>
        </div>

        {/* Trust indicators */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>₹2,400 Cr+</span>
            <span className={styles.statLabel}>Assets Managed</span>
          </div>
          <div className={styles.statDivider} aria-hidden />
          <div className={styles.stat}>
            <span className={styles.statNum}>18,000+</span>
            <span className={styles.statLabel}>Families Served</span>
          </div>
          <div className={styles.statDivider} aria-hidden />
          <div className={styles.stat}>
            <span className={styles.statNum}>25 Years</span>
            <span className={styles.statLabel}>Of Institutional Trust</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollCue} aria-hidden>
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}

function ArrowRight() {
  return (
    <svg
      width="16" height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
