import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';

const BUTTERFLIES = [
  { id: 1, top: '12%', left: '8%', size: 56, dur: 7.5, delay: 0, path: 'A', color1: '#14b8a6', color2: '#99f6e4' },
  { id: 2, top: '10%', left: '84%', size: 48, dur: 8.2, delay: -1.5, path: 'B', color1: '#f97316', color2: '#fed7aa' },
  { id: 3, top: '42%', left: '4%', size: 40, dur: 6.8, delay: -3, path: 'B', color1: '#ec4899', color2: '#fbcfe8' },
  { id: 4, top: '46%', left: '90%', size: 52, dur: 7.8, delay: -2.2, path: 'A', color1: '#f59e0b', color2: '#fde68a' },
  { id: 5, top: '76%', left: '14%', size: 38, dur: 6.5, delay: -4, path: 'A', color1: '#0f766e', color2: '#5eead4' },
  { id: 6, top: '74%', left: '82%', size: 46, dur: 7.2, delay: -0.8, path: 'B', color1: '#fb923c', color2: '#ffedd5' },
  { id: 7, top: '22%', left: '22%', size: 34, dur: 6.2, delay: -2.4, path: 'B', color1: '#a855f7', color2: '#e9d5ff' },
  { id: 8, top: '20%', left: '72%', size: 38, dur: 7.0, delay: -3.6, path: 'A', color1: '#38bdf8', color2: '#bae6fd' },
  { id: 9, top: '60%', left: '18%', size: 32, dur: 5.8, delay: -1.1, path: 'A', color1: '#f43f5e', color2: '#fecdd3' },
  { id: 10, top: '62%', left: '76%', size: 36, dur: 6.6, delay: -4.5, path: 'B', color1: '#8b5cf6', color2: '#ddd6fe' },
  { id: 11, top: '8%', left: '48%', size: 36, dur: 7.4, delay: -2.8, path: 'A', color1: '#eab308', color2: '#fef08a' },
  { id: 12, top: '84%', left: '46%', size: 40, dur: 6.9, delay: -1.9, path: 'B', color1: '#10b981', color2: '#a7f3d0' },
  { id: 13, top: '34%', left: '13%', size: 32, dur: 6.0, delay: -5.1, path: 'A', color1: '#db2777', color2: '#f9a8d4' },
  { id: 14, top: '32%', left: '86%', size: 36, dur: 6.4, delay: -0.4, path: 'B', color1: '#0ea5e9', color2: '#e0f2fe' },
];

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroBgLayer} aria-hidden="true">
        <Image
          src="/images/service2.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.heroBgImg}
        />
        <div className={styles.heroBgOverlay} />
      </div>

      <header className={styles.frontTopBar}>
        <Link href="/" className={styles.topLeftLogo}>
          <Image
            src="/images/mahek-logo.png"
            alt="Mahek Events"
            width={150}
            height={150}
            priority
            className={styles.topLeftLogoImg}
          />
        </Link>

        <nav className={styles.topRightNav} aria-label="Primary">
          <a href="#event-orbit" className={styles.frontNavLink}>Explore</a>
          <Link href="/about" className={styles.frontNavLink}>About us</Link>
          <Link href="/book" className={styles.frontNavLink}>Inquery</Link>
          <Link href="/contact" className={styles.frontNavLink}>Reviews</Link>
        </nav>
      </header>

      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <div className={styles.butterfliesLayer} aria-hidden="true">
            {BUTTERFLIES.map((b) => (
              <div
                key={b.id}
                className={`${styles.butterfly} ${b.path === 'A' ? styles.butterflyPathA : styles.butterflyPathB}`}
                style={{
                  top: b.top,
                  left: b.left,
                  width: `${b.size}px`,
                  height: `${Math.round(b.size * 0.88)}px`,
                  animationDuration: `${b.dur}s`,
                  animationDelay: `${b.delay}s`,
                }}
              >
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
            Mahek Events
          </div>

          <h1 className={styles.title}>
            Unforgettable <span className={styles.ampersand}>&amp;</span> Beautiful <br />
            <span className={styles.highlight}>Celebrations</span>
          </h1>

          <p className={styles.description}>
            Create magical memories with elegant decorations for every celebration. From intimate birthdays to grand weddings, Mahek Events transforms your vision into a beautiful reality.
          </p>
        </div>
      </div>
    </section>
  );
}
