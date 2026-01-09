import { Cpu, Award, Users } from "lucide-react";

export default function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        
        {/* SOL TARAf: Görsel */}
        <div className="about-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop" 
            alt="3D Baskı Atölyesi" 
            className="about-image" 
          />
          {/* Görselin üzerindeki süs kutusu */}
          <div className="experience-badge">
            <span className="exp-number">5+</span>
            <span className="exp-text">Yıl Tecrübe</span>
          </div>
        </div>

        {/* SAĞ TARAF: Yazı ve İstatistikler */}
        <div className="about-content">
          <h2 className="about-title">Teknoloji ve Sanatı <br/><span className="highlight">Buluşturuyoruz</span></h2>
          <p className="about-desc">
            Aktaş Print & Design olarak, hayallerinizi 3 boyutlu gerçeğe dönüştürüyoruz. 
            Son teknoloji yazıcılarımız ve mühendislik hassasiyetimizle, ister tek bir prototip 
            ister seri üretim olsun, her projeye aynı özeni gösteriyoruz.
          </p>

          <div className="stats-grid">
            <div className="stat-card">
              <Cpu className="stat-icon" size={24} />
              <div>
                <h4>Yüksek Hassasiyet</h4>
                <p>0.05mm Detay</p>
              </div>
            </div>
            
            <div className="stat-card">
              <Users className="stat-icon" size={24} />
              <div>
                <h4>Mutlu Müşteri</h4>
                <p>500+ Referans</p>
              </div>
            </div>
            
            <div className="stat-card">
              <Award className="stat-icon" size={24} />
              <div>
                <h4>Premium Kalite</h4>
                <p>1. Sınıf Malzeme</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}