import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import Slider from "./slider";
import About from "./hakkimizda";
import Urunler from "./ürünler";
import Services from "./services";
import Numbers from "./numbers";
import Teams from "./teams";
import Questions from "./questions";
import ProductionStages from "./productionStages";
import News from "./news";

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animateText, setAnimateText] = useState(false);
  const [overlayOpacity, setOverlayOpacity] = useState(0.6);
  const [carouselImages, setCarouselImages] = useState([]);
  const [texts, setTexts] = useState([
    {
      title: "üretimde mükemmellik",
      subtitle: "SAFİR İLE ÜRETİMİNİZE DEĞER KATIN   ",
      description:
        "Dünya standartlarında ağır metal ve karbür üretimiyle sektörünüzde fark yaratın. Safir'in yenilikçi çözümleriyle dayanıklılığı en üst seviyeye çıkarın.",
    },
    {
      title: "dayanıklı çözümler  ",
      subtitle: "AĞIR METAL ÜRETİMİNDE GÜVENİLİRLİK",
      description:
        "Şirketimiz, endüstriyel üretim süreçleriniz için yüksek dayanıklılığa sahip ağır metal ve karbür çözümleri sunar.Güç ve kaliteyi bir araya getiriyoruz.",
    },
  ]);

  useEffect(() => {
    fetchCarouselData();
  }, []);

  const fetchCarouselData = async () => {
    try {
      const imagesRes = await axios.get(`${API_URL}/content/carousel-images`).catch(() => ({ data: { value: [] } }));
      const textsRes = await axios.get(`${API_URL}/content/carousel-texts`).catch(() => ({ 
        data: { 
          value: [
            {
              title: "üretimde mükemmellik",
              subtitle: "SAFİR İLE ÜRETİMİNİZE DEĞER KATIN   ",
              description: "Dünya standartlarında ağır metal ve karbür üretimiyle sektörünüzde fark yaratın. Safir'in yenilikçi çözümleriyle dayanıklılığı en üst seviyeye çıkarın.",
            },
            {
              title: "dayanıklı çözümler  ",
              subtitle: "AĞIR METAL ÜRETİMİNDE GÜVENİLİRLİK",
              description: "Şirketimiz, endüstriyel üretim süreçleriniz için yüksek dayanıklılığa sahip ağır metal ve karbür çözümleri sunar.Güç ve kaliteyi bir araya getiriyoruz.",
            },
          ]
        } 
      }));
      
      const imgs = imagesRes.data.value;
      if (Array.isArray(imgs) && imgs.length > 0) {
        setCarouselImages(imgs);
      } else if (typeof imgs === 'string' && imgs.trim() !== '') {
        setCarouselImages([imgs.trim()]);
      } else {
        setCarouselImages([
          '/img/img/1.jpg',
          '/img/img/2.jpg'
        ]);
      }
      if (textsRes.data.value && textsRes.data.value.length > 0) {
        setTexts(textsRes.data.value);
      }
    } catch (error) {
      console.error('Carousel verileri yüklenemedi:', error);
    }
  };

  useEffect(() => {
    setAnimateText(true);
    const timer = setTimeout(() => setAnimateText(true), 100);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = 400;
      const newOpacity = Math.min(0.6 + (scrollY / maxScroll) * 0.8, 1);
      setOverlayOpacity(newOpacity);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNext = () => {
    setAnimateText(false);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
      setAnimateText(true);
    }, 300);
  };

  const handlePrevious = () => {
    setAnimateText(false);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + texts.length) % texts.length);
      setAnimateText(true);
    }, 300);
  };

  const renderAnimatedText = (text) => {
    return text.split("").map((char, index) => (
      <span
        key={index}
        className={`inline-block transition-all duration-700 ease-in-out transform ${
          animateText ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
        }`}
        style={{ transitionDelay: `${index * 30}ms` }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  const renderAnimatedText1 = (text) => {
    return text.split("").map((char, index) => (
      <span
        key={index}
        className={`inline-block transition-all duration-700 ease-in-out transform ${
          animateText ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
        }`}
        style={{ transitionDelay: `${index * 10}ms` }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <div className="text-black">
      <div>
        <motion.div
          className="h-screen flex items-center justify-center relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 2 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          style={{
            backgroundImage: (() => {
              if (carouselImages.length === 0 || !carouselImages[currentIndex]) {
                return `url(${process.env.PUBLIC_URL}/img/img/16.jpg)`;
              }
              const url = carouselImages[currentIndex];
              const resolved = url.startsWith('http')
                ? url
                : url.startsWith('/img')
                  ? `${process.env.PUBLIC_URL}${url}`
                  : `${API_URL.replace('/api', '')}${url}`;
              return `url(${resolved})`;
            })(),
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-[#132438] z-30 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: overlayOpacity, pointerEvents: "none" }}
          ></div>

          {/* Yazılar ve butonlar */}
          <div className="absolute z-40 text-white text-center px-12 w-[80%] md:px-0">
            <motion.h1
              className="font-medium text-[#1e73be] text-center flex items-center justify-center space-x-1 md:text-2xl text-md sm:text-3xl mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }} // Geçiş süresi burada ayarlanabilir
            >
              {renderAnimatedText(texts[currentIndex].title)}
            </motion.h1>

            <motion.h4
              className="font-extrabold text-center md:text-3xl lg:text-4xl text-xl sm:text-2xl text-md mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }} // Geçiş süresi burada ayarlanabilir
            >
              {renderAnimatedText(texts[currentIndex].subtitle)}
            </motion.h4>

            <motion.p
              className="font-normal text-center md:text-lg text-sm sm:text-lg mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }} // Geçiş süresi burada ayarlanabilir
            >
              {renderAnimatedText1(texts[currentIndex].description)}
            </motion.p>
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="next-button absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 hover:bg-gray-300 hover:bg-opacity-30 bg-gray-400 bg-opacity-10 text-white p-3 rounded-xl shadow-md transition-all duration-1500 ease-in-out z-40"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="md:h-6 md:w-6 h-4 w-4 relative z-10"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Previous Button */}
          <button
            onClick={handlePrevious}
            className="prev-button absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 hover:bg-gray-300 hover:bg-opacity-30 bg-gray-400 bg-opacity-10 text-white p-3 rounded-xl shadow-md transition-all duration-1500 ease-in-out z-40"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="md:h-6 md:w-6 h-4 w-4 relative z-10"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        </motion.div>

        <div className="flex flex-wrap justify-center w-full">
          <div className="w-full ">
            <Slider/>
            <About/>
            {/* <Urunler/> */}
            <Services/>
            <Numbers/>
            {/* <Teams/> */}
            <Questions/>
            <ProductionStages/>
            <News/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
