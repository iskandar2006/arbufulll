import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/news.css';

const News = () => {
  const { t } = useLanguage();
  const [news, setNews] = useState([
    {
      id: 1,
      title: "Abu Rayhon Beruniy Universitetiga Turkiyadagi \"TOP 1000 talik reytingi\"da yuqori o'rinда turuvchi Ege Universiteti tadqiqotchisi Islam Mamedov tashrif buyurdi",
      excerpt: "Bunday xalqaro uchrashuvlar Universitetda ilmiy muhitning rivojida muhim rol o'ynaydi.",
      content: `
        <p>Bugun Abu Rayhon Beruniy Universitetida Turkiyaning prestijli Ege Universiteti tadqiqotchisi Islam Mamedov tashrif buyurdi. Mamedov hozirda Turkiyaning yirik oliy o'quv yurtlaridan biri bo'lgan Ege Universitetida ilmiy faoliyat yuritib kelmoqda.</p>
        
        <h2>Xalqaro hamkorlik uchrashuvi</h2>
        <p>Uchrashuvda universitetimiz rektori, professor-o'qituvchilar hamda talabalar ishtirok etdi. Mamedov universitetimizda ilmiy tadqiqotlar rivoji, xalqaro hamkorlik va innovatsion loyihalar bo'yicha tajribasini ulashdi.</p>
        
        <p>Xalqaro hamkorlik masalalari bo'yicha suhbat davomida ikki tomonlama hamkorlik shartnomalari imzolash rejalashtirilganini aytdi. Bu esa universitetimizning xalqaro reytingda o'rin yuqorilashiga hissa qo'shadi.</p>
        
        <h2>Ilmiy laboratoriyalar bilan tanishuv</h2>
        <p>Uchrashuvdan so'ng Mamedov universitetimizning ilmiy laboratoriyalari bilan tanishib chiqdi va talabalar bilan ilmiy suhbat o'tkazdi. Talabalar bunday xalqaro uchrashuvlardan juda mamnun bo'lishini bildirdi.</p>
        
        <p>Bu tadbir universitetimizning xalqaro miqyosda tan olinishini yanada mustahkamladi va kelajakda ko'plab ilmiy hamkorliklar olib kelishi kutilmoqda.</p>
      `,
      date: "2025-10-12",
      image: "/img3/yangilik1.jpg",
      author: "ARBU Matbuot Xizmati"
    },
    {
      id: 2,
      title: "Yoshlarni oilaviy hayotga tayyorlash\" o'quv kurslari tashkil etilmoqda",
      excerpt: "O'quv kursida O'zbekiston Respublikasi IIV Akademiyasi Mayorlari Shermatova Nazokat Safarovna va Tursunova Ozoda Abdullayevnalar o'zlarining ma'ruzalari bilan ishtirok etishdi. Bu kabi o'quv kurslari tashkil etilishi davom etmoqda.",
      content: `
        <p>Abu Rayhon Beruniy Universiteti yoshlarni oilaviy hayotga tayyorlash bo'yicha maxsus o'quv kurslarini tashkil etishni boshladi. Bu kurslar yoshlar orasida oilaviy qadriyatlarni mustahkamlash, oilaviy muammolarni oldini olish va oilaviy barqarorlikni ta'minlash maqsadida tashkil etilmoqda.</p>
        
        <h2>Kursning ochilish marosimi</h2>
        <p>Kursning ochilish marosimi O'zbekiston Respublikasi IIV Akademiyasi Mayorlari Shermatova Nazokat Safarovna va Tursunova Ozoda Abdullayevnalar ishtirokida bo'lib o'tdi. Ular o'zlarining ma'ruzalari bilan ishtirok etishdi va kursning ahamiyati haqida fikr bildirdi.</p>
        
        <h2>Kurs dasturi</h2>
        <p>Kurs davomida yoshlar quyidagi mavzular bo'yicha chuqur bilimlar oladi:</p>
        <ul>
          <li>Oilaviy munosabatlarning mohiyati</li>
          <li>Oilaviy qadriyatlar</li>
          <li>Bolalar tarbiyasi</li>
          <li>Oilaviy moliyaviy savodxonlik</li>
          <li>Oilaviy muammolarni hal etish usullari</li>
        </ul>
        
        <h2>Rektorning fikri</h2>
        <p>Universitet rektori kurslarning mazkur yo'nalishdagi ahamiyati va ijtimoiy foydasi haqida gapirib o'tdi. Ushbu kurslar orqali yoshlarning oilaviy hayotga tayyorgarlik ko'rishida katta yordam berishini aytib o'tdi.</p>
        
        <p>Kurslarning davomiyligi 3 oydan iborat bo'lib, har hafta maxsus auditoriyalarda o'tkaziladi. Kursni tugatgan yoshlar sertifikat bilan taqdirlanadi.</p>
      `,
      date: "2025-10-15",
      image: "/img3/yangiliklar.jpg",
      author: "ARBU Tarbiyaviy Ishlar Bo'limi"
    },
    {
      id: 3,
      title: "Huquqshunoslik va ijtimoiy-iqtisodiy fanlar\" kafedrasi professor-o'qituvchisi N. Muxamedova tomonidan \"Davlat va huquq nazariyasi\" fanidan \"Davlat shakllari\" mavzusida ochiq dars o'tkazildi",
      excerpt: "Dars jarayonida talabalar davlat shakllarining mohiyati, ularning tarixiy shakllanishi hamda zamonaviy davlatlar tizimidagi o'rni haqida batafsil ma'lumotlarga ega bo'ldilar.",
      content: `
        <p>Abu Rayhon Beruniy Universitetining "Huquqshunoslik va ijtimoiy-iqtisodiy fanlar" kafedrasi professor-o'qituvchisi Nodira Muxamedova tomonidan "Davlat va huquq nazariyasi" fanidan "Davlat shakllari" mavzusida ochiq dars o'tkazildi.</p>
        
        <h2>Darsda qatnashuvchilar</h2>
        <p>Ochiq darsda huquqshunoslik yo'nalishi 2-kurs talabalari qatnashdi. Dars jarayonida talabalar davlat shakllarining mohiyati, ularning tarixiy shakllanishi hamda zamonaviy davlatlar tizimidagi o'rni haqida batafsil ma'lumotlarga ega bo'ldilar.</p>
        
        <h2>O'qitish metodikasi</h2>
        <p>Professor-o'qituvchi N. Muxamedova darsda interfaol o'qitish metodlaridan foydalangan holda talabalarning fikrlarini tinglab, ularning bilim darajasini aniqlab oldi. Shuningdek, darsda multimedia vositalaridan ham foydalangan holda mavzu yoritildi.</p>
        
        <h2>O'rganilgan mavzular</h2>
        <p>Dars davomida talabalar quyidagi mavzular bo'yicha chuqur tushunchaga ega bo'ldilar:</p>
        <ul>
          <li>Davlat shakllari (monarxiya, respublika)</li>
          <li>Monarxiya turlari (konstitutsion monarxiya, mutlaq monarxiya)</li>
          <li>Respublika turlari (prezident respublikasi, parlament respublikasi)</li>
          <li>Zamonaviy davlatlar tizimida ularning o'rni</li>
        </ul>
        
        <h2>Kafedra raisining bahosi</h2>
        <p>Ochiq darsdan keyin kafedra raisi tomonidan professor-o'qituvchining pedagogik mahorati yuqori darajada ekanligi ta'kidlandi va u uchun rahmat aytilganini bildirdi.</p>
      `,
      date: "2025-10-16",
      image: "/img3/yanbgilik.jpg",
      author: "ARBU O'quv Ishlari Bo'limi"
    }
  ]);

  return (
    <>
      <Navbar />
      
      {/* Breadcrumb Section */}
      <section className="breadcrumb-section">
        <img src="/img/univeritetOldi.jpg" alt="" />
        <div className="breadcrumb-content">
          <h1>{t('news')}</h1>
          <ul className="breadcrumb">
            <li><Link to="/">{t('home')}</Link></li>
            <li>{t('news')}</li>
          </ul>
        </div>
      </section>

      {/* News Header */}
      <section className="news-header">
        <div className="container">
          <h1 className="news-title">{t('allNews')}</h1>
          <p className="news-subtitle">{t('newsSubtitle')}</p>
        </div>
      </section>

      {/* News List */}
      <section className="news-list">
        <div className="container">
          <Link to="/" className="back-button">
            ← {t('backToHome')}
          </Link>
          <div className="news-grid">
            {news.map((item) => (
              <div className="news-detail-card" key={item.id}>
                <div className="news-detail-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="news-detail-content">
                  <div className="news-detail-date">
                    {new Date(item.date).toLocaleDateString('uz-UZ', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </div>
                  <h2 className="news-detail-title">{item.title}</h2>
                  <div 
                    className="news-detail-text" 
                    dangerouslySetInnerHTML={{ __html: item.content }} 
                  />
                  <div className="news-detail-meta">
                    <span className="news-detail-author">Muallif: {item.author}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default News;