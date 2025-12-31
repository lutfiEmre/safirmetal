import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function Services() {
  const [texts, setTexts] = useState([
    {
      subtitle: "Kalite ve Güven",
      description: "Yüksek performanslı, dayanıklı ürünlerimizle sektörün ihtiyaçlarını karşılıyoruz.",
    },
    {
      subtitle: "Teknoloji ve Yenilik",
      description: "Ar-Ge yatırımlarımız sayesinde, en yeni üretim teknolojilerini kullanarak verimli ve yüksek hassasiyetli çözümler sunuyoruz.",
    },
  ]);
  
  const [images, setImages] = useState({
    main: `${process.env.PUBLIC_URL}/img/img/15.jpg`,
    small: `${process.env.PUBLIC_URL}/img/img/img3.avif`
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const servicesRes = await axios.get(`${API_URL}/content/services`).catch(() => ({ data: { value: [] } }));
      const mainImgRes = await axios.get(`${API_URL}/content/services-main-image`).catch(() => ({ data: { value: '' } }));
      const smallImgRes = await axios.get(`${API_URL}/content/services-small-image`).catch(() => ({ data: { value: '' } }));
      
      if (servicesRes.data && servicesRes.data.value && servicesRes.data.value.length > 0) {
        setTexts(servicesRes.data.value);
      }
      
      if (mainImgRes.data?.value) {
        setImages(prev => ({ ...prev, main: `${API_URL.replace('/api', '')}${mainImgRes.data.value}` }));
      }
      if (smallImgRes.data?.value) {
        setImages(prev => ({ ...prev, small: `${API_URL.replace('/api', '')}${smallImgRes.data.value}` }));
      }
    } catch (error) {
      console.error('Hizmetler yüklenemedi:', error);
    }
  };

  return (
    <div className=" w-[80%] max-w-7xl mt-24 mx-auto flex flex-col md:flex-row items-center gap-6">
      {/* Sol Taraf: Metin İçeriği */}
      <div className="w-full lg:w-1/2 self-start">
        <div className="flex items-center gap-2">
          <img
            src="https://pentasan.net/wp-content/uploads/2025/01/kalite.png"
            alt="Örnek Resim"
            className="w-10 h-10"
          />
          <p className="text-lg font-semibold text-[#1e73be]">Safir</p>
        </div>

        <h2 className="text-2xl md:text-3xl font-semibold text-[#161921] mt-2">
          Neden Hizmetlerimizi Seçmelisiniz?
        </h2>
        <p className="mt-2 text-md text-[#646464]">
          Safir olarak, **ağır metal ve karbür üretiminde** müşteri odaklı ve yenilikçi çözümler sunuyoruz. Bizi tercih etmeniz için öne çıkan nedenler:
        </p>

        {/* İçerik Kartları */}
        {texts.map((text, i) => (
          <div
            key={i}
            className="w-full md:w-[70%] bg-[#f7f7f7] p-4 mt-4 rounded-lg shadow-sm"
          >
            <div className="flex items-center gap-2 pb-2">
              <img
                src="https://pentasan.net/wp-content/uploads/2025/01/kalite.png"
                alt="Örnek Resim"
                className="w-7 h-7"
              />
              <p className="text-lg font-semibold">{text.subtitle}</p>
            </div>
            <p>
              {text.description}
            </p>
          </div>
        ))}
      </div>

      {/* Sağ Taraf: Görseller */}
      <div className="relative w-full lg:w-1/2 flex justify-center md:justify-end">
        <img
          src={images.main}
          alt="Büyük Görsel"
          className="w-full md:w-[85%] h-auto "
        />

        {/* Küçük Görsel */}
        <div className="absolute bottom-[-15%] left-[0%] md:left-[15%] w-[30%] md:w-[25%]">
          <img
            src={images.small}
            alt="Küçük Görsel"
            className="w-full h-auto border-4 border-gray "
          />
        </div>

        {/* Üretim Hattı Kutusu */}
        <div className="absolute bg-white bottom-[-15%] left-[30%] md:left-[40%]  w-[30%] md:w-[20%] h-[25%] md:h-[50%] text-center flex flex-col items-center justify-center  p-2">
          <p className="text-[#1e73be] font-bold text-3xl md:text-xl lg:text-4xl">7/24</p>
          <p className="text-[#646464] font-semibold text-sm md:text-base">
            Üretim Hattı
          </p>
        </div>
      </div>
    </div>
  );
}
