"use client";

import { useState } from 'react';
import { Phone, MessageCircle, Mail, Clock, MapPin, Send } from 'lucide-react';
import styles from './ContactFormLayout.module.css';

const BalloonDecoration = ({ color, style, rotation, delay }) => (
  <svg 
    className={styles.balloon}
    viewBox="0 0 100 150" 
    fill={color} 
    style={{ 
      position: 'absolute', 
      opacity: 0.6, 
      pointerEvents: 'none', 
      zIndex: 0, 
      '--rot': rotation,
      animationDelay: delay,
      ...style 
    }} 
    width="120" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M50 100 C 15 100, 0 70, 0 40 C 0 10, 20 0, 50 0 C 80 0, 100 10, 100 40 C 100 70, 85 100, 50 100 Z" />
    <path d="M40 100 L 60 100 L 50 115 Z" />
    <path d="M50 115 Q 30 135 50 150" fill="none" stroke={color} strokeWidth="2" />
  </svg>
);

export default function ContactFormLayout() {
  const contactDetails = [
    { icon: <Phone size={20} className={styles.iconCall} />, title: "CALL US", detail: "+91 9316049623" },
    { icon: <MessageCircle size={20} className={styles.iconWhatsapp} />, title: "WHATSAPP", detail: "+91 9316049623" },
    { icon: <Mail size={20} className={styles.iconEmail} />, title: "EMAIL US", detail: "mahekeventsss@gmail.com" },
    { icon: <Clock size={20} className={styles.iconClock} />, title: "WORKING HOURS", detail: "Mon - Sun : 10:00 AM - 7:00 PM" },
    { icon: <MapPin size={20} className={styles.iconMap} />, title: "FIND US", detail: "Mahek_events" },
  ];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot field
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          subject,
          message,
          website,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to send your message. Please try again.');
      }

      setStatus('success');
      setName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
      setWebsite('');
    } catch (err) {
      setErrorMessage(err?.message || 'Failed to send your message. Please try again.');
      setStatus('error');
    }
  };

  return (
    <section className={`container ${styles.layoutSection}`}>
      <BalloonDecoration color="#f472b6" rotation="-15deg" delay="0s" style={{ top: '10px', left: '20px' }} />
      <BalloonDecoration color="#818cf8" rotation="10deg" delay="1.5s" style={{ top: '20%', right: '20px' }} />
      <BalloonDecoration color="#fbbf24" rotation="-5deg" delay="3s" style={{ bottom: '20px', left: '40%' }} />
      
      <div className={styles.sidebar}>

        <div className={styles.contactList}>
          {contactDetails.map((item, index) => (
            <div key={index} className={styles.contactItem}>
              <div className={styles.iconWrapper}>{item.icon}</div>
              <div className={styles.contactText}>
                <h5 className={styles.contactTitle}>{item.title}</h5>
                <p className={styles.contactDetail}>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>



      </div>

      <div className={styles.formContainer}>
        <div className={styles.formHeader}>
          <div className={styles.formHeaderIcon}>
            <MessageCircle size={20} color="#8b5cf6" />
          </div>
          <div>
            <h3>Send us a message</h3>
            <p>We&apos;ll never share your details.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Honeypot field for spam protection */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
          />

          <div className={styles.formRow}>
            <div className={styles.inputGroup}>
              <span className={styles.inputIcon}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg></span>
              <input
                type="text"
                placeholder="Your name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={100}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <span className={styles.inputIcon}><Phone size={16} /></span>
              <input
                type="tel"
                placeholder="Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={30}
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <span className={styles.inputIcon}><Mail size={16} /></span>
            <input
              type="email"
              placeholder="Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={160}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <span className={styles.inputIcon}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg></span>
            <input
              type="text"
              placeholder="Subject (optional)"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              maxLength={150}
            />
          </div>

          <div className={styles.inputGroup} style={{ alignItems: 'flex-start' }}>
            <span className={styles.inputIcon} style={{ marginTop: '12px' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /></svg></span>
            <textarea
              placeholder="How can we help? *"
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={3000}
              required
            ></textarea>
          </div>

          {status === 'success' && (
            <div
              role="status"
              style={{
                padding: '0.85rem 1rem',
                borderRadius: '8px',
                backgroundColor: '#f0fdf4',
                border: '1px solid #86efac',
                color: '#166534',
                fontSize: '0.9rem',
                fontWeight: 600,
              }}
            >
              Your message has been sent successfully. I&apos;ll get back to you soon.
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              style={{
                padding: '0.85rem 1rem',
                borderRadius: '8px',
                backgroundColor: '#fef2f2',
                border: '1px solid #fca5a5',
                color: '#991b1b',
                fontSize: '0.9rem',
                fontWeight: 500,
              }}
            >
              {errorMessage}
            </div>
          )}

          <button type="submit" className={styles.submitBtn} disabled={status === 'loading'}>
            <Send size={18} style={{ marginRight: '8px' }} />
            {status === 'loading' ? 'Sending...' : 'Send Message'}
          </button>
          <p className={styles.formFooterText}>
            We typically reply within a few hours - Your details are kept private.
          </p>
        </form>
      </div>
    </section>
  );
}
