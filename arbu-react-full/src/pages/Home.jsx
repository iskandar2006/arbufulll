import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import axios from 'axios';

const Home = () => {
  const { t } = useLanguage();
  const [faculty, setFaculty] = useState([
    {
      name: "Dusanov Noryigit Ernazarovich",
      position: "Abu Rayhon Beruniy universitetining",
      degree: "Huquqshunoslik va ijtimoiy-iqtisodiy fanlar fakulteti dekan",
      image: "/img2/noryikit.jpg"
    },
    {
      name: "Xoliqulov Eldor Bohodir o'g'li",
      position: "Abu Rayhon Beruniy universitetining",
      degree: "Huquqshunoslik va ijtimoiy-iqtisodiy fanlar fakulteti o'quv ishlari bo'yicha dekan o'rinbosari",
      image: "/img2/eldor.jpg"
    },
    {
      name: "Sodiqov Raxmon Ramazonovich",
      position: "Abu Rayhon Beruniy universitetining",
      degree: "Yoshlar bilan ishlash, ma'naviyat va ma'rifat bo'limi boshlig'i",
      image: "/img2/raxmon.jpg"
    },
    {
      name: "Homidov Abduahat Abdusaat O'g'li",
      position: "Abu Rayhon Beruniy universitetining",
      degree: "Axborot resurs va raqamli ta'lim texnologiyalari markazi boshlig'i",
      image: "/img2/axat.jpg"
    },
    {
      name: "Hazratqulov Islom Abdug'ani o'g'li",
      position: "Abu Rayhon Beruniy universitetining",
      degree: "Huquqshunoslik va ijtimoiy-iqtisodiy fanlar fakulteti Ma'naviy-ma'rifiy ishlar bo'yicha dekan o'rinbosari",
      image: "/img2/Islom.jpg"
    },
    {
      name: "Choriyev Nizomiddin Aliqul o'g'li",
      position: "Abu Rayhon Beruniy universitetining",
      degree: "Huquqshunoslik va ijtimoiy-iqtisodiy fanlar fakulteti o'quv ishlari bo'yicha dekan o'rinbosari",
      image: "/img2/akam.jpg"
    }
  ]);
  
  const [news, setNews] = useState([
    {
      title: "Abu Rayhon Beruniy Universitetiga Turkiyadagi \"TOP 1000 talik reytingi\"da yuqori o'rinда turuvchi Ege Universiteti tadqiqotchisi Islam Mamedov tashrif buyurdi",
      excerpt: "Bunday xalqaro uchrashuvlar Universitetda ilmiy muhitning rivojida muhim rol o'ynaydi.",
      date: "2025-10-12",
      image: "/img3/yangilik1.jpg"
    },
    {
      title: "Yoshlarni oilaviy hayotga tayyorlash\" o'quv kurslari tashkil etilmoqda",
      excerpt: "O'quv kursida O'zbekiston Respublikasi IIV Akademiyasi Mayorlari Shermatova Nazokat Safarovna va Tursunova Ozoda Abdullayevnalar o'zlarining ma'ruzalari bilan ishtirok etishdi. Bu kabi o'quv kurslari tashkil etilishi davom etmoqda.",
      date: "2025-10-15",
      image: "/img3/yangiliklar.jpg"
    },
    {
      title: "Huquqshunoslik va ijtimoiy-iqtisodiy fanlar\" kafedrasi professor-o'qituvchisi N. Muxamedova tomonidan \"Davlat va huquq nazariyasi\" fanidan \"Davlat shakllari\" mavzusida ochiq dars o'tkazildi",
      excerpt: "Dars jarayonida talabalar davlat shakllarining mohiyati, ularning tarixiy shakllanishi hamda zamonaviy davlatlar tizimidagi o'rni haqida batafsil ma'lumotlarga ega bo'ldilar.",
      date: "2025-10-16",
      image: "/img3/yanbgilik.jpg"
    }
  ]);
  
  const [stats, setStats] = useState({});
  const [contact, setContact] = useState({});

  useEffect(() => {
    // Load data from API (for stats and contact - keeping the original API calls)
    const loadData = async () => {
      try {
        const [statsRes, contactRes] = await Promise.all([
          axios.get('/api/stats').catch(() => ({ data: { success: false } })),
          axios.get('/api/contact').catch(() => ({ data: { success: false } }))
        ]);

        if (statsRes.data.success) setStats(statsRes.data.data);
        if (contactRes.data.success) setContact(contactRes.data.data);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const data = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: formData.get('email') || '',
      subject: formData.get('subject'),
      message: formData.get('message')
    };

    try {
      const response = await axios.post('/api/messages', data);
      if (response.data.success) {
        alert('Xabaringiz muvaffaqiyatli yuborildi! Rahmat.');
        e.target.reset();
      }
    } catch (error) {
      alert('Xabar yuborishda xatolik yuz berdi. Iltimos, keyinroq qayta urinib ko\'ring.');
    }
  };

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>
        <img src="/img/univeritetOldi.jpg" alt="" className="hero-bg" />
        <div className="container hero-content">
          <div className="hero-badge">{t('heroBadge')}</div>
          <h1 className="hero-title">{t('heroTitle')}</h1>
          <p className="hero-subtitle">{t('heroSubtitle')}</p>
          <div className="hero-buttons">
            <a href="https://arbu-edu.uz/" className="btn-primary">{t('heroButton1')}</a>
            <a href="https://t.me/Qabul_ARBUbot" className="btn-secondary">{t('heroButton2')}</a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">{stats.students || '2000+'}</div>
              <div className="stat-label">{t('students')}</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.professors || '20+'}</div>
              <div className="stat-label">{t('professors')}</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.programs || '5+'}</div>
              <div className="stat-label">{t('programs')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="section-header">
            <span className="section-number">{t('about')}</span>
            <h2 className="section-title">{t('aboutTitle')}</h2>
          </div>
          <div className="about-grid">
            <div className="about-content">
              <p className="about-text">
                {t('aboutText1')}
              </p>
              <p className="about-text">
                {t('aboutText2')}
              </p>
              <div className="about-features">
                <div className="feature-item">
                  <div className="feature-icon">🎓</div>
                  <div className="feature-text">
                    <h3>Sifatli ta'lim</h3>
                    <p>Zamonaviy o'quv dasturlari va tajribali o'qituvchilar</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🔬</div>
                  <div className="feature-text">
                    <h3>Ilmiy tadqiqotlar</h3>
                    <p>Innovatsion loyihalar va xalqaro hamkorlik</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🌍</div>
                  <div className="feature-text">
                    <h3>Xalqaro aloqalar</h3>
                    <p>Jahon universitetlari bilan hamkorlik dasturlari</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img src="/img/faya.jpg" alt="University Building" />
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="programs" id="programs">
        <div className="container">
          <div className="section-header">
            <span className="section-number">{t('programs')}</span>
            <h2 className="section-title">{t('programsTitle')}</h2>
          </div>
          <div className="programs-grid">
            <div className="program-card">
              <div className="program-number">01</div>
              <div className="program-icon">⚖️</div>
              <h3 className="program-title">{t('program1')}</h3>
              <p className="program-description">
                Zamonaviy huquqiy bilimlar va amaliy ko'nikmalar bilan ta'minlangan mutaxassislar tayyorlash
              </p>
              <a href="#" className="program-link">Batafsil →</a>
            </div>
            
            <div className="program-card">
              <div className="program-number">02</div>
              <div className="program-icon">💼</div>
              <h3 className="program-title">{t('program2')}</h3>
              <p className="program-description">
                Moliya, buxgalteriya va iqtisodiy tahlil bo'yicha chuqur bilimlar berish
              </p>
              <a href="#" className="program-link">Batafsil →</a>
            </div>
            
            <div className="program-card">
              <div className="program-number">03</div>
              <div className="program-icon">📚</div>
              <h3 className="program-title">{t('program3')}</h3>
              <p className="program-description">
                O'zbekiston va jahon tarixi bo'yicha fundamental bilimlar va tadqiqot ko'nikmalari
              </p>
              <a href="#" className="program-link">Batafsil →</a>
            </div>
            
            <div className="program-card">
              <div className="program-number">04</div>
              <div className="program-icon">🧠</div>
              <h3 className="program-title">{t('program4')}</h3>
              <p className="program-description">
                Zamonaviy psixologik xizmatlar va maslahat berish bo'yicha mutaxassislar tayyorlash
              </p>
              <a href="#" className="program-link">Batafsil →</a>
            </div>
            
            <div className="program-card">
              <div className="program-number">05</div>
              <div className="program-icon">🌱</div>
              <h3 className="program-title">{t('program5')}</h3>
              <p className="program-description">
                Qishloq xo'jaligi va ekologiya sohasida zamonaviy bilimlar berish
              </p>
              <a href="#" className="program-link">Batafsil →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose">
        <div className="container">
          <div className="section-header">
            <span className="section-number">{t('whyChooseTitle')}</span>
            <h2 className="section-title">{t('whyChooseTitle')}</h2>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon">🏆</div>
              <h3>Yuqori sifatli ta'lim</h3>
              <p>Xalqaro standartlarga mos o'quv dasturlari va zamonaviy o'qitish metodlari</p>
            </div>
            <div className="why-card">
              <div className="why-icon">👨‍🏫</div>
              <h3>Tajribali professor-o'qituvchilar</h3>
              <p>Fan doktorlari va ilmiy darajaga ega mutaxassislar</p>
            </div>
            <div className="why-card">
              <div className="why-icon">🔬</div>
              <h3>Zamonaviy laboratoriyalar</h3>
              <p>Eng so'nggi texnologiyalar bilan jihozlangan o'quv xonalari</p>
            </div>
            <div className="why-card">
              <div className="why-icon">🌐</div>
              <h3>Xalqaro hamkorlik</h3>
              <p>Jahon universitetlari bilan almashinuv dasturlari</p>
            </div>
            <div className="why-card">
              <div className="why-icon">💼</div>
              <h3>Karyera markazi</h3>
              <p>Talabalar uchun ish bilan ta'minlash va amaliyot dasturlari</p>
            </div>
            <div className="why-card">
              <div className="why-icon">📖</div>
              <h3>Zamonaviy kutubxona</h3>
              <p>Elektron va bosma adabiyotlarning boy fondi</p>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="faculty" id="faculty">
        <div className="container">
          <div className="section-header">
            <span className="section-number">{t('facultyTitle')}</span>
            <h2 className="section-title">{t('facultyTitle')}</h2>
          </div>
          <div className="faculty-grid">
            {faculty.map((member, index) => (
              <div className="faculty-card" key={index}>
                <div className="faculty-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="faculty-info">
                  <h3 className="faculty-name">{member.name}</h3>
                  <p className="faculty-position">{member.position}</p>
                  <p className="faculty-degree">{member.degree}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-number">{t('testimonialsTitle')}</span>
            <h2 className="section-title">{t('testimonialsTitle')}</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">
                ARBU da o'qish mening hayotimdagi eng to'g'ri qaror bo'ldi. Bu yerda nafaqat bilim, balki hayotiy tajriba ham oldim.
              </p>
              <div className="testimonial-author">
                {/* <img src="/img/professional-female-academic-portrait.jpg" alt="Student" /> */}
                <div>
                  {/* <div className="author-name">Aziz Toshmatov</div> */}
                  {/* <div className="author-position">Huquqshunoslik, 4-kurs</div> */}
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">
                Professor-o'qituvchilarning professional yondashuvi va zamonaviy o'quv dasturlari meni kelajak kasbimga tayyorladi.
              </p>
              <div className="testimonial-author">
                {/* <img src="/img/professional-female-academic-portrait.jpg" alt="Student" /> */}
                <div>
                  {/* <div className="author-name">Nilufar Rahimova</div> */}
                  {/* <div className="author-position">Iqtisodiyot, 3-kurs</div> */}
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">
                Universitetning xalqaro hamkorliklari tufayli men Yevropa universitetlarida amaliyot o'tash imkoniyatiga ega bo'ldim.
              </p>
              <div className="testimonial-author">
                {/* <img src="/img/professional-female-academic-portrait.jpg" alt="Student" /> */}
                <div>
                  {/* <div className="author-name">Sardor Aliyev</div> */}
                  {/* <div className="author-position">Psixologiya, 4-kurs</div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="news" id="news">
        <div className="container">
          <div className="section-header">
            <span className="section-number">{t('newsTitle')}</span>
            <h2 className="section-title">{t('newsTitle')}</h2>
          </div>
          <div className="news-grid">
            {news.map((item, index) => (
              <div className="news-card" key={index}>
                <div className="news-image">
                  <img src={item.image} alt="News" />
                  <div className="news-date">
                    {new Date(item.date).toLocaleDateString('uz-UZ', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </div>
                </div>
                <div className="news-content">
                  <h3 className="news-title">{item.title}</h3>
                  <p className="news-excerpt">{item.excerpt}</p>
                  <Link to="/news" className="news-link">{t('readMore')} →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <div className="form-card">
              <div className="form-header">
                <h3>✉️ {t('contactTitle')}</h3>
              </div>
              <div className="form-body">
                <form onSubmit={handleContactSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>👤 {t('nameLabel')}</label>
                      <input type="text" name="name" className="form-input" required placeholder="Ismingizni kiriting" />
                    </div>
                    <div className="form-group">
                      <label>📱 {t('phoneLabel')}</label>
                      <input type="tel" name="phone" className="form-input" required placeholder="+998 XX XXX XX XX" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>📧 {t('emailLabel')}</label>
                    <input type="email" name="email" className="form-input" placeholder="email@example.com" />
                  </div>

                  <div className="form-group">
                    <label>📝 {t('subjectLabel')}</label>
                    <select name="subject" className="form-select" required>
                      <option value="Qabul haqida ma'lumot">Qabul haqida ma'lumot</option>
                      <option value="O'quv dasturlari">O'quv dasturlari</option>
                      <option value="Talaba turar joyi">Talaba turar joyi</option>
                      <option value="To'lovlar haqida">To'lovlar haqida</option>
                      <option value="Boshqa savollar">Boshqa savollar</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>💬 {t('messageLabel')}</label>
                    <textarea name="message" className="form-textarea" required placeholder="Xabaringizni batafsil yozing..."></textarea>
                  </div>

                  <button type="submit" className="submit-btn">
                    ➡️ {t('sendMessage')}
                  </button>
                </form>
              </div>
            </div>

            <div className="info-cards">
              <div className="info-card">
                <div className="card-header">
                  <h3>📍 {t('addressTitle')}</h3>
                </div>
                <div className="card-body">
                  <p className="address-text">
                    <strong>Abu Rayhon Beruniy Universiteti</strong><br />
                    {contact.address || 'Kensoy, Qashqadaryo viloyati'}<br />
                    O'zbekiston
                  </p>
                  <a href="#" className="map-link">🗺️ Xaritada ko'rish</a>
                </div>
              </div>

              <div className="info-card">
                <div className="card-header">
                  <h3>📞 {t('phoneTitle')}</h3>
                </div>
                <div className="card-body">
                  <div className="phone-item">
                    <span>🏢 Qabulxona</span>
                    <span>{contact.phone || '+998 55 903 70 07'}</span>
                  </div>
                  <div className="phone-item">
                    <span>📋 Registrator</span>
                    <span>+998 95 246 70 07</span>
                  </div>
                  <div className="phone-item">
                    <span>📠 Fax</span>
                    <span>+998 95 240 70 07</span>
                  </div>
                </div>
              </div>

              <div className="info-card">
                <div className="card-header">
                  <h3>✉️ {t('contactMethods')}</h3>
                </div>
                <div className="card-body">
                  <div className="email-section">
                    <p><strong>📧 {t('email')}:</strong> 
                      <a href={`mailto:${contact.email || 'arburasmiy@gmail.com'}`} className="email-link">
                        {contact.email || 'arburasmiy@gmail.com'}
                      </a>
                    </p>
                  </div>
                  
                  <div className="social-section">
                    <p className="social-label">🌐 {t('socialNetworks')}</p>
                    <div className="social-links">
                      <a href="#" className="social-link social-fb" title="Facebook">
                        <svg viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      </a>
                      <a href="#" className="social-link social-insta" title="Instagram">
                        <svg viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;