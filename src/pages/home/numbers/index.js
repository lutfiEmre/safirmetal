import { useEffect, useRef, useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function Numbers() {
  const [stats, setStats] = useState([
    { value: "1.24k", label: "Başarılı Projeler" },
    { value: "1.24k", label: "Memnun Müşteri" },
    { value: "20+", label: "Uzman Ekip" },
    { value: "100%", label: "Kaliteli Ürünler" },
  ]);

  const [currentStats, setCurrentStats] = useState(
    stats.map((stat) => ({
      value: 0,
      label: stat.label,
      targetValue: stat.value,
      originalValue: stat.value,
    }))
  );

  const statsRef = useRef(null);

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    // Stats değiştiğinde currentStats'ı güncelle
    setCurrentStats(
      stats.map((stat) => ({
        value: 0,
        label: stat.label,
        targetValue: stat.value,
        originalValue: stat.value,
      }))
    );
  }, [stats]);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/content/stats`).catch(() => ({ 
        data: { 
          value: [
            { value: "1.24k", label: "Başarılı Projeler" },
            { value: "1.24k", label: "Memnun Müşteri" },
            { value: "20+", label: "Uzman Ekip" },
            { value: "100%", label: "Kaliteli Ürünler" }
          ]
        } 
      }));
      
      if (response.data && response.data.value && response.data.value.length > 0) {
        setStats(response.data.value);
      }
    } catch (error) {
      console.error('İstatistikler yüklenemedi:', error);
    }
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
                targetNum = parseFloat(targetValue.replace(/[^\d.-]/g, '')) * 1000;
              } else {
                targetNum = parseFloat(targetValue.replace(/[^\d.-]/g, ''));
              }

              // Adjust the interval based on the value type
              const interval = setInterval(() => {
                if (isPercentage || isPlus) {
                  count += targetNum / 100;
                  if (count >= targetNum) {
                    clearInterval(interval);
                    count = targetNum;
                    setCurrentStats((prevStats) => {
                      const updatedStats = [...prevStats];
                      updatedStats[index] = {
                        ...updatedStats[index],
                        value: targetValue,
                      };
                      return updatedStats;
                    });
                  }
                  setCurrentStats((prevStats) => {
                    const updatedStats = [...prevStats];
                    updatedStats[index] = {
                      ...updatedStats[index],
                      value: `${Math.round(count)}${isPercentage ? '%' : isPlus ? '+' : ''}`,
                    };
                    return updatedStats;
                  });
                } else {
                  count += targetNum / 100;
                  if (count >= targetNum) {
                    clearInterval(interval);
                    count = targetNum;
                  }
                  setCurrentStats((prevStats) => {
                    const updatedStats = [...prevStats];
                    updatedStats[index] = {
                      ...updatedStats[index],
                      value: `${(count / 1000).toFixed(1)}k`,
                    };
                    return updatedStats;
                  });
                }
              }, 15);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [stats]);

  return (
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
  );
}
