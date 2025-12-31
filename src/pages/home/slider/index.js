import { useEffect, useRef, useState } from "react";
import axios from "axios";
import logoFirma1 from "../../../assets/img/1.png";
import logoFirma2 from "../../../assets/img/2.png";
import logoFirma3 from "../../../assets/img/3.png";
import logoFirma4 from "../../../assets/img/4.png";

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const defaultLogos = [
  { src: logoFirma1, alt: "Logo Firma 1" },
  { src: logoFirma2, alt: "Logo Firma 2" },
  { src: logoFirma3, alt: "Logo Firma 3" },
  { src: logoFirma4, alt: "Logo Firma 4" },
];

export default function Slider() {
  const [offset, setOffset] = useState(0);
  const [logos, setLogos] = useState(defaultLogos);
  const containerRef = useRef(null);
  const logoWidth = 120;

  useEffect(() => {
    fetchPartnerLogos();
  }, []);

  const fetchPartnerLogos = async () => {
    try {
      const response = await axios.get(`${API_URL}/content/partner-logos`).catch(() => ({ data: { value: [] } }));
      if (response.data.value && response.data.value.length > 0) {
        const apiLogos = response.data.value
          .filter(url => url) // Boş olmayanları filtrele
          .map((url, index) => ({
            src: `${API_URL.replace('/api', '')}${url}`,
            alt: `Partner Logo ${index + 1}`
          }));
        if (apiLogos.length > 0) {
          setLogos(apiLogos);
        }
      }
    } catch (error) {
      console.error('Partner logoları yüklenemedi:', error);
    }
  };

  const totalWidth = logos.length * logoWidth;

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prevOffset) => (prevOffset - 2) % totalWidth);
    }, 20);
    return () => clearInterval(interval);
  }, [totalWidth]);

  return (
    <div className="flex flex-col md:flex-row items-center w-full py-8 text-white">
      <div className="w-full md:w-1/3 bg-[#1e73be] p-6 md:p-8 text-center md:text-left">
        <h3 className="text-sm md:text-md font-bold">GÜVENİLİR ORTAKLARIMIZ</h3>
        <p className="text-sm md:text-lg font-semibold">
          Safir olarak, farklı sektörlerdeki lider markalarla iş birliği yapmaktan gurur duyuyoruz.
        </p>
      </div>
      <div className="w-full md:mt-0 mt-4 md:w-2/3 flex h-24 md:h-32 items-center overflow-hidden relative">
        <div
          ref={containerRef}
          className="flex gap-12 md:gap-32"
          style={{ transform: `translateX(${offset}px)`, transition: "none" }}
        >
           {logos.map((logo, idx) => (
        <div key={idx} className="logo-item">
          <img src={logo.src} alt={logo.alt} style={{ maxWidth: "100%", height: "auto" }} />
        </div>
      ))}
        </div>
      </div>
    </div>
  );
}
