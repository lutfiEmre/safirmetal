import { useNavigate } from "react-router-dom";
import MoreButton from "../../../components/button";
import { useEffect, useState } from "react";
import one from "../../../assets/img/one.png";
import two from "../../../assets/img/two.png";
import three from "../../../assets/img/three.png";

export default function ProductionStages() {
  const navigate = useNavigate();
  const handleClick1 = () => {
    navigate("/contact");
  };

  const [isVisible, setIsVisible] = useState([false, false, false]);  // Başlangıçta her şey görünür
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 568); // 768px altında küçük ekran olarak kabul edilir.

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 568);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (isSmallScreen) return; // Küçük ekranlarda efekt çalışmasın

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsVisible((prev) => {
                const newVisible = [...prev];
                newVisible[index] = true;
                return newVisible;
              });
            }, index * 500);  // Öğeler için sırasıyla 500ms gecikme
          }
        });
      },
      { threshold: 0.5 }
    );

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [isSmallScreen]);

  return (
    <div className="mt-36">
      <div className="relative w-full h-auto flex items-center justify-center text-white">
        <img
          src="https://pentasan.net/wp-content/uploads/2025/01/kalite-4.png"
          alt="Hakkımızda Banner"
          className="absolute top-0 left-0 w-full h-full object-cover brightness-75 opacity-50"
        />
        <div className="relative">
          <div className="py-12 px-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              {/* Resim */}
              <img
                src="https://pentasan.net/wp-content/uploads/2025/01/kalite.png"
                alt="Örnek Resim"
                className="w-10 h-10"
              />

              {/* Yazı */}
              <p className="text-lg font-semibold text-[#1e73be]">Nasıl İlerliyoruz ?</p>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Üretim Aşamaları</h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8">
              <div className={`p-6 max-w-sm relative fade-in ${isSmallScreen || isVisible[0] ? 'opacity-100 transition-opacity duration-1000' : 'opacity-0'}`}>
                <img
                  src={one}
                  alt="Üç simgesi"
                  className="absolute z-10 top-8 left-20 w-14 h-14 border-2 border-[#cde1f0] shadow-2xl bg-[#cde1f0] rounded-3xl p-2"
                />
                <img
                  src="https://pentasan.net/wp-content/uploads/2025/01/1-1.png"
                  alt="Tasarım ve Malzeme Seçimi"
                  className="z-0 rounded-full w-42 h-42 p-1 mx-auto mb-4 border-2 border-[#2577c0]"
                />
                <h3 className="text-xl font-bold text-[#015181] mb-4">Tasarım ve Malzeme Seçimi</h3>
                <p className="text-[#0f78cb]">Müşteri ihtiyaçlarına uygun tasarım yapılır, dayanıklı malzemeler seçilir.</p>
              </div>

              <div className={`p-6 max-w-sm relative fade-in ${isSmallScreen || isVisible[1] ? 'opacity-100 transition-opacity duration-1000' : 'opacity-0'}`}>
                <img
                  src={two}
                  alt="Üç simgesi"
                  className="absolute z-10 top-8 left-20 w-14 h-14 border-5 border-[#cde1f0] shadow-2xl bg-[#cde1f0] rounded-3xl p-2"
                />
                <img
                  src="https://pentasan.net/wp-content/uploads/2025/01/2-1.png"
                  alt="Üretim ve Kalite Kontrol"
                  className="z-0 rounded-full w-42 h-42 p-1 mx-auto mb-4 border-2 border-[#2577c0]"
                />
                <h3 className="text-xl font-bold text-[#015181] mb-4">Üretim ve Kalite Kontrol</h3>
                <p className="text-[#0f78cb]">Ürünler titizlikle üretilir, her aşamada kalite kontrol sağlanır.</p>
              </div>

              <div className={`p-6 max-w-sm relative fade-in ${isSmallScreen || isVisible[2] ? 'opacity-100 transition-opacity duration-1000' : 'opacity-0'}`}>
                <img
                  src={three}
                  alt="Üç simgesi"
                  className="absolute z-10 top-8 left-20 w-14 h-14 border-5 border-[#cde1f0] shadow-2xl bg-[#cde1f0] rounded-3xl p-2"
                />
                <img
                  src="https://pentasan.net/wp-content/uploads/2025/01/3-1.png"
                  alt="Paketleme ve Teslimat"
                  className="z-0 rounded-full w-42 h-42 p-1 mx-auto mb-4 border-2 border-[#2577c0]"
                />
                <h3 className="text-xl font-bold text-[#015181] mb-4">Paketleme ve Teslimat</h3>
                <p className="text-[#0f78cb]">Ürünler özenle paketlenir ve zamanında teslim edilir.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative w-full h-[400px] flex items-center justify-center text-white">
  {/* Background Image */}
  <img
    src={`${process.env.PUBLIC_URL}/img/img/9.webp`}
    alt="Hakkımızda Banner"
    className="absolute top-0 left-0 w-full h-full object-cover"
  />

  {/* Black Overlay */}
  <div className="absolute inset-0 bg-[#1e2946cc] bg-opacity-80"></div>

  {/* Foreground Content */}
  <div className="relative z-10 text-center">
    <div className="text-4xl font-bold w-full">Hemen İletişime Geç!</div>
    <MoreButton
      className="text-center w-full mt-4 text-xl font-bold py-1"
      text="Bize Ulaşın"
      onClick={handleClick1}
    />
  </div>
</div>
    </div>
  );
}
