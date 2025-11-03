import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Rektor from './pages/Rektor';
import News from './pages/News';
import Navbar from './components/Navbar';
import './styles/App.css';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/rektor" element={<Rektor />} />
          <Route path="/news" element={<News />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;