"use client";

import { useState } from 'react';
import styles from './BookForm.module.css';
import { User, Calendar, MapPin, UploadCloud, Info, CheckCircle2 } from 'lucide-react';

export default function BookForm() {
  const [eventType, setEventType] = useState('Birthday Decoration');
  const [budget, setBudget] = useState(12000);

  const eventTypes = [
    { name: "Birthday Decoration", icon: "🎂" },
    { name: "Baby Shower", icon: "🍼" },
    { name: "Engagement", icon: "💍" },
    { name: "Anniversary", icon: "❤️" },
    { name: "Housewarming", icon: "🏠" },
    { name: "Graduation Party", icon: "🎓" },
    { name: "Festival Decoration", icon: "✨" },
    { name: "Surprise Party", icon: "🎁" },
    { name: "Handmade Paper", icon: "📄" },
    { name: "Balloon Decoration", icon: "🎈" },
    { name: "Custom Theme", icon: "🎨" },
  ];

  const services = [
    "Balloon Decoration", "Paper Craft Decoration", "Flower Decoration", 
    "Entrance Decoration", "Stage Decoration", "Photo Booth", 
    "Welcome Board", "LED Name Board", "Cake Table Decoration", 
    "Return Gift Table", "Customized Backdrop", "Fairy Lights", 
    "Ring Decoration", "Welcome Standee", "Custom Props"
  ];

  return (
    <form className={styles.formContainer}>
      {/* Personal Information */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}><User size={18} /> Personal Information</h3>
        <div className={styles.grid2}>
          <div className={styles.inputGroup}>
            <label>Full Name <span className={styles.req}>*</span></label>
            <input type="text" placeholder="Enter your full name" required />
          </div>
          <div className={styles.inputGroup}>
            <label>Mobile Number <span className={styles.req}>*</span></label>
            <input type="tel" placeholder="Enter mobile number" required />
          </div>
          <div className={styles.inputGroup}>
            <label>Email Address <span className={styles.req}>*</span></label>
            <input type="email" placeholder="Enter email address" required />
          </div>
          <div className={styles.inputGroup}>
            <label>City <span className={styles.req}>*</span></label>
            <input type="text" placeholder="Enter your city" required />
          </div>
        </div>
        <div className={styles.inputGroup} style={{marginTop: '1rem'}}>
          <label>Event Address <span className={styles.req}>*</span></label>
          <input type="text" placeholder="Enter complete event address" required />
        </div>
      </section>

      {/* Select Event Type */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}><CheckCircle2 size={18} /> Select Event Type</h3>
        <div className={styles.eventGrid}>
          {eventTypes.map(type => (
            <div 
              key={type.name}
              className={`${styles.eventCard} ${eventType === type.name ? styles.activeCard : ''}`}
              onClick={() => setEventType(type.name)}
            >
              <div className={styles.eventIcon}>{type.icon}</div>
              <div className={styles.eventName}>{type.name}</div>
              {eventType === type.name && <div className={styles.checkIcon}><CheckCircle2 size={16} /></div>}
            </div>
          ))}
        </div>
      </section>

      {/* Event Details */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}><Calendar size={18} /> Event Details</h3>
        <div className={styles.grid4}>
          <div className={styles.inputGroup}>
            <label>Event Date <span className={styles.req}>*</span></label>
            <input type="date" required />
          </div>
          <div className={styles.inputGroup}>
            <label>Preferred Time <span className={styles.req}>*</span></label>
            <select required>
              <option value="">Select time</option>
              <option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
            </select>
          </div>
          <div className={styles.inputGroup}>
            <label>Number of Guests <span className={styles.req}>*</span></label>
            <input type="number" placeholder="Enter number of guests" required />
          </div>
          <div className={styles.inputGroup}>
            <label>Indoor / Outdoor <span className={styles.req}>*</span></label>
            <select required>
              <option value="">Select option</option>
              <option value="indoor">Indoor</option>
              <option value="outdoor">Outdoor</option>
            </select>
          </div>
        </div>

        <div className={styles.venueType}>
          <label className={styles.subLabel}>Venue Type</label>
          <div className={styles.radioGroup}>
            {['Home', 'Banquet Hall', 'Hotel', 'Garden', 'Office', 'Other'].map(v => (
              <label key={v} className={styles.radioLabel}>
                <input type="radio" name="venue" value={v} defaultChecked={v === 'Home'} />
                {v}
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Theme Selection & Services */}
      <section className={styles.section}>
        <div className={styles.grid2Theme}>
          <div>
            <h3 className={styles.sectionTitle}><Info size={18} /> Theme Selection</h3>
            <div className={styles.inputGroup}>
              <label>Select Theme</label>
              <select>
                <option value="">Choose your preferred theme</option>
                <option value="jungle">Jungle Theme</option>
                <option value="princess">Princess Theme</option>
                <option value="space">Space Theme</option>
              </select>
            </div>
          </div>
          
          <div>
            <h3 className={styles.sectionTitle}><CheckCircle2 size={18} /> Decoration Services</h3>
            <div className={styles.servicesGrid}>
              {services.map(service => (
                <label key={service} className={styles.checkboxLabel}>
                  <input type="checkbox" defaultChecked={['Balloon Decoration', 'LED Name Board'].includes(service)} />
                  <span className={styles.checkboxText}>{service}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Budget */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>₹ Budget (INR)</h3>
        <div className={styles.budgetWrap}>
          <div className={styles.budgetLabelWrap}>
            <span>Select your approximate budget</span>
            <span className={styles.budgetValue}>₹{budget.toLocaleString()}</span>
          </div>
          <input 
            type="range" 
            min="2000" 
            max="50000" 
            step="1000" 
            value={budget} 
            onChange={(e) => setBudget(Number(e.target.value))}
            className={styles.slider} 
          />
          <div className={styles.budgetMinMax}>
            <span>₹2,000</span>
            <span>₹50,000+</span>
          </div>
        </div>
      </section>

      {/* Special Requirements */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>📝 Special Requirements</h3>
        <p className={styles.helperText}>Tell us your ideas, favourite colours, theme, inspiration images, special requests etc.</p>
        <textarea 
          className={styles.textarea} 
          placeholder="Write your requirements here..."
          rows="4"
        ></textarea>
      </section>

      {/* Upload Inspiration */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}><UploadCloud size={18} /> Upload Inspiration (Optional)</h3>
        <p className={styles.helperText}>Upload images or references to help us understand your vision better</p>
        <div className={styles.uploadGrid}>
          <div className={styles.uploadBox}>
            <UploadCloud size={24} className={styles.uploadIcon} />
            <div className={styles.uploadText}>
              <strong>Upload Images</strong>
              <span>JPG, PNG (Max 5MB)</span>
            </div>
          </div>
          <div className={styles.uploadBox}>
            <UploadCloud size={24} className={styles.uploadIcon} />
            <div className={styles.uploadText}>
              <strong>Upload Theme Reference</strong>
              <span>JPG, PNG (Max 5MB)</span>
            </div>
          </div>
          <div className={styles.uploadBox}>
            <UploadCloud size={24} className={styles.uploadIcon} />
            <div className={styles.uploadText}>
              <strong>Upload Invitation Card</strong>
              <span>JPG, PNG (Max 5MB)</span>
            </div>
          </div>
        </div>
      </section>

      <button type="submit" className={styles.submitBtn}>
        Submit Booking Request →
      </button>
      <p className={styles.submitHelper}>We will contact you soon to confirm your booking</p>
    </form>
  );
}
