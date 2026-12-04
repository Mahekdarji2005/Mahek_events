import styles from './EventOrbit.module.css';

const FLYING_BALLOONS = [
  { id: 1, left: '5%', size: 42, duration: 15, delay: -3, sway: 18, colorVar: '--balloon-1' },
  { id: 2, left: '14%', size: 52, duration: 18, delay: -11, sway: -22, colorVar: '--balloon-2' },
  { id: 3, left: '24%', size: 36, duration: 13, delay: -6, sway: 14, colorVar: '--balloon-3' },
  { id: 4, left: '36%', size: 46, duration: 17, delay: -14, sway: -16, colorVar: '--balloon-1' },
  { id: 5, left: '50%', size: 38, duration: 14, delay: -2, sway: 20, colorVar: '--balloon-2' },
  { id: 6, left: '64%', size: 50, duration: 19, delay: -9, sway: -18, colorVar: '--balloon-3' },
  { id: 7, left: '76%', size: 40, duration: 14.5, delay: -12, sway: 16, colorVar: '--balloon-1' },
  { id: 8, left: '86%', size: 54, duration: 17.5, delay: -5, sway: -20, colorVar: '--balloon-2' },
  { id: 9, left: '94%', size: 44, duration: 13.5, delay: -8, sway: 15, colorVar: '--balloon-3' },
];

const FALLING_FLOWERS = [
  { id: 1, left: '4%', size: 28, duration: 9, delay: -2, sway: 32, spin: 260, variant: 'blossom' },
  { id: 2, left: '11%', size: 20, duration: 11, delay: -7, sway: -28, spin: -320, variant: 'petal' },
  { id: 3, left: '18%', size: 32, duration: 10, delay: -4, sway: 24, spin: 220, variant: 'blossom' },
  { id: 4, left: '26%', size: 22, duration: 12, delay: -9, sway: -34, spin: 300, variant: 'petal' },
  { id: 5, left: '33%', size: 26, duration: 8.5, delay: -1, sway: 28, spin: -240, variant: 'blossom' },
  { id: 6, left: '41%', size: 18, duration: 10.5, delay: -6, sway: -20, spin: 360, variant: 'petal' },
  { id: 7, left: '49%', size: 30, duration: 9.5, delay: -3, sway: 26, spin: -200, variant: 'blossom' },
  { id: 8, left: '57%', size: 22, duration: 11.5, delay: -8, sway: -30, spin: 280, variant: 'petal' },
  { id: 9, left: '64%', size: 28, duration: 9.2, delay: -5, sway: 34, spin: -260, variant: 'blossom' },
  { id: 10, left: '72%', size: 20, duration: 12.2, delay: -10, sway: -24, spin: 320, variant: 'petal' },
  { id: 11, left: '79%', size: 32, duration: 10.4, delay: -2.5, sway: 22, spin: 240, variant: 'blossom' },
  { id: 12, left: '86%', size: 22, duration: 8.8, delay: -6.5, sway: -28, spin: -300, variant: 'petal' },
  { id: 13, left: '92%', size: 28, duration: 11, delay: -4.5, sway: 26, spin: 210, variant: 'blossom' },
  { id: 14, left: '96%', size: 19, duration: 9.8, delay: -8.5, sway: -22, spin: -280, variant: 'petal' },
];

