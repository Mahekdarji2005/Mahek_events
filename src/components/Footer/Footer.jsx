import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.brandColumn}>
          <Link href="/" className={styles.logoBox}>
            <div className={styles.logoText}>
              <span className={styles.brandName}>Mahek</span>
              <span className={styles.brandSub}>EVENTS</span>
            </div>
            <div className={styles.tagline}>We Decorate. You Celebrate.</div>
          </Link>
          <p className={styles.description}>
            Elevating your special moments with premium, bespoke decorations across Halol, Vadodara, and Ahemdabad. We bring your dream celebrations to life.
          </p>
          <div className={styles.socialLinks}>
            <a href="https://www.instagram.com/mahek_events?igsh=MXR1aWYwNGszdG1hOQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
            </a>
            <a href="https://wa.me/919316049623" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
            </a>
          </div>
        </div>

        <div className={styles.linksColumn}>
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="#">Gallery</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="#">Services</Link></li>
          </ul>
        </div>

        <div className={styles.linksColumn}>
          <h4>Our Services</h4>
          <ul>
            <li><Link href="#">Balloon Decoration</Link></li>
            <li><Link href="#">Anniversary Setup</Link></li>
            <li><Link href="#">Birthday Parties</Link></li>
            <li><Link href="#">Baby Shower</Link></li>
            <li><Link href="#">Welcome Baby</Link></li>
          </ul>
        </div>

        <div className={styles.contactColumn}>
          <h4>Get in Touch</h4>
          <ul className={styles.contactList}>
            <li>
              <Phone size={18} className={styles.contactIcon} />
              <span>+91 9316049623</span>
            </li>
            <li>
              <Mail size={18} className={styles.contactIcon} />
              <span>mahekeventsss@gmail.com</span>
            </li>
            <li>
              <MapPin size={18} className={styles.contactIcon} />
              <span>Vadodara</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className={`container ${styles.bottomContent}`}>
          <p>&copy; {new Date().getFullYear()} Mahek Events. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
