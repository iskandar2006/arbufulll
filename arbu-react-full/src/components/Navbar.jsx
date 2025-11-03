import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <>
      <div className="top-info-bar">
        <div className="container">
          <div className="top-info-content">
            <div className="contact-info">
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <span> Toshkent viliyati, Toshkent tumani,  Hasanboy, Kensoy MFY, Kensoy   ko'chasi, 15-uy </span>
              </div>
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <span>+998 55 903 70 07</span>
              </div>
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <span>arburasmiy@gmail.com</span>
              </div>
            </div>
            <div className="social-links">
             
              <a href="#" className="social-link" aria-label="Telegram">
                <i className="fab fa-telegram"></i>
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <nav className="navbar" id="navbar">
        <div className="nav-container">
          <Link to="/" className="logo">
            <img 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-20MexYw3KbtbsH87olU0FOmP93uqdI.jpg" 
              alt="ARBU Logo" 
              className="logo-img" 
            />
            <div className="logo-text">
              <div className="logo-main">ARBU</div>
              <div className="logo-sub">Abu Rayhon Beruniy Universiteti</div>
            </div>
          </Link>
          
          <button 
            className="mobile-toggle" 
            id="mobileToggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`} id="navMenu">
            <Link to="/" className="nav-link">{t('home')}</Link>
            
            <div className="dropdown">
              <button className="nav-link dropdown-toggle">
                {t('about')}
                <svg className="chevron" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <div className="dropdown-menu">
                <Link to="/rektor">{t('rector')}</Link>
                <Link to="/about">{t('about')}</Link>
                <a href="#leadership">{t('programs')}</a>
                <a href="#history">Kafedralar</a>
                <a href="#history">Fakultet</a>
              </div>
            </div>
            
            <div className="dropdown">
              <button className="nav-link dropdown-toggle">
                Registrator ofisi
                <svg className="chevron" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <div className="dropdown-menu">
                <a href="#structure">To'lov-shartnomasini olish uchun onlayn ariza yuborish</a>
                <a href="#leadership">Qayta o'qish uchun onlayn ariza yuborish</a>
                <a href="#history">Oʻqish joyidan maʼlumotnoma olish</a>
                <a href="#history">Abituriyentni onlayn ro'yxatdan o'tkazish</a>
                <a href="#history">Talabalar turar joyiga joylashish uchun ariza yuborish</a>
                <a href="#history">Kontrakt, qayta o'qish, turar joyi toʻlov qo'llanmasi</a>
                <a href="#history">Talabalar o'qishini ko'chirish, qayta tiklash</a>
                <a href="#history">Texnikumni tugatganlarni oliy taʼlimga ariza yuborish</a>
              </div>
            </div>
            
            <div className="dropdown">
              <button className="nav-link dropdown-toggle">
                Axborot xizmatlari
                <svg className="chevron" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <div className="dropdown-menu">
                <a href="#about">Raqamli talim texnalogiyalari</a>
                <a href="#structure">Kutubhona</a>
                <a href="#leadership">Matbuot xizmatlari</a>
              </div>
            </div>
            
            <a href="#programs" className="nav-link">{t('programs')}</a>
            
            <div className="dropdown">
              <button className="nav-link dropdown-toggle">
                Qabul
                <svg className="chevron" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <div className="dropdown-menu">
                <a href="https://t.me/Qabul_ARBUbot">Telegram orqali ro'yhadan o'tish</a>
                <a href="https://arbu-edu.uz/">Sayt orqali Ro'yhadan o'tish</a>
                <Link to="/contact">{t('contact')}</Link>
              </div>
            </div>
            
            <Link to="/contact" className="nav-link">{t('contact')}</Link>
            
            {/* Language Selector */}
            <LanguageSelector />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;