"use client";

import { useEffect, useState } from 'react';
import styles from './BookForm.module.css';
import { User, Calendar, UploadCloud, Info, CheckCircle2 } from 'lucide-react';

const RECIPIENT_EMAIL = 'mahekeventsss@gmail.com';

export default function BookForm({ onSummaryChange }) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [eventAddress, setEventAddress] = useState('');
  const [eventType, setEventType] = useState('Birthday Decoration');
  const [eventDate, setEventDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [guests, setGuests] = useState('');
  const [indoorOutdoor, setIndoorOutdoor] = useState('');
  const [venueType, setVenueType] = useState('Home');
  const [theme, setTheme] = useState('');
  const [selectedServices, setSelectedServices] = useState(['Balloon Decoration', 'LED Name Board']);
  const [budget, setBudget] = useState(12000);
  const [specialRequirements, setSpecialRequirements] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState({
    images: '',
    themeRef: '',
    invitation: '',
  });

  useEffect(() => {
    onSummaryChange?.({
      fullName,
      mobile,
      email,
      city,
      eventType,
      eventDate,
      guests,
      venueType,
      selectedServices,
      budget,
    });
  }, [
    onSummaryChange,
    fullName,
    mobile,
    email,
    city,
    eventType,
    eventDate,
    guests,
    venueType,
    selectedServices,
    budget,
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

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

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const payload = {
      fullName,
      mobile,
      email,
      city,
      eventAddress,
      eventType,
      eventDate,
      preferredTime,
      guests,
      indoorOutdoor,
      venueType,
      theme,
      selectedServices,
      budget,
      specialRequirements,
    };

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to send booking request');
      }

      setSubmitStatus('success');
      setFullName('');
      setMobile('');
      setEmail('');
      setCity('');
      setEventAddress('');
      setEventDate('');
      setPreferredTime('');
      setGuests('');
      setIndoorOutdoor('');
      setTheme('');
      setSpecialRequirements('');
    } catch (err) {
      setErrorMessage(err?.message || 'Failed to send booking request.');
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoBody = encodeURIComponent(
    `Full Name: ${fullName}\nMobile: ${mobile}\nEmail: ${email}\nCity: ${city}\nAddress: ${eventAddress}\nEvent Type: ${eventType}\nDate: ${eventDate}\nTime: ${preferredTime}\nGuests: ${guests}\nIndoor/Outdoor: ${indoorOutdoor}\nVenue: ${venueType}\nTheme: ${theme || 'Not specified'}\nServices: ${selectedServices.join(', ')}\nBudget: ₹${budget.toLocaleString()}\nSpecial Requirements: ${specialRequirements}`
  );

  return (
    <form id="booking-form" className={styles.formContainer} onSubmit={handleSubmit}>
      {/* Personal Information */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}><User size={18} /> Personal Information</h3>
        <div className={styles.grid2}>
          <div className={styles.inputGroup}>
            <label>Full Name <span className={styles.req}>*</span></label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Mobile Number <span className={styles.req}>*</span></label>
            <input
              type="tel"
              placeholder="Enter mobile number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Email Address <span className={styles.req}>*</span></label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label>City <span className={styles.req}>*</span></label>
            <input
              type="text"
              placeholder="Enter your city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
          </div>
        </div>
        <div className={styles.inputGroup} style={{marginTop: '1rem'}}>
          <label>Event Address <span className={styles.req}>*</span></label>
          <input
            type="text"
            placeholder="Enter complete event address"
            value={eventAddress}
            onChange={(e) => setEventAddress(e.target.value)}
            required
          />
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
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Preferred Time <span className={styles.req}>*</span></label>
            <select
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              required
            >
              <option value="">Select time</option>
              <option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
            </select>
          </div>
          <div className={styles.inputGroup}>
            <label>Number of Guests <span className={styles.req}>*</span></label>
            <input
              type="number"
              placeholder="Enter number of guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Indoor / Outdoor <span className={styles.req}>*</span></label>
            <select
              value={indoorOutdoor}
              onChange={(e) => setIndoorOutdoor(e.target.value)}
              required
            >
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
                <input
                  type="radio"
                  name="venue"
                  value={v}
                  checked={venueType === v}
                  onChange={() => setVenueType(v)}
                />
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
              <select value={theme} onChange={(e) => setTheme(e.target.value)}>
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
                  <input
                    type="checkbox"
                    checked={selectedServices.includes(service)}
                    onChange={() => toggleService(service)}
                  />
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
          value={specialRequirements}
          onChange={(e) => setSpecialRequirements(e.target.value)}
        ></textarea>
      </section>

      {/* Upload Inspiration */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}><UploadCloud size={18} /> Upload Inspiration (Optional)</h3>
        <p className={styles.helperText}>Upload images or references to help us understand your vision better</p>
        <div className={styles.uploadGrid}>
          <label className={styles.uploadBox} style={{ cursor: 'pointer' }}>
            <input
              type="file"
              accept="image/png,image/jpeg"
              hidden
              onChange={(e) =>
                setUploadedFiles((prev) => ({
                  ...prev,
                  images: e.target.files?.[0]?.name || '',
                }))
              }
            />
            <UploadCloud size={24} className={styles.uploadIcon} />
            <div className={styles.uploadText}>
              <strong>{uploadedFiles.images || 'Upload Images'}</strong>
              <span>JPG, PNG (Max 5MB)</span>
            </div>
          </label>
          <label className={styles.uploadBox} style={{ cursor: 'pointer' }}>
            <input
              type="file"
              accept="image/png,image/jpeg"
              hidden
              onChange={(e) =>
                setUploadedFiles((prev) => ({
                  ...prev,
                  themeRef: e.target.files?.[0]?.name || '',
                }))
              }
            />
            <UploadCloud size={24} className={styles.uploadIcon} />
            <div className={styles.uploadText}>
              <strong>{uploadedFiles.themeRef || 'Upload Theme Reference'}</strong>
              <span>JPG, PNG (Max 5MB)</span>
            </div>
          </label>
          <label className={styles.uploadBox} style={{ cursor: 'pointer' }}>
            <input
              type="file"
              accept="image/png,image/jpeg"
              hidden
              onChange={(e) =>
                setUploadedFiles((prev) => ({
                  ...prev,
                  invitation: e.target.files?.[0]?.name || '',
                }))
              }
            />
            <UploadCloud size={24} className={styles.uploadIcon} />
            <div className={styles.uploadText}>
              <strong>{uploadedFiles.invitation || 'Upload Invitation Card'}</strong>
              <span>JPG, PNG (Max 5MB)</span>
            </div>
          </label>
        </div>
      </section>

      {submitStatus === 'success' && (
        <div
          style={{
            padding: '1rem 1.25rem',
            marginBottom: '1rem',
            borderRadius: '10px',
            backgroundColor: '#f0fdf4',
            border: '1px solid #86efac',
            color: '#166534',
            fontWeight: 600,
            textAlign: 'center',
          }}
        >
          Thank you! Your booking request has been sent to {RECIPIENT_EMAIL}. We will contact you soon.
        </div>
      )}

      {submitStatus === 'error' && (
        <div
          style={{
            padding: '1rem 1.25rem',
            marginBottom: '1rem',
            borderRadius: '10px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fca5a5',
            color: '#991b1b',
            fontWeight: 500,
            textAlign: 'center',
          }}
        >
          Could not send automatically{errorMessage ? ` (${errorMessage})` : ''}.{' '}
          <a
            href={`mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(`Event Booking Request - ${eventType}`)}&body=${mailtoBody}`}
            style={{ textDecoration: 'underline', fontWeight: 700, color: '#7f1d1d' }}
          >
            Click here to send via your email app
          </a>
          .
        </div>
      )}

      <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
        {isSubmitting ? 'Sending Booking Request...' : 'Submit Booking Request →'}
      </button>
      <p className={styles.submitHelper}>We will contact you soon to confirm your booking</p>
    </form>
  );
}
