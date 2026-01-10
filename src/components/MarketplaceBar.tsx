import { ShoppingBag, Star, Truck } from "lucide-react";
import { TRENDYOL_LINK } from "../data/products";

export default function MarketplaceBar() {
  return (
    <section className="marketplace-bar">
      <div className="bar-content">
        <div className="bar-text">
          <h3>Hazır Ürünlerimizi Gördünüz mü?</h3>
          <p>Tüm koleksiyon figürler ve aksesuarlar <strong>Trendyol</strong> güvencesi ve ücretsiz kargo fırsatıyla.</p>
        </div>
        
        <a href={TRENDYOL_LINK} target="_blank" className="shop-now-btn">
          <ShoppingBag size={20} />
          Trendyol Mağazasına Git
        </a>
      </div>
      
      {/* Altına Güven İkonları */}
      <div className="trust-badges">
        <div className="badge">
          <Truck size={18} />
          <span>Hızlı Kargo</span>
        </div>
        <div className="badge">
          <Star size={18} />
          <span>Müşteri Memnuniyeti</span>
        </div>
        <div className="badge">
          <span>🛡️ Güvenli Ödeme</span>
        </div>
      </div>
    </section>
  );
}