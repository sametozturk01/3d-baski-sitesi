import Hero from "./components/Hero";
import ServiceCard from "./components/ServiceCard";
// YENİ: About bileşenini buraya import ettik
import About from "./components/About"; 
import { MessageCircle, Package } from "lucide-react";
import { PHONE_NUMBER, services } from "./data/products";

function App() {
  return (
    <div className="app-container">
      {/* Navbar: 3 Parçalı Yapı (Sol - Orta - Sağ) */}
      <header className="navbar">
        <div className="navbar-content">
          
          {/* SOL: Menü Linkleri */}
          <nav className="nav-left">
            <a href="#hizmetler" className="text-link">
              {/* Mobilde görünecek ikon */}
              <Package className="link-icon" size={24} />
              {/* Masaüstünde görünecek yazı */}
              <span className="link-text">Hizmetler & Ürünler</span>
            </a>
          </nav>

          {/* ORTA: Logo */}
          <div className="logo-center">
            <a href="#" className="logo-link">
              <img src="/logo.png" alt="Aktaş 3D Logo" className="navbar-logo" />
            </a>
          </div>
          
          {/* SAĞ: İletişim Butonu */}
          <div className="nav-right">
            <a href={`https://wa.me/${PHONE_NUMBER}`} target="_blank" rel="noreferrer" className="nav-btn">
              <MessageCircle size={18} />
              <span className="btn-text">İletişim</span>
            </a>
          </div>

        </div>
      </header>

      {/* Hero Alanı */}
      <Hero />

      {/* YENİ: Biz Kimiz Bölümü Buraya Eklendi */}
      <About />

      {/* Hizmetler Grid */}
      <main className="main-content" id="hizmetler">
        <h2 className="section-title">Neler Yapıyoruz?</h2>
        <div className="grid-container">
          {services.map((service) => (
            <ServiceCard key={service.id} item={service} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 Aktaş Print & Design. Tüm hakları saklıdır.</p>
        <p className="credit">
          Development by <a href="https://ozturksoft.net" target="_blank" rel="noreferrer">Ozturksoft</a>
        </p>
      </footer>
    </div>
  );
}

export default App;