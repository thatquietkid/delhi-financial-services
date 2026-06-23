import { useReveal } from '../hooks/useReveal';
import styles from './WhyUs.module.css';

const PILLARS = [
  {
    title: 'Personalized Recommendations',
    desc:  'Strategies crafted exclusively for your risk profile, timeline and legacy intentions.',
  },
  {
    title: 'Long-Term Partnership',
    desc:  'We build generational relationships, not transactional engagements — staying with you every step.',
  },
  {
    title: 'Transparent Guidance',
    desc:  'Absolute clarity on fee structures, risk parameters, and projected outcomes — always in writing.',
  },
  {
    title: 'Comprehensive Planning',
    desc:  'Seamlessly integrating insurance, investments, taxation, and estate planning into a single roadmap.',
  },
];

export function WhyUs() {
  const leftRef  = useReveal();
  const rightRef = useReveal();

  return (
    <section className={styles.section} id="why-us">
      <div className={`container ${styles.inner}`}>
        {/* Left — Image with architectural frame */}
        <div
          ref={leftRef}
          className={`${styles.imageCol} reveal-slide-left`}
        >
          <div className={styles.imageFrame}>
            <div className={styles.frameBorder} aria-hidden />
            <div className={styles.imageWrap}>
              <img
                src="/why_us_meeting.png"
                alt="Premium DFS advisory meeting room"
                className={styles.meetingImg}
              />
              {/* Floating badge */}
              <div className={styles.trustBadge}>
                <span className={styles.badgeNum}>25+</span>
                <span className={styles.badgeLabel}>Years<br />of Trust</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Content */}
        <div
          ref={rightRef}
          className={`${styles.contentCol} reveal-slide-right`}
        >
          <p className={styles.preLabel}>Why Choose DFS</p>
          <h2 className={styles.title}>
            Financial Planning
            <br />
            <em>Built Around You</em>
          </h2>
          <p className={styles.lead}>
            We do not believe in off-the-shelf products. Our approach is fundamentally
            rooted in understanding your unique circumstances, ambitions, and legacy goals.
          </p>

          <ul className={styles.pillars}>
            {PILLARS.map((p, i) => (
              <li key={p.title} className={styles.pillar} style={{ transitionDelay: `${i * 120}ms` }}>
                <span className={styles.pillarCheck} aria-hidden>
                  <CheckIcon />
                </span>
                <div>
                  <strong className={styles.pillarTitle}>{p.title}</strong>
                  <p className={styles.pillarDesc}>{p.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <a href="#contact" className={`${styles.cta} shimmer-btn`}>
            Start Your Journey
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function ArrowRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden style={{ flexShrink: 0 }}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
