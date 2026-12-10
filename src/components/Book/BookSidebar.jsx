import styles from './BookSidebar.module.css';
import { Image as ImageIcon, CheckCircle2, Phone, Mail, MapPin, MessageCircle, CalendarDays, Users, Map, List, Clock, CreditCard } from 'lucide-react';
import Image from 'next/image';

export default function BookSidebar({ summary = {} }) {
  const {
    fullName = '',
    mobile = '',
    city = '',
    eventType = 'Birthday Decoration',
    eventDate = '',
    guests = '',
    venueType = 'Home',
    selectedServices = ['Balloon Decoration', 'LED Name Board'],
    budget = 12000,
  } = summary;

  const advancePayment = Math.round(budget * 0.3);

  const images = [
    "https://images.unsplash.com/photo-1478146896981-b80fe463b330?q=80&w=400&auto=format&fit=crop", // Birthday balloons
    "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=400&auto=format&fit=crop", // Baby shower decor
    "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?q=80&w=400&auto=format&fit=crop", // Birthday cake/party
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=400&auto=format&fit=crop", // Welcome event
    "/images/02.jpg",
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=400&auto=format&fit=crop"  // Elegant decoration
  ];

  return (
    <div className={styles.sidebar}>
      {/* Gallery Inspiration */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}><ImageIcon size={18} /> Gallery Inspiration</h3>
          <a href="#" className={styles.viewMore}>View More →</a>
        </div>
        <div className={styles.galleryGrid}>
          {images.map((src, i) => (
            <div key={i} className={styles.imgWrapper}>
              <Image src={src} alt="Gallery" fill style={{ objectFit: 'cover' }} />
            </div>
          ))}
        </div>
      </div>

      {/* Booking Summary */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}><List size={18} /> Your Booking Summary</h3>
        <div className={styles.summaryList}>
          {fullName && (
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Customer</span>
              <span className={styles.summaryValue}>{fullName}</span>
            </div>
          )}
          {mobile && (
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}><Phone size={14} /> Mobile</span>
              <span className={styles.summaryValue}>{mobile}</span>
            </div>
          )}
          {city && (
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}><MapPin size={14} /> City</span>
              <span className={styles.summaryValue}>{city}</span>
            </div>
          )}
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}><CalendarDays size={14} /> Event Type</span>
            <span className={styles.summaryValue}>{eventType}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}><Clock size={14} /> Event Date</span>
            <span className={styles.summaryValue}>{eventDate || 'Not selected'}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}><Users size={14} /> Guests</span>
            <span className={styles.summaryValue}>{guests ? `${guests} People` : 'Not specified'}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}><Map size={14} /> Venue Type</span>
            <span className={styles.summaryValue}>{venueType}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}><List size={14} /> Selected Services</span>
            <div className={styles.servicesList}>
              {selectedServices.length > 0 ? (
                selectedServices.map((service) => (
                  <span key={service}><CheckCircle2 size={12} color="#9c27b0" /> {service}</span>
                ))
              ) : (
                <span>None selected</span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.priceBreakdown}>
          <div className={styles.priceItem}>
            <span>Estimated Budget</span>
            <strong>₹{Number(budget).toLocaleString('en-IN')}</strong>
          </div>
          <div className={styles.priceItem}>
            <span>Advance Payment (30%)</span>
            <strong>₹{advancePayment.toLocaleString('en-IN')}</strong>
          </div>
          <div className={styles.priceItem}>
            <span>Remaining Amount</span>
            <span>After Event Setup</span>
          </div>
        </div>

        <button className={styles.bookNowBtn}>
          <CreditCard size={18} /> Book Now
        </button>
        <button className={styles.quoteBtn}>
          <List size={18} /> Get Free Quotation
        </button>
      </div>

      {/* Badges */}
      <div className={styles.badgesWrap}>
        <div className={styles.badge}>
          <span className={styles.badgeIcon}>🤝</span>
          <span className={styles.badgeText}>100+ Happy Clients</span>
        </div>
        <div className={styles.badge}>
          <span className={styles.badgeIcon}>✨</span>
          <span className={styles.badgeText}>Customized Decoration</span>
        </div>
        <div className={styles.badge}>
          <span className={styles.badgeIcon}>💰</span>
          <span className={styles.badgeText}>Affordable Packages</span>
        </div>
        <div className={styles.badge}>
          <span className={styles.badgeIcon}>⏱️</span>
          <span className={styles.badgeText}>On-Time Setup</span>
        </div>
      </div>

      {/* Need Help */}
      <div className={styles.contactCard}>
        <h3 className={styles.contactTitle}>Need Help?</h3>
        <p className={styles.contactDesc}>Our team is ready to help you plan your perfect event!</p>
        <ul className={styles.contactList}>
          <li><Phone size={16} /> +91 9316049623</li>
          <li><Mail size={16} /> mahekeventsss@gmail.com</li>
          <li><MapPin size={16} /> Vadodara, Gujarat, India</li>
        </ul>
        <div className={styles.socials}>
          <a href="#"><MessageCircle size={20} /></a>
        </div>
      </div>
    </div>
  );
}
