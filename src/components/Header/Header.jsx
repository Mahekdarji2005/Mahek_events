"use client";

import Link from 'next/link';
import { CalendarDays, Menu, X, MapPin, ChevronDown, Search, Command, Headphones, User } from 'lucide-react';
import { useState } from 'react';
import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Packages', href: '#packages' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact Us', href: '#contact' },
  ];

  const categories = [
    "Balloon Decoration", "Anniversary Decoration", "Baby Shower", 
    "Baby Welcome", "Kids Special", "Other Decorations", 
    "Wedding", "Candle Light Dinner"
  ];

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.headerContainer}`}>
          <div className={styles.leftSection}>
            <div className={styles.logo}>
              <Link href="/">
                <div className={styles.logoText}>
                  <span className={styles.brandName}>Mahek</span>
                  <span className={styles.brandSub}>EVENTS</span>
                </div>
                <div className={styles.tagline}>We Decorate. You Celebrate.</div>
              </Link>
            </div>

            <div className={styles.locationSelector}>
              <MapPin size={18} className={styles.locationIcon} />
              <div className={styles.locationText}>
                <span className={styles.deliverTo}>DELIVER TO</span>
                <span className={styles.city}>Vadodara <ChevronDown size={14} style={{display: 'inline-block', verticalAlign: 'middle', marginLeft: '2px'}} /></span>
              </div>
            </div>
          </div>

          <div className={styles.searchBar}>
            <Search size={18} className={styles.searchIcon} />
            <input type="text" placeholder="Search decorations..." className={styles.searchInput} />
            <div className={styles.searchShortcut}>
              <Command size={14} /> <span>K</span>
            </div>
          </div>

          <div className={styles.actions}>
            <Link href="/contact" passHref>
              <button className={styles.iconBtn} aria-label="Support">
                <Headphones size={24} />
              </button>
            </Link>
            <Link href="/book" passHref>
              <button className={styles.signInBtn}>
                <div className={styles.userIconBg}>
                  <CalendarDays size={18} />
                </div>
                Book your event
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Secondary Category Nav */}
      <div className={styles.categoryNav}>
        <div className={`container ${styles.categoryContainer}`}>
          <ul className={styles.categoryList}>
            {categories.map((cat, i) => (
              <li key={i} className={styles.categoryItem}>
                {cat}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '4px', opacity: 0.5}}>
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
