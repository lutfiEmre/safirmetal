import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import one from "../../assets/img/one.png";
import two from "../../assets/img/two.png";
import three from "../../assets/img/three.png";
import MoreButton from "../../components/button";
import PageDetailCompnent from "../../components/pageDetailComponent";

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function About() {
  const stats = [
    { value: "1.24k", label: "Başarılı Projeler" },
    { value: "1.24k", label: "Memnun Müşteri" },
    { value: "20+", label: "Uzman Ekip" },
    { value: "100%", label: "Kaliteli Ürünler" },
  ];


  const [currentStats, setCurrentStats] = useState(
    stats.map((stat) => ({
      value: 0,
      label: stat.label,
      targetValue: stat.value,
      originalValue: stat.value, // Store original value
    }))
  );

  const statsRef = useRef(null); // Ref for stats section

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };

  // Animation logic to count numbers
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Start the counting animation when the section is in view
            stats.forEach((stat, index) => {
              const targetValue = stat.value;
              let count = 0;
              let isPercentage = targetValue.includes('%');
              let isPlus = targetValue.includes('+');
              let targetNum;

              if (targetValue.includes('k')) {
                targetNum = parseFloat(targetValue.replace(/[^\d.-]/g, '')) * 1000; // Convert 'k' to a number
              } else {
                targetNum = parseFloat(targetValue.replace(/[^\d.-]/g, ''));
              }

              // Adjust the interval based on the value type
              const interval = setInterval(() => {
                // Increase value over time for numbers with 'k'
                if (isPercentage || isPlus) {
                  // Handle percentage and plus values separately
                  count += targetNum / 100; // Use the target value (without symbols)
                  if (count >= targetNum) {
                    clearInterval(interval);
                    count = targetNum;
                    setCurrentStats((prevStats) => {
                      const updatedStats = [...prevStats];
                      updatedStats[index] = {
                        ...updatedStats[index],
                        value: targetValue, // Final value with symbols
                      };
                      return updatedStats;
                    });
                  }
                  setCurrentStats((prevStats) => {
                    const updatedStats = [...prevStats];
                    updatedStats[index] = {
                      ...updatedStats[index],
                      value: `${Math.round(count)}${isPercentage ? '%' : isPlus ? '+' : ''}`, // Append the symbols dynamically
                    };
                    return updatedStats;
                  });
                } else {
                  // For 'k' values, handle number increase
                  count += targetNum / 100; // Increase value over time
                  if (count >= targetNum) {
                    clearInterval(interval);
                    count = targetNum;
                  }
                  setCurrentStats((prevStats) => {
                    const updatedStats = [...prevStats];
                    updatedStats[index] = {
                      ...updatedStats[index],
                      value: `${(count / 1000).toFixed(1)}k`, // Format with "k"
                    };
                    return updatedStats;
                  });
                }
              }, 15); // The update interval for the animation speed
            });
            observer.disconnect(); // Stop observing after animation starts
          }
        });
      },
      { threshold: 0.5 } // Start animation when 50% of the section is in view
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current); // Cleanup observer on unmount
      }
    };
  }, []);


  const [isVisible, setIsVisible] = useState([false, false, false]);

  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 568);
  const [aboutImages, setAboutImages] = useState([
    "https://pentasan.net/wp-content/uploads/2025/01/1-1.png",
    "https://pentasan.net/wp-content/uploads/2025/01/2-1.png",
    "https://pentasan.net/wp-content/uploads/2025/01/3-1.png"
  ]);
  const [bannerImage, setBannerImage] = useState(`${process.env.PUBLIC_URL}/img/img/9.webp`);

  useEffect(() => {
    fetchAboutImages();
  }, []);

  const fetchAboutImages = async () => {
    try {
      const response = await axios.get(`${API_URL}/content/about-images`).catch(() => ({ data: { value: [] } }));
      if (response.data.value && response.data.value.length > 0) {
        const images = response.data.value
          .filter(url => url)
          .map(url => `${API_URL.replace('/api', '')}${url}`);
        if (images.length > 0) {
          setAboutImages(images);
        }
      }
    } catch (error) {
      console.error('Hakkımızda görselleri yüklenemedi:', error);
    }
  };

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
            }, index * 500); 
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


  const handleClick1 = () => {
    navigate("/contact");
  };

  return (
    <div>
      <PageDetailCompnent title="Hakkımızda" link="Home" subtitle="Hakkımızda" onClick={handleClick} />


      <div className="w-[80%] mt-24 mx-auto flex flex-col lg:flex-row gap-24">
        {/* Sol taraf: Görseller */}
        <div className="relative w-full lg:w-1/2">
          <img
            src={`${process.env.PUBLIC_URL}/img/img/12.jpg`}
            alt="Büyük Görsel"
            className="w-[100%]"
          />
        </div>

        {/* Sağ taraf: Metin İçeriği */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-2xl font-semibold text-[#00045f]">AĞIR METAL VE KARBÜR ÜRETİMİNDE TÜRKİYE’DEN DÜNYAYA UZANAN GÜÇLÜ BİR KÖPRÜ</h2>
          <p className="mt-2 text-md text-[#646478]">
            2009 yılında kurulan **Safir**, ağır metal ve karbür ürünleriyle sektöre güçlü bir giriş yapmış ve kısa sürede Türkiye'nin önde gelen firmaları arasında yer almayı başarmıştır. Kaliteli hizmet sunmayı ve müşteri memnuniyetini öncelikli ilke olarak benimseyen **Safir**, kuruluşundan itibaren sektörde fark yaratmayı hedeflemiştir.
            <br /><br />2011 yılında, ithal ürünlerin yerlileştirilmesi hedefi doğrultusunda, ağır metal ve karbür konseptinde çeşitli ürünleri Türkiye iç pazarına sunarak önemli bir adım atmıştır. Bu başarı, yerli üretim alanında yeni bir heyecan yaratmıştır.
            <br /><br />Ar-Ge çalışmaları sayesinde, 2012 yılında otomotiv sektöründe kullanılan özel karbürlerin üretimine de başlayan **Safir**, bu alanda lider olmayı hedeflemektedir. Global pazarda da güçlü bir konum elde etmek için sürekli yenilikçi ürünler geliştirmeye devam etmektedir.
          </p>

          <h2 className="text-lg font-semibold text-[#00045f] mt-2">DEĞERLERİMİZ VE KALİTE POLİTİKAMIZ</h2>
          <p className="mt-2 text-md text-[#646478]">
            Ağır metal ve karbür sektöründe Türkiye’nin en iyi hizmet sağlayıcısı olma hedefiyle çalışıyoruz. Dünya pazarında büyümeyi ve Türk üretiminin gücünü uluslararası arenada temsil etmeyi amaçlıyoruz. Ekibimizi sürekli eğiterek, sektörel yetkinliklerimizi en üst düzeye taşıyoruz.
          </p>
        </div>
      </div>

      <div ref={statsRef} className="w-full mx-auto flex py-12 flex-wrap justify-center md:justify-around bg-[#f7f7f7] mt-44">
        {currentStats.map((stat, index) => (
          <div key={index} className="flex relative flex-col items-center w-1/2 md:w-auto text-center mb-6 md:mb-0">
            <div className="px-6">
              <h2 className="text-4xl font-bold text-[#1e73be]">
                {stat.value}
              </h2>
              <p className="text-[#646464] font-semibold text-lg mt-2">{stat.label}</p>
            </div>
            {<div className="ml-48 absolute  h-16 w-px bg-[#e0e0e0]"></div>}
          </div>
        ))}
      </div>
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
                  src={aboutImages[0] || "https://pentasan.net/wp-content/uploads/2025/01/1-1.png"}
                  alt="Tasarım ve Malzeme Seçimi"
                  className="z-0 rounded-full w-42 h-42 p-1 mx-auto mb-4 border-2 border-[#2577c0]"
                  onError={(e) => {
                    e.target.src = "https://pentasan.net/wp-content/uploads/2025/01/1-1.png";
                  }}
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
                  src={aboutImages[1] || "https://pentasan.net/wp-content/uploads/2025/01/2-1.png"}
                  alt="Üretim ve Kalite Kontrol"
                  className="z-0 rounded-full w-42 h-42 p-1 mx-auto mb-4 border-2 border-[#2577c0]"
                  onError={(e) => {
                    e.target.src = "https://pentasan.net/wp-content/uploads/2025/01/2-1.png";
                  }}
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
                  src={aboutImages[2] || "https://pentasan.net/wp-content/uploads/2025/01/3-1.png"}
                  alt="Paketleme ve Teslimat"
                  className="z-0 rounded-full w-42 h-42 p-1 mx-auto mb-4 border-2 border-[#2577c0]"
                  onError={(e) => {
                    e.target.src = "https://pentasan.net/wp-content/uploads/2025/01/3-1.png";
                  }}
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
    src={bannerImage}
    alt="Hakkımızda Banner"
    className="absolute top-0 left-0 w-full h-full object-cover"
    onError={(e) => {
      e.target.src = `${process.env.PUBLIC_URL}/img/img/9.webp`;
    }}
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

export default About;
