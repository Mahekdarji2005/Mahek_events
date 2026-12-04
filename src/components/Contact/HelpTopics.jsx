import { CalendarClock, Palette, Briefcase, RefreshCcw, MapPin, Heart } from 'lucide-react';
import styles from './HelpTopics.module.css';

export default function HelpTopics() {
  const topics = [
    {
      id: 1,
      icon: <CalendarClock size={20} className={styles.iconBooking} />,
      title: "Bookings & Pricing",
      subtitle: "Packages, availability & quotes",
    },
    {
      id: 2,
      icon: <Palette size={20} className={styles.iconThemes} />,
      title: "Custom Themes",
      subtitle: "Tell us your dream setup",
    },
    {
      id: 3,
      icon: <Briefcase size={20} className={styles.iconCorporate} />,
      title: "Corporate & Bulk",
      subtitle: "Offices, events & large orders",
    },
    {
      id: 4,
      icon: <RefreshCcw size={20} className={styles.iconReschedule} />,
      title: "Reschedule / Cancel",
      subtitle: "Change a booking date or slot",
    },
    {
      id: 5,
      icon: <MapPin size={20} className={styles.iconTrack} />,
      title: "Track My Order",
      subtitle: "Live status of your booking",
    },
    {
      id: 6,
      icon: <Heart size={20} className={styles.iconFeedback} />,
      title: "Share Feedback",
      subtitle: "We read every message",
    },
  ];

  return (
    <section className={`container ${styles.topicsSection}`}>
      <div className={styles.header}>
        <h2 className={styles.title}>How can we help?</h2>
        <p className={styles.subtitle}>Pick a topic and we&apos;ll point you the right way.</p>
      </div>

      <div className={styles.grid}>
        {topics.map((topic) => (
          <button key={topic.id} className={styles.topicBtn}>
            <div className={styles.topicIconWrapper}>
              {topic.icon}
            </div>
            <div className={styles.topicText}>
              <h4 className={styles.topicTitle}>{topic.title}</h4>
              <p className={styles.topicSubtitle}>{topic.subtitle}</p>
            </div>
            <div className={styles.arrow}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
