import { Phone, MessageCircle, Mail } from 'lucide-react';
import styles from './ContactHeader.module.css';

export default function ContactHeader() {
  const contactCards = [
    {
      id: 1,
      icon: <MessageCircle size={24} className={styles.iconWhatsapp} />,
      title: "WhatsApp",
      subtitle: "Chat instantly",
    },
    {
      id: 2,
      icon: <Phone size={24} className={styles.iconCall} />,
      title: "Call Us",
      subtitle: "+91 9316049623",
    },
    {
      id: 3,
      icon: <Mail size={24} className={styles.iconEmail} />,
      title: "Email",
      subtitle: "Write to us",
    },
  ];

  return (
    <section className={styles.headerSection}>
      <div className={styles.topBanner}>
        <div className={styles.badges}>
          <span className={styles.badge}>Replies in ~2 hrs</span>
          <span className={styles.badge}>Mon - Sun : 10 - 7</span>
          <span className={styles.badge}>10 Lacs+ helped</span>
        </div>

        <h1 className={styles.title}>Get in Touch <span className={styles.balloonEmoji}>🎈</span></h1>
        <p className={styles.subtitle}>
          Questions about a booking, a custom theme, or delivery? Talk
          to a real person on the team — we usually reply within a couple
          of hours.
        </p>
      </div>

      <div className={`container ${styles.cardsContainer}`}>
        {contactCards.map((card) => (
          <div key={card.id} className={styles.card}>
            <div className={styles.iconWrapper}>
              {card.icon}
            </div>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardSubtitle}>{card.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