const POPPER_CONFETTI = [
  { id: 1, left: '8%', top: '26%', dx: 90, dy: -110, rot: 340, delay: 0, dur: 3.4, color: '#f59e0b', shape: 'rect' },
  { id: 2, left: '10%', top: '28%', dx: 150, dy: -70, rot: -280, delay: -0.4, dur: 3.8, color: '#ec4899', shape: 'ribbon' },
  { id: 3, left: '9%', top: '25%', dx: 60, dy: -150, rot: 420, delay: -1.1, dur: 3.2, color: '#14b8a6', shape: 'star' },
  { id: 4, left: '12%', top: '30%', dx: 185, dy: -40, rot: 260, delay: -1.8, dur: 3.6, color: '#8b5cf6', shape: 'rect' },
  { id: 5, left: '11%', top: '27%', dx: 120, dy: -135, rot: -360, delay: -2.5, dur: 3.5, color: '#f97316', shape: 'circle' },
  { id: 6, left: '13%', top: '29%', dx: 210, dy: -90, rot: 300, delay: -0.9, dur: 4.0, color: '#eab308', shape: 'ribbon' },
  { id: 7, left: '92%', top: '26%', dx: -95, dy: -115, rot: -340, delay: -0.2, dur: 3.5, color: '#f43f5e', shape: 'rect' },
  { id: 8, left: '90%', top: '28%', dx: -155, dy: -75, rot: 290, delay: -0.8, dur: 3.9, color: '#a855f7', shape: 'ribbon' },
  { id: 9, left: '91%', top: '25%', dx: -65, dy: -150, rot: -410, delay: -1.5, dur: 3.3, color: '#f59e0b', shape: 'star' },
  { id: 10, left: '88%', top: '30%', dx: -190, dy: -45, rot: -250, delay: -2.2, dur: 3.7, color: '#10b981', shape: 'rect' },
  { id: 11, left: '89%', top: '27%', dx: -125, dy: -135, rot: 360, delay: -2.9, dur: 3.4, color: '#ec4899', shape: 'circle' },
  { id: 12, left: '87%', top: '29%', dx: -215, dy: -90, rot: -310, delay: -1.2, dur: 4.1, color: '#3b82f6', shape: 'ribbon' },
  { id: 13, left: '28%', top: '12%', dx: 24, dy: 140, rot: 320, delay: -0.6, dur: 4.2, color: '#f59e0b', shape: 'star' },
  { id: 14, left: '42%', top: '8%', dx: -28, dy: 155, rot: -290, delay: -1.9, dur: 4.4, color: '#ec4899', shape: 'rect' },
  { id: 15, left: '58%', top: '9%', dx: 30, dy: 150, rot: 350, delay: -1.3, dur: 4.1, color: '#9333ea', shape: 'circle' },
  { id: 16, left: '72%', top: '12%', dx: -24, dy: 140, rot: -330, delay: -2.7, dur: 4.3, color: '#14b8a6', shape: 'star' },
];

const TEDDY_BEARS = [
  { id: 1, left: '8%', top: '16%', size: 84, dur: 5.5, delay: 0, balloonColor: '#f472b6', bowColor: '#db2777' },
  { id: 2, left: '20%', top: '48%', size: 72, dur: 6.4, delay: -1.8, balloonColor: '#93c5fd', bowColor: '#ec4899' },
  { id: 3, left: '78%', top: '46%', size: 74, dur: 6.0, delay: -2.6, balloonColor: '#fbcfe8', bowColor: '#db2777' },
  { id: 4, left: '89%', top: '15%', size: 86, dur: 5.8, delay: -1.1, balloonColor: '#c4b5fd', bowColor: '#f43f5e' },
  { id: 5, left: '50%', top: '6%', size: 64, dur: 5.2, delay: -3.2, balloonColor: '#f9a8d4', bowColor: '#db2777' },
];

const CRACKER_BURSTS = [
  { id: 1, left: '12%', top: '18%', size: 120, dur: 2.8, delay: 0, color1: '#a855f7', color2: '#f472b6' },
  { id: 2, left: '26%', top: '34%', size: 96, dur: 3.2, delay: -1.1, color1: '#f59e0b', color2: '#fb7185' },
  { id: 3, left: '48%', top: '12%', size: 112, dur: 2.6, delay: -0.6, color1: '#ec4899', color2: '#fde047' },
  { id: 4, left: '74%', top: '32%', size: 100, dur: 3.1, delay: -1.8, color1: '#c084fc', color2: '#fbbf24' },
  { id: 5, left: '88%', top: '16%', size: 124, dur: 2.9, delay: -0.4, color1: '#f472b6', color2: '#a855f7' },
  { id: 6, left: '18%', top: '56%', size: 88, dur: 3.4, delay: -2.2, color1: '#fb923c', color2: '#fde047' },
  { id: 7, left: '82%', top: '55%', size: 90, dur: 3.0, delay: -1.5, color1: '#f43f5e', color2: '#fcd34d' },
];

