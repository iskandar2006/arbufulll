import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-logo">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-20MexYw3KbtbsH87olU0FOmP93uqdI.jpg" 
                alt="ARBU Logo" 
              />
              <span>ARBU</span>
            </div>
            <p className="footer-desc">
              Abu Rayhon Beruniy nomidagi Universitet - O'zbekistonning yetakchi oliy ta'lim muassasasi.
            </p>
          </div>
          
          <div className="footer-col">
            <h4>Universitet</h4>
            <ul>
              <li><a href="#about">Biz haqimizda</a></li>
              <li><a href="#programs">Yo'nalishlar</a></li>
              <li><a href="#faculty">Professor-o'qituvchilar</a></li>
              <li><a href="#news">Yangiliklar</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Talabalar uchun</h4>
            <ul>
              <li><a href="#admission">Qabul</a></li>
              <li><a href="#">Stipendiyalar</a></li>
              <li><a href="#">Kutubxona</a></li>
              <li><a href="#">Yotoqxona</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Bog'lanish</h4>
            <ul>
              <li>
                <span className="contact-icon">📍</span>
                Toshkent viliyati, Toshkent tumani,  Hasanboy, Kensoy MFY, Kensoy   ko'chasi, 15-uy       </li> 
              <li>
                <span className="contact-icon">📞</span>
                +998 71 123 45 67
              </li>
              <li>
                <span className="contact-icon">✉️</span>
                info@arbu.uz
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Abu Rayhon Beruniy Universiteti. Barcha huquqlar himoyalangan.</p>
          <div className="footer-social">
            <a href="#" className="social-link facebook" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="white">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="#" className="social-link instagram" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="white">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="social-link telegram" aria-label="Telegram">
              <svg viewBox="0 0 24 24" fill="white">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.158c-.174-.422-.494-.534-1.101-.534l-10.36.034c-.447.002-.85.185-1.112.482-.262.297-.396.697-.371 1.106.043.69.522 7.934.593 8.646.16 1.367.972 1.704 1.4 1.712.302.006.685-.136 1.056-.328l3.047-2.203 1.52 2.718c.283.506.872.858 1.403.858.097 0 .194-.009.29-.028.522-.105.872-.427 1.088-.938l3.773-9.043c.216-.518.26-.978.126-1.358zm-7.415 7.81l-.792 4.319-.674-2.192 1.466-2.127zm6.798-8.041l-4.677 11.56-.031.072-.014-.026-1.469-2.637 7.083-7.057c.164-.164.246-.212.321-.345l-1.213-1.607z"/>
              </svg>
            </a>
            <a href="#" className="social-link youtube" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="white">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
