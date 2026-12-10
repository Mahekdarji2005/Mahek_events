"use client";

import Link from 'next/link';
import Image from 'next/image';
import { CalendarDays, MapPin, ChevronDown, Search, Command, Headphones, Sparkles, ArrowRight, Star, Clock, ShieldCheck } from 'lucide-react';
import { useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

const categoryDropdowns = {
  "Balloon Decoration": {
    title: "Birthday & Balloon Decorations",
    subtitle: "Same-Day Balloon Setup by Professional Decorators",
    priceStart: "Starts ₹1,499",
    viewAllHref: "/balloon-decoration",
    viewAllLabel: "View Full Balloon Decor Page",
    items: [
      { id: 1, title: "Gold & Cream Neon Birthday Backdrop", price: "₹2,499", imageUrl: "/images/02.jpg", href: "/book" },
      { id: 2, title: "Black & Gold Bow Birthday Setup", price: "₹1,999", imageUrl: "/images/03.jpg", href: "/book" },
      { id: 3, title: "Royal Blue & Gold Birthday Arch", price: "₹2,399", imageUrl: "/images/04.jpg", href: "/book" },
      { id: 4, title: "Pastel & Fairy Light Birthday Table", price: "₹2,799", imageUrl: "/images/15.jpg", href: "/book" },
    ],
  },
  "Anniversary Decoration": {
    title: "Anniversary Decorations",
    subtitle: "Romantic & Elegant Setups for Your Special Milestone",
    priceStart: "Starts ₹1,999",
    viewAllHref: "/book",
    viewAllLabel: "Book Anniversary Setup",
    items: [
      { id: 1, title: "Candlelight & Rose Cake Celebration", price: "₹2,199", imageUrl: "/images/03.jpg", href: "/book" },
      { id: 2, title: "Garden Floral & Chandelier Setup", price: "₹4,999", imageUrl: "/images/service2.png", href: "/book" },
      { id: 3, title: "Golden Champagne Balloon Backdrop", price: "₹2,499", imageUrl: "/images/02.jpg", href: "/book" },
      { id: 4, title: "Lush Greenery & Gold Milestone Arch", price: "₹2,999", imageUrl: "/images/02.webp", href: "/book" },
    ],
  },
  "Baby Shower": {
    title: "Baby Shower Decorations",
    subtitle: "Dreamy Pastel Arches & Adorable Theme Props",
    priceStart: "Starts ₹2,499",
    viewAllHref: "/book",
    viewAllLabel: "Book Baby Shower Decor",
    items: [
      { id: 1, title: "Pastel Pink & Teddy Baby Shower", price: "₹3,499", imageUrl: "/images/09.jpg", href: "/book" },
      { id: 2, title: "Floral Arch & Pedestal Stage", price: "₹3,999", imageUrl: "/images/01.jpg", href: "/book" },
      { id: 3, title: "Lavender & Peach Balloon Backdrop", price: "₹2,699", imageUrl: "/images/13.jpg", href: "/book" },
      { id: 4, title: "Pink Tinsel & Balloon Arch", price: "₹2,499", imageUrl: "/images/14.jpg", href: "/book" },
    ],
  },
  "Baby Welcome": {
    title: "Baby Welcome Decorations",
    subtitle: "Traditional Petal Rangoli & Warm Home Welcome Setups",
    priceStart: "Starts ₹1,999",
    viewAllHref: "/book",
    viewAllLabel: "Book Baby Welcome",
    items: [
      { id: 1, title: "Marigold & Rose Petal Welcome Hallway", price: "₹2,999", imageUrl: "/images/10.jpg", href: "/book" },
      { id: 2, title: "It's a Girl Floral & Door Ribbon", price: "₹2,799", imageUrl: "/images/11.jpg", href: "/book" },
      { id: 3, title: "Living Room Welcome Girl Balloons", price: "₹1,999", imageUrl: "/images/12.jpg", href: "/book" },
      { id: 4, title: "Grand Floral Petals Entryway", price: "₹3,499", imageUrl: "/images/16.jpg", href: "/book" },
    ],
  },
  "Kids Special": {
    title: "Kids Special Decorations",
    subtitle: "Playful Themes & First Birthday Celebrations",
    priceStart: "Starts ₹2,199",
    viewAllHref: "/book",
    viewAllLabel: "Book Kids Party",
    items: [
      { id: 1, title: "1st Birthday Pastel Balloon & Cake", price: "₹3,299", imageUrl: "/images/15.jpg", href: "/book" },
      { id: 2, title: "Pastel Fairy Light Kids Setup", price: "₹2,999", imageUrl: "/images/service1.png", href: "/book" },
      { id: 3, title: "Royal Blue & Gold Kids Arch", price: "₹2,399", imageUrl: "/images/04.jpg", href: "/book" },
      { id: 4, title: "Golden Neon Kids Celebration", price: "₹2,499", imageUrl: "/images/02.jpg", href: "/book" },
    ],
  },
  "Other Decorations": {
    title: "Bride To Be & Special Events",
    subtitle: "Bachelorette, Shimmer Backdrops & Custom Themes",
    priceStart: "Starts ₹1,999",
    viewAllHref: "/book",
    viewAllLabel: "Book Custom Theme",
    items: [
      { id: 1, title: "Rose Gold Bride To Be Backdrop", price: "₹2,499", imageUrl: "/images/bride to be/02.jpg", href: "/book" },
      { id: 2, title: "Floral Stage & Cake Pedestals", price: "₹3,999", imageUrl: "/images/01.jpg", href: "/book" },
      { id: 3, title: "Greenery & Gold Milestone Setup", price: "₹2,999", imageUrl: "/images/02.webp", href: "/book" },
      { id: 4, title: "Black & Gold Party Table", price: "₹1,999", imageUrl: "/images/03.jpg", href: "/book" },
    ],
  },
  "Wedding": {
    title: "Wedding & Engagement Decorations",
    subtitle: "Grand Floral Mandaps, Aisles & Luxury Drapes",
    priceStart: "Starts ₹9,999",
    viewAllHref: "/book",
    viewAllLabel: "Book Wedding Decor",
    items: [
      { id: 1, title: "Outdoor Floral Mandap & Chandeliers", price: "₹19,999", imageUrl: "/images/service2.png", href: "/book" },
      { id: 2, title: "Traditional Floral Petal Pathway", price: "₹5,999", imageUrl: "/images/16.jpg", href: "/book" },
      { id: 3, title: "Pastel Floral Stage Backdrop", price: "₹8,999", imageUrl: "/images/01.jpg", href: "/book" },
      { id: 4, title: "Gold & Cream Reception Arch", price: "₹7,499", imageUrl: "/images/02.jpg", href: "/book" },
    ],
  },
  "Candle Light Dinner": {
    title: "Candle Light Dinner Setups",
    subtitle: "Intimate Romantic Tables, Candles & Floral Accents",
    priceStart: "Starts ₹1,999",
    viewAllHref: "/book",
    viewAllLabel: "Book Candlelight Setup",
    items: [
      { id: 1, title: "Intimate Candlelight & Rose Cake", price: "₹2,199", imageUrl: "/images/03.jpg", href: "/book" },
      { id: 2, title: "Outdoor Chandelier & Candle Aisle", price: "₹5,999", imageUrl: "/images/service2.png", href: "/book" },
      { id: 3, title: "Warm Gold & Greenery Dinner", price: "₹2,999", imageUrl: "/images/02.webp", href: "/book" },
      { id: 4, title: "Warm Neon & Balloon Evening", price: "₹2,499", imageUrl: "/images/02.jpg", href: "/book" },
    ],
  },
};

export default function Header() {
  const pathname = usePathname();
  const isLandingPage = pathname === '/';
  const [activeDropdown, setActiveDropdown] = useState(null);
  const timeoutRef = useRef(null);

  const categories = [
    "Balloon Decoration", "Anniversary Decoration", "Baby Shower", 
    "Baby Welcome", "Kids Special", "Other Decorations", 
    "Wedding", "Candle Light Dinner"
  ];

  const handleMouseEnter = (cat) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(categoryDropdowns[cat] ? cat : null);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  if (isLandingPage) {
    return null;
  }

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.headerContainer}`}>
          <div className={styles.leftSection}>
            <div className={styles.logo}>
              <Link href="/">
                <Image
                  src="/images/mahek-logo.png"
                  alt="Mahek Events"
                  width={64}
                  height={64}
                  priority
                  className={styles.navLogoImg}
                />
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
      <div 
        className={styles.categoryNav}
        onMouseLeave={handleMouseLeave}
      >
        <div className={`container ${styles.categoryContainer}`}>
          <ul className={styles.categoryList}>
            {categories.map((cat, i) => (
              <li 
                key={i} 
                className={`${styles.categoryItem} ${activeDropdown === cat ? styles.categoryItemActive : ''}`}
                onMouseEnter={() => handleMouseEnter(cat)}
              >
                {cat === "Balloon Decoration" ? (
                  <Link href="/balloon-decoration" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                    {cat}
                  </Link>
                ) : (
                  <span>{cat}</span>
                )}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '4px', opacity: 0.5}}>
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </li>
            ))}
          </ul>
        </div>

        {/* Category Dropdown Menu */}
        {activeDropdown && categoryDropdowns[activeDropdown] && (
          <div 
            className={styles.dropdownMenu}
            onMouseEnter={() => {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
            }}
            onMouseLeave={handleMouseLeave}
          >
            <div className={styles.dropdownHeader}>
              <div>
                <div className={styles.dropdownTitleGroup}>
                  <Sparkles size={18} color="#7c3aed" />
                  <h3 className={styles.dropdownTitle}>{categoryDropdowns[activeDropdown].title}</h3>
                  <span className={styles.priceStartBadge}>{categoryDropdowns[activeDropdown].priceStart}</span>
                </div>
                <p className={styles.dropdownSubtitle}>{categoryDropdowns[activeDropdown].subtitle}</p>
              </div>
              <Link href={categoryDropdowns[activeDropdown].viewAllHref} className={styles.dropdownViewAll} onClick={() => setActiveDropdown(null)}>
                {categoryDropdowns[activeDropdown].viewAllLabel} <ArrowRight size={16} />
              </Link>
            </div>

            {/* Products Grid */}
            <div className={styles.dropdownGrid}>
              {categoryDropdowns[activeDropdown].items.map((item) => (
                <Link 
                  key={item.id} 
                  href={item.href} 
                  className={styles.dropdownCard}
                  onClick={() => setActiveDropdown(null)}
                >
                  <div className={styles.cardImageWrapper}>
                    <Image 
                      src={item.imageUrl} 
                      alt={item.title} 
                      fill 
                      sizes="(max-width: 768px) 50vw, 220px"
                      className={styles.cardImage} 
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <h4 className={styles.cardTitle}>{item.title}</h4>
                    <div className={styles.cardFooter}>
                      <div className={styles.priceContainer}>
                        <span className={styles.cardPrice}>{item.price}</span>
                      </div>
                      <span className={styles.cardAction}>Book &rarr;</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className={styles.dropdownFooterBanner}>
              <div className={styles.bannerText}>
                <Clock size={16} color="#7c3aed" />
                <span><strong>⚡ Setup in 2 Hours:</strong> Verified Decorations by Mahek Events!</span>
              </div>
              <Link href="/book" onClick={() => setActiveDropdown(null)}>
                <button className={styles.bannerBtn}>Book Same-Day Setup</button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}


