export interface Product {
  id: number;
  title: string;
  description: string;
  image: string; // Resim yolu veya URL
  priceInfo?: string; // Opsiyonel fiyat bilgisi
  whatsappMessage: string; // Bu ürün için özel mesaj
  trendyolLink?: string;

}

export const PHONE_NUMBER = "905349618911"; 
export const TRENDYOL_LINK = "https://ty.gl/ql114agq9s6qr";

export const services: Product[] = [
  {
    id: 1,
    title: "FDM Baskı (Standart)",
    description: "PLA, PETG veya ABS ile dayanıklı baskılar. 0.1mm - 0.3mm hassasiyet.",
    image: "/fdm-baski.png",
    whatsappMessage: "Merhaba, FDM baskı hizmeti için fiyat almak istiyorum. Dosyam ekte/linktedir.",
  },
  {
    id: 2,
    title: "SLA Reçine Baskı",
    description: "Figürler ve takılar için ultra yüksek detaylı reçine baskı.",
    image: "/sla-baski.png",
    whatsappMessage: "Merhaba, detaylı reçine (SLA) baskı yaptırmak istiyorum.",
  },
  {
    id: 3,
    title: "Profesyonel Boyama",
    description: "Ham baskılarınızı akrilik ve airbrush teknikleriyle canlandırıyoruz.",
    image: "/boyama.png",
    whatsappMessage: "Merhaba, elimdeki bir modelin boyanması için fiyat alabilir miyim?",
  },
  {
    id: 4,
    title: "Groot Saksı (Hazır Ürün)",
    description: "15cm boyunda, boyanmış veya ham halde Groot saksı.",
    image: "/groot.png",
    priceInfo: "250 TL'den başlıyan fiyatlarla",
    whatsappMessage: "Merhaba, Groot saksı siparişi vermek istiyorum.",
    trendyolLink: "https://ty.gl/ql114agq9s6qr"
  }
];

