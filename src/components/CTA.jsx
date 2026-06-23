import { useReveal } from '../hooks/useReveal';
import styles from './CTA.module.css';

export function CTABanner() {
  const ref = useReveal();

  return (
    <section className={styles.section} id="get-started">
      {/* Dot-grid overlay */}
      <div className={styles.dotGrid} aria-hidden />

      {/* Decorative gold lines */}
      <div className={styles.decoLeft}  aria-hidden />
      <div className={styles.decoRight} aria-hidden />

      <div className={`container ${styles.inner}`} ref={ref}>
        <div className={`${styles.content} reveal`}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            Begin Today
            <span className={styles.eyebrowLine} />
          </p>

          <h2 className={styles.title}>
            Your Financial Future
            <br />
            <em>Starts Here.</em>
          </h2>

          <p className={styles.subtitle}>
            Take the first step towards institutional-grade wealth management
            and unshakeable financial security for you and your family.
          </p>

          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <input
              type="tel"
              placeholder="Your mobile number"
              className={styles.input}
              aria-label="Mobile number"
              pattern="[6-9]{1}[0-9]{9}"
            />
            <button type="submit" className={`${styles.submitBtn} shimmer-btn`}>
              Request a Call
            </button>
          </form>

          <p className={styles.disclaimer}>
            Regulated by SEBI &amp; IRDAI · No spam, ever.
          </p>
        </div>
      </div>
    </section>
  );
}
