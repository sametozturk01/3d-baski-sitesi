import { MessageCircle } from "lucide-react";
import { type Product, PHONE_NUMBER } from "../data/products";

interface ServiceCardProps {
  item: Product;
}

export default function ServiceCard({ item }: ServiceCardProps) {
  // WhatsApp linkini oluşturma
  const waLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(item.whatsappMessage)}`;

  return (
    <div className="card">
      <div className="card-image-container">
        <img src={item.image} alt={item.title} className="card-image" />
      </div>
      <div className="card-content">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {item.priceInfo && <span className="price-tag">{item.priceInfo}</span>}
        
        <a href={waLink} target="_blank" rel="noreferrer" className="card-btn">
          <MessageCircle size={18} />
          Fiyat / Bilgi Al
        </a>
      </div>
    </div>
  );
}