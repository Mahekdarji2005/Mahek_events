import Image from 'next/image';
import { ArrowRight, CalendarDays, Star } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgeLine}></span>
            MAKING EVERY MOMENT SPECIAL
          </div>
          
          <h1 className={styles.title}>
            Unforgettable <br />
            <span className={styles.ampersand}>&</span> Beautiful <br />
            <span className={styles.highlight}>Celebrations</span>
          </h1>
          
          <p className={styles.description}>
            Create magical memories with elegant decorations for every celebration. From intimate birthdays to grand weddings, Mahek Events transforms your vision into a beautiful reality.
          </p>
          
          <div className={styles.buttonGroup}>
            <button className={`btn btn-teal ${styles.exploreBtn}`}>
              Explore Services
              <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </button>
            <button className={`btn btn-outline ${styles.consultBtn}`}>
              Book Free Consultation
              <CalendarDays size={18} style={{ marginLeft: '8px' }} />
            </button>
          </div>

          <div className={styles.clientReviews}>
            <div className={styles.avatars}>
              {/* Using placeholders for avatars */}
              <div className={styles.avatar}></div>
              <div className={styles.avatar}></div>
              <div className={styles.avatar}></div>
              <div className={styles.avatar}></div>
            </div>
            <div className={styles.reviewText}>
              <strong>1500+ Happy Clients</strong>
              <div className={styles.stars}>
                <Star size={14} fill="#f59e0b" color="#f59e0b" />
                <Star size={14} fill="#f59e0b" color="#f59e0b" />
                <Star size={14} fill="#f59e0b" color="#f59e0b" />
                <Star size={14} fill="#f59e0b" color="#f59e0b" />
                <Star size={14} fill="#f59e0b" color="#f59e0b" />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.heroImageWrapper}>
          <Image 
            src="/images/hero.png" 
            alt="Beautiful Celebration Decor" 
            width={700} 
            height={600} 
            className={styles.heroImage}
            priority
          />
          
          <div className={styles.floatingCard}>
            <div className={styles.cardIcon}>
              <Star size={20} fill="#f97316" color="#f97316" />
            </div>
            <div className={styles.cardContent}>
              <span className={styles.cardNumber}>1500+</span>
              <span className={styles.cardText}>Happy Clients</span>
              <div className={styles.stars}>
                <Star size={12} fill="#f59e0b" color="#f59e0b" />
                <Star size={12} fill="#f59e0b" color="#f59e0b" />
                <Star size={12} fill="#f59e0b" color="#f59e0b" />
                <Star size={12} fill="#f59e0b" color="#f59e0b" />
                <Star size={12} fill="#f59e0b" color="#f59e0b" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