function FlyingBalloons({ balloons }) {
  return (
    <>
      {FLYING_BALLOONS.map((b) => (
        <div
          key={b.id}
          className={styles.flyingBalloon}
          style={{
            left: b.left,
            width: `${b.size}px`,
            '--fly-duration': `${b.duration}s`,
            '--fly-delay': `${b.delay}s`,
            '--fly-sway': `${b.sway}px`,
            '--balloon-fill': balloons[b.id % balloons.length],
          }}
        >
          <svg viewBox="0 0 80 140" className={styles.balloonSvg}>
            <defs>
              <radialGradient id={`balloonShade-${b.id}`} cx="32%" cy="28%" r="65%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
                <stop offset="35%" stopColor="var(--balloon-fill)" stopOpacity="0.95" />
                <stop offset="100%" stopColor="var(--balloon-fill)" stopOpacity="0.82" />
              </radialGradient>
            </defs>
            <path
              d="M40 8 C59 8 72 24 72 44 C72 67 55 83 42 88 L46 94 L34 94 L38 88 C25 83 8 67 8 44 C8 24 21 8 40 8 Z"
              fill={`url(#balloonShade-${b.id})`}
            />
            <ellipse cx="27" cy="30" rx="6" ry="11" transform="rotate(-20 27 30)" fill="#ffffff" fillOpacity="0.38" />
            <path
              d="M40 94 Q34 108 42 120 T38 139"
              fill="none"
              stroke="var(--balloon-fill)"
              strokeOpacity="0.5"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </>
  );
}

function FallingFlowers({ palette }) {
  return (
    <>
      {FALLING_FLOWERS.map((f) => {
        const fill = palette[f.id % palette.length];
        return (
          <div
            key={f.id}
            className={styles.fallingFlower}
            style={{
              left: f.left,
              width: `${f.size}px`,
              '--fall-duration': `${f.duration}s`,
              '--fall-delay': `${f.delay}s`,
              '--fall-sway': `${f.sway}px`,
              '--fall-spin': `${f.spin}deg`,
            }}
          >
            {f.variant === 'blossom' ? (
              <svg viewBox="0 0 48 48" className={styles.effectSvg}>
                <g fill={fill} fillOpacity="0.88">
                  <ellipse cx="24" cy="11" rx="6.5" ry="9.5" />
                  <ellipse cx="24" cy="11" rx="6.5" ry="9.5" transform="rotate(72 24 24)" />
                  <ellipse cx="24" cy="11" rx="6.5" ry="9.5" transform="rotate(144 24 24)" />
                  <ellipse cx="24" cy="11" rx="6.5" ry="9.5" transform="rotate(216 24 24)" />
                  <ellipse cx="24" cy="11" rx="6.5" ry="9.5" transform="rotate(288 24 24)" />
                </g>
                <circle cx="24" cy="24" r="5" fill="#fef08a" />
              </svg>
            ) : (
              <svg viewBox="0 0 32 32" className={styles.effectSvg}>
                <path
                  d="M16 3 C24 8 27 19 16 29 C5 19 8 8 16 3 Z"
                  fill={fill}
                  fillOpacity="0.85"
                />
              </svg>
            )}
          </div>
        );
      })}
    </>
  );
}

function PoppersEffect() {
  return (
    <>
      {/* Left & Right Party Popper Cones */}
      <div className={`${styles.popperCone} ${styles.popperLeft}`}>
        <svg viewBox="0 0 64 64" className={styles.effectSvg}>
          <polygon points="10,54 24,18 46,40" fill="#f59e0b" />
          <polygon points="16,42 29,23 35,29 20,46" fill="#ec4899" />
          <polygon points="24,49 36,30 41,35 28,51" fill="#8b5cf6" />
          <ellipse cx="35" cy="29" rx="14" ry="5" transform="rotate(45 35 29)" fill="#fde047" />
        </svg>
      </div>

      <div className={`${styles.popperCone} ${styles.popperRight}`}>
        <svg viewBox="0 0 64 64" className={styles.effectSvg}>
          <polygon points="54,54 40,18 18,40" fill="#ec4899" />
          <polygon points="48,42 35,23 29,29 44,46" fill="#f59e0b" />
          <polygon points="40,49 28,30 23,35 36,51" fill="#14b8a6" />
          <ellipse cx="29" cy="29" rx="14" ry="5" transform="rotate(-45 29 29)" fill="#fde047" />
        </svg>
      </div>

      {/* Bursting Confetti & Ribbons */}
      {POPPER_CONFETTI.map((c) => (
        <div
          key={c.id}
          className={styles.confettiPiece}
          style={{
            left: c.left,
            top: c.top,
            '--conf-dx': `${c.dx}px`,
            '--conf-dy': `${c.dy}px`,
            '--conf-rot': `${c.rot}deg`,
            '--conf-delay': `${c.delay}s`,
            '--conf-dur': `${c.dur}s`,
          }}
        >
          {c.shape === 'star' ? (
            <svg viewBox="0 0 24 24" width="14" height="14">
              <polygon
                points="12,2 15,9 22,9 16.5,13.5 18.5,21 12,16.5 5.5,21 7.5,13.5 2,9 9,9"
                fill={c.color}
              />
            </svg>
          ) : c.shape === 'ribbon' ? (
            <svg viewBox="0 0 16 28" width="10" height="18">
              <path
                d="M4 2 Q13 8 4 14 T12 26"
                fill="none"
                stroke={c.color}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          ) : c.shape === 'circle' ? (
            <span
              className={styles.confettiDot}
              style={{ backgroundColor: c.color }}
            />
          ) : (
            <span
              className={styles.confettiRect}
              style={{ backgroundColor: c.color }}
            />
          )}
        </div>
      ))}
    </>
  );
}

function TeddyBearsEffect() {
  return (
    <>
      {TEDDY_BEARS.map((t) => (
        <div
          key={t.id}
          className={styles.teddyActor}
          style={{
            left: t.left,
            top: t.top,
            width: `${t.size}px`,
            '--teddy-dur': `${t.dur}s`,
            '--teddy-delay': `${t.delay}s`,
          }}
        >
          <svg viewBox="0 0 110 130" className={styles.effectSvg}>
            {/* Held Pastel Balloon */}
            <path
              d="M84 40 Q86 58 76 74"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <ellipse cx="86" cy="24" rx="13" ry="16" fill={t.balloonColor} fillOpacity="0.9" />
            <ellipse cx="82" cy="19" rx="3" ry="5" transform="rotate(-15 82 19)" fill="#ffffff" fillOpacity="0.45" />

            {/* Ears */}
            <circle cx="32" cy="40" r="11" fill="#c68b59" />
            <circle cx="32" cy="40" r="6" fill="#f3d5b5" />
            <circle cx="64" cy="40" r="11" fill="#c68b59" />
            <circle cx="64" cy="40" r="6" fill="#f3d5b5" />

            {/* Body */}
            <ellipse cx="48" cy="88" rx="22" ry="25" fill="#c68b59" />
            <ellipse cx="48" cy="90" rx="13" ry="16" fill="#f3d5b5" />

            {/* Arms (right arm waves/holds balloon) */}
            <ellipse cx="24" cy="80" rx="8" ry="13" transform="rotate(24 24 80)" fill="#b07546" />
            <ellipse cx="72" cy="74" rx="8" ry="13" transform="rotate(-32 72 74)" fill="#b07546" />

            {/* Legs */}
            <ellipse cx="35" cy="112" rx="9" ry="11" fill="#b07546" />
            <ellipse cx="35" cy="113" rx="5" ry="6" fill="#f3d5b5" />
            <ellipse cx="61" cy="112" rx="9" ry="11" fill="#b07546" />
            <ellipse cx="61" cy="113" rx="5" ry="6" fill="#f3d5b5" />

            {/* Head */}
            <circle cx="48" cy="56" r="20" fill="#d49b6a" />
            <ellipse cx="48" cy="61" rx="9" ry="7" fill="#f7e1c8" />
            {/* Eyes & Nose */}
            <circle cx="40" cy="52" r="2.6" fill="#1e293b" />
            <circle cx="56" cy="52" r="2.6" fill="#1e293b" />
            <circle cx="39.2" cy="51.2" r="0.9" fill="#ffffff" />
            <circle cx="55.2" cy="51.2" r="0.9" fill="#ffffff" />
            <ellipse cx="48" cy="59" rx="3.4" ry="2.4" fill="#451a03" />
            <path d="M44 63 Q48 66 52 63" fill="none" stroke="#451a03" strokeWidth="1.5" strokeLinecap="round" />
            {/* Rosy Cheeks */}
            <circle cx="34" cy="58" r="3" fill="#fda4af" fillOpacity="0.65" />
            <circle cx="62" cy="58" r="3" fill="#fda4af" fillOpacity="0.65" />
            {/* Cute Bow Tie */}
            <polygon points="48,74 40,70 40,78" fill={t.bowColor} />
            <polygon points="48,74 56,70 56,78" fill={t.bowColor} />
            <circle cx="48" cy="74" r="2.4" fill="#ffffff" />
          </svg>
        </div>
      ))}
    </>
  );
}

function CrackersEffect({ accent }) {
  return (
    <>
      {CRACKER_BURSTS.map((cr) => (
        <div
          key={cr.id}
          className={styles.crackerBurst}
          style={{
            left: cr.left,
            top: cr.top,
            width: `${cr.size}px`,
            height: `${cr.size}px`,
            '--burst-dur': `${cr.dur}s`,
            '--burst-delay': `${cr.delay}s`,
          }}
        >
          <svg viewBox="0 0 120 120" className={styles.effectSvg}>
            <g strokeLinecap="round">
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => (
                <g key={deg} transform={`rotate(${deg} 60 60)`}>
                  <line
                    x1="60"
                    y1="22"
                    x2="60"
                    y2="40"
                    stroke={idx % 2 === 0 ? cr.color1 : cr.color2}
                    strokeWidth="2.8"
                  />
                  <circle
                    cx="60"
                    cy="12"
                    r={idx % 2 === 0 ? 3.2 : 2.3}
                    fill={idx % 2 === 0 ? cr.color2 : accent}
                  />
                </g>
              ))}
            </g>
            <circle cx="60" cy="60" r="5" fill="#fde047" />
          </svg>
        </div>
      ))}
    </>
  );
}

export default function EventOrbitEffects({ activeEvent }) {
  const { id, balloons, accent, flowerPalette } = activeEvent;

  return (
    <div className={styles.skyEffectsLayer} aria-hidden="true">
      <FlyingBalloons balloons={balloons} />

      {(id === 'wedding' || id === 'baby-welcome') && (
        <FallingFlowers palette={flowerPalette} />
      )}

      {(id === 'birthday' || id === 'bride-to-be') && <PoppersEffect />}

      {id === 'baby-shower' && <TeddyBearsEffect />}

      {(id === 'bride-to-be' || id === 'baby-welcome') && (
        <CrackersEffect accent={accent} />
      )}
    </div>
  );
}
