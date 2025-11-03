import { useLanguage } from '../contexts/LanguageContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/about.css';
import { Link } from 'react-router-dom';

const About = () => {
  const { t } = useLanguage();

  return (
    <>
      <Navbar />
      
      {/* Breadcrumb Section */}
      <section className="breadcrumb-section">
        <img src="/img/univeritetOldi.jpg" alt="" />
        <div className="breadcrumb-content">
          <h1>{t('about')}</h1>
          <ul className="breadcrumb">
            <li><Link to="/">{t('home')}</Link></li>
            <li>{t('about')}</li>
          </ul>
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

      <Footer />
    </>
  );
};

export default About;