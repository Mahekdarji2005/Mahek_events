import styles from './Hero.module.css';

const BUTTERFLIES = [
  { id: 1, className: 'butterfly1', color1: '#14b8a6', color2: '#99f6e4' },
  { id: 2, className: 'butterfly2', color1: '#f97316', color2: '#fed7aa' },
  { id: 3, className: 'butterfly3', color1: '#ec4899', color2: '#fbcfe8' },
  { id: 4, className: 'butterfly4', color1: '#f59e0b', color2: '#fde68a' },
  { id: 5, className: 'butterfly5', color1: '#0f766e', color2: '#5eead4' },
  { id: 6, className: 'butterfly6', color1: '#fb923c', color2: '#ffedd5' },
];

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <div className={styles.butterfliesLayer} aria-hidden="true">
            {BUTTERFLIES.map((b) => (
              <div key={b.id} className={`${styles.butterfly} ${styles[b.className]}`}>
                <svg viewBox="0 0 64 56" className={styles.butterflySvg}>
                  <g className={styles.wingLeft}>
                    <path
                      d="M31 28 C20 6 4 8 6 24 C7 32 18 33 31 30 Z"
                      fill={b.color1}
                      fillOpacity="0.88"
                    />
                    <path
                      d="M31 30 C19 32 10 42 16 49 C22 54 29 44 31 33 Z"
                      fill={b.color2}
                      fillOpacity="0.92"
                    />
                  </g>
                  <g className={styles.wingRight}>
                    <path
                      d="M33 28 C44 6 60 8 58 24 C57 32 46 33 33 30 Z"
                      fill={b.color1}
                      fillOpacity="0.88"
                    />
                    <path
                      d="M33 30 C45 32 54 42 48 49 C42 54 35 44 33 33 Z"
                      fill={b.color2}
                      fillOpacity="0.92"
                    />
                  </g>
                  <ellipse cx="32" cy="31" rx="2.2" ry="10" fill="#1e293b" />
                  <path d="M31 21 Q27 14 24 13" fill="none" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M33 21 Q37 14 40 13" fill="none" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
            ))}
          </div>

          <div className={styles.badge}>
            <span className={styles.badgeLine}></span>
            MAKING EVERY MOMENT SPECIAL
          </div>

          <h1 className={styles.title}>
            Unforgettable <br />
            <span className={styles.ampersand}>&</span> Beautiful <br />
            <span className={styles.highlight}>Celebrations by Mahek Events</span>
          </h1>

          <p className={styles.description}>
            Create magical memories with elegant decorations for every celebration. From intimate birthdays to grand weddings, Mahek Events transforms your vision into a beautiful reality.
          </p>
        </div>
      </div>
    </section>
  );
}
