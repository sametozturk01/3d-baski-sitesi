import { UploadCloud } from "lucide-react";
import { PHONE_NUMBER } from "../data/products";

export default function Hero() {
  const generalWaLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent("Merhaba, Ömer bey elimde bir parça var, fiyat alabilir miyim?")}`;

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Hayal Et, Biz Basalım</h1>
        <p>Profesyonel 3D baskı, modelleme ve boyama hizmetleri.</p>
        
        <a href={generalWaLink} target="_blank" rel="noreferrer" className="cta-button">
          <UploadCloud size={24} />
          <span>WhatsApp'tan Dosya Gönder</span>
        </a>
        <p className="small-note">.STL, .OBJ dosyaları veya Thingiverse linki kabul edilir.</p>
      </div>
    </section>
  );
}