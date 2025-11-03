import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/contact.css';

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Qabul haqida ma\'lumot',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // API ga yuborish
    try {
      // const res = await fetch('/api/messages', { method: 'POST', body: JSON.stringify(formData) });
      alert('Xabaringiz muvaffaqiyatli yuborildi!');
      setFormData({ name: '', phone: '', email: '', subject: 'Qabul haqida ma\'lumot', message: '' });
    } catch (err) {
      alert('Xatolik yuz berdi. Qayta urinib ko‘ring.');
    }
  };

  return (
    <>
      <Navbar />

      {/* Breadcrumb Section */}
      <section className="breadcrumb-section">
        <img
          src="/images/contact-bg.jpg"
          alt="Universitet manzili"
        />
        <div className="breadcrumb-overlay"></div>
        <div className="breadcrumb-content">
          <h1>{t('contactTitle')}</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li><a href="/">{t('home')}</a></li>
              <li>{t('contact')}</li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-section">
        <div className="container">
          {/* Header */}
          <div className="section-header">
            <div className="badge">
              <svg className="badge-icon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              {t('contact')}
            </div>
            <h2 className="section-title">
              {t('contactTitle')} <span className="gold-accent">{t('contact')}</span>
            </h2>
            <p className="section-description">
              {t('contactDescription')}
            </p>
          </div>

          {/* Grid: Form + Info */}
          <div className="contact-grid">
            {/* Form */}
            <div className="form-container">
              <div className="form-card">
                <div className="card-header">
                  <h3 className="card-title">
                    <svg className="card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                    {t('contactTitle')}
                  </h3>
                </div>
                <div className="form-body">
                  <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">{t('nameLabel')} *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="form-control"
                          placeholder="Ismingizni kiriting"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">{t('phoneLabel')} *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="form-control"
                          placeholder="+998 XX XXX XX XX"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">{t('emailLabel')}</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="email@example.com"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">{t('subjectLabel')} *</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="form-control form-select"
                      >
                        <option>{t('admissionInfo')}</option>
                        <option>{t('studyPrograms')}</option>
                        <option>{t('studentHousing')}</option>
                        <option>{t('payments')}</option>
                        <option>{t('otherQuestions')}</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">{t('messageLabel')} *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        required
                        className="form-control form-textarea"
                        placeholder="Xabaringizni batafsil yozing..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="submit-btn"
                    >
                      {t('sendMessage')}
                      <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="info-cards">
              {/* Address */}
              <div className="info-card">
                <div className="card-header">
                  <h3 className="card-title">
                    <svg className="card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {t('addressTitle')}
                  </h3>
                </div>
                <div className="card-body">
                  <p className="card-text">
                    <strong>Abu Rayhon Beruniy Universiteti</strong><br />
                    {t('footerAddress')}<br />
                    O'zbekiston
                  </p>
                  <a
                    href="https://maps.google.com/?q=Kensoy+Qashqadaryo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-link"
                  >
                    {t('viewOnMap')}
                    <svg className="link-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="info-card">
                <div className="card-header">
                  <h3 className="card-title">
                    <svg className="card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {t('phoneTitle')}
                  </h3>
                </div>
                <div className="card-body">
                  <div className="contact-info-item">
                    <span className="info-label">Qabulxona</span>
                    <span className="info-value">+998 55 903 70 07</span>
                  </div>
                  <div className="contact-info-item">
                    <span className="info-label">Registrator</span>
                    <span className="info-value">+998 95 246 70 07</span>
                  </div>
                  <div className="contact-info-item">
                    <span className="info-label">Fax</span>
                    <span className="info-value">+998 95 240 70 07</span>
                  </div>
                </div>
              </div>

              {/* Email & Social */}
              <div className="info-card">
                <div className="card-header">
                  <h3 className="card-title">
                    <svg className="card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {t('contactMethods')}
                  </h3>
                </div>
                <div className="card-body">
                  <div className="contact-detail">
                    <p className="detail-label">{t('email')}</p>
                    <a href="mailto:arburasmiy@gmail.com" className="detail-value">
                      arburasmiy@gmail.com
                    </a>
                  </div>
                  <div className="contact-detail">
                    <p className="detail-label">{t('socialNetworks')}</p>
                    <div className="social-links">
                      <a href="#" className="social-link">
                        <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                      </a>
                      <a href="#" className="social-link">
                        <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                      </a>
                      <a href="#" className="social-link">
                        <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                        </svg>
                      </a>
                      <a href="#" className="social-link">
                        <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816-0.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <div className="map-container">
            <div className="form-card">
              <div className="card-header">
                <h3 className="card-title">
                  <svg className="card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  {t('universityAddress')}
                </h3>
              </div>
              <div className="map-body">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3092.456!2d66.828!3d38.915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDU0JzU0LjAiTiA2NsKwNDknNDAuOCJF!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ARBU manzili"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;