"use client";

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
    "/images/service2.png",
    "/images/02.jpg",
    "/images/09.jpg",
    "/images/10.jpg",
    "/images/bride to be/02.jpg",
    "/images/03.jpg",
  ];

  const handleBookNow = () => {
    const form = document.getElementById('booking-form');
    if (form) {
      form.requestSubmit();
    }
  };

  const handleGetQuotation = () => {
    const lines = [
      'Hello Mahek Events! I would like a free quotation:',
      fullName ? `Name: ${fullName}` : null,
      mobile ? `Mobile: ${mobile}` : null,
      city ? `City: ${city}` : null,
      `Event Type: ${eventType}`,
      `Event Date: ${eventDate || 'Not selected'}`,
      `Guests: ${guests || 'Not specified'}`,
      `Venue Type: ${venueType}`,
      `Services: ${selectedServices.length ? selectedServices.join(', ') : 'None'}`,
      `Estimated Budget: ₹${Number(budget).toLocaleString('en-IN')}`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(`https://wa.me/919316049623?text=${encodeURIComponent(lines)}`, '_blank', 'noopener,noreferrer');
  };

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

        <button type="button" onClick={handleBookNow} className={styles.bookNowBtn}>
          <CreditCard size={18} /> Book Now
        </button>
        <button type="button" onClick={handleGetQuotation} className={styles.quoteBtn}>
          <List size={18} /> Get Free Quotation
        </button>
      </div>

      {/* Badges */}
      <div className={styles.badgesWrap}>
        <button
          type="button"
          className={styles.badge}
          style={{ cursor: 'pointer', width: '100%' }}
          onClick={() => window.location.assign('/about')}
        >
          <span className={styles.badgeIcon}>🤝</span>
          <span className={styles.badgeText}>100+ Happy Clients</span>
        </button>
        <button
          type="button"
          className={styles.badge}
          style={{ cursor: 'pointer', width: '100%' }}
          onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
        >
          <span className={styles.badgeIcon}>✨</span>
          <span className={styles.badgeText}>Customized Decoration</span>
        </button>
        <button
          type="button"
          className={styles.badge}
          style={{ cursor: 'pointer', width: '100%' }}
          onClick={() => window.location.assign('/balloon-decoration')}
        >
          <span className={styles.badgeIcon}>💰</span>
          <span className={styles.badgeText}>Affordable Packages</span>
        </button>
        <button
          type="button"
          className={styles.badge}
          style={{ cursor: 'pointer', width: '100%' }}
          onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        >
          <span className={styles.badgeIcon}>⏱️</span>
          <span className={styles.badgeText}>On-Time Setup</span>
        </button>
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
