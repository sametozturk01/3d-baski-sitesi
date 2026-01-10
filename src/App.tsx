import Hero from "./components/Hero";
import ServiceCard from "./components/ServiceCard";
import About from "./components/About"; 
import MarketplaceBar from "./components/MarketplaceBar";
import { MessageCircle, Package, ShoppingBag } from "lucide-react";
import { PHONE_NUMBER, services, TRENDYOL_LINK } from "./data/products";

function App() {
  return (
    <div className="app-container">
      {/* Navbar: 3 Parçalı Yapı (Sol - Orta - Sağ) */}
      <header className="navbar">
        <div className="navbar-content">
          
          {/* SOL: Artık burası da BUTON oldu */}
          <nav className="nav-left">
            <a href="#hizmetler" className="nav-btn services-btn">
              {/* İkon boyutu diğerleriyle aynı (18) yapıldı */}
              <Package size={18} /> 
              {/* Class ismi 'btn-text' yapıldı ki mobilde gizlensin */}
              <span className="btn-text">Hizmetler & Ürünler</span>
            </a>
          </nav>

          {/* ORTA: Logo */}
          <div className="logo-center">
            <a href="#" className="logo-link">
              <img src="/logo.png" alt="Aktaş 3D Logo" className="navbar-logo" />
            </a>
          </div>
          
          {/* SAĞ: İletişim ve Mağaza Butonları */}
          <div className="nav-right">
            
            {/* 1. EKSİK OLAN PARÇA: Trendyol Butonunu Buraya Ekledik */}
            <a href={TRENDYOL_LINK} target="_blank" rel="noreferrer" className="nav-btn trendyol-btn">
              <ShoppingBag size={18} />
              <span className="btn-text">Mağaza</span>
            </a>

            {/* 2. WhatsApp Butonu (Zaten vardı, class ekledik) */}
            <a href={`https://wa.me/${PHONE_NUMBER}`} target="_blank" rel="noreferrer" className="nav-btn whatsapp-btn">
              <MessageCircle size={18} />
              <span className="btn-text">İletişim</span>
            </a>

          </div>

        </div>
      </header>

      {/* Hero Alanı */}
      <Hero />

      {/* Biz Kimiz Bölümü */}
      <About />

      {/* Güven Bandı */}
      <MarketplaceBar />
      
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