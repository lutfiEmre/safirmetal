import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const defaultFaqs = [
  {
    title: "1. Safir hangi ürünleri üretmektedir?",
    content: "Safir, ağır metal ve karbür ürünleri başta olmak üzere, otomotiv, savunma ve havacılık sektörlerine yönelik çeşitli yüksek kaliteli endüstriyel çözümler sunmaktadır."
  },
  {
    title: "2. Ürünlerinizin dayanıklılığı nasıl garanti ediliyor?",
    content: "Tüm ürünlerimiz, uluslararası kalite standartlarına uygun olarak üretilmekte ve dayanıklılık testlerinden geçirilmektedir. Ayrıca, her ürün sektöre özel gereksinimlere uygun şekilde test edilmektedir."
  },
  {
    title: "3. Minimum sipariş miktarınız nedir?",
    content: "Minimum sipariş miktarı, ürün tipine ve özelleştirilmiş ihtiyaçlara göre değişiklik göstermektedir. Detaylı bilgi için bizimle iletişime geçebilirsiniz."
  },
  {
    title: "4. Sipariş teslim süreniz ne kadar?",
    content: "Sipariş teslim süresi, ürün türüne, özelleştirme gereksinimlerine ve miktara bağlı olarak değişiklik gösterebilir. Ancak genellikle teslimat süresi 10-20 iş günü arasında gerçekleşmektedir."
  }
];

export default function Questions() {
  const [openIndex, setOpenIndex] = useState(null);
  const [accordionData, setAccordionData] = useState(defaultFaqs);

  useEffect(() => {
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    try {
      const response = await axios.get(`${API_URL}/content/faqs`).catch(() => ({ data: { value: [] } }));
      if (response.data && response.data.value && response.data.value.length > 0) {
        setAccordionData(response.data.value);
      }
    } catch (error) {
      console.error('SSS yüklenemedi:', error);
    }
  };

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className=" w-[80%] mt-24 mx-auto flex flex-col gap-3   lg:flex-row items-left md:items-center">
      {/* Sağ taraf: Metin İçeriği */}
      <div className="w-full lg:w-1/2 self-start">
        <div className="flex items-center gap-2">
          {/* Resim */}
          <img src="https://pentasan.net/wp-content/uploads/2025/01/kalite.png" alt="Örnek Resim" className="w-10 h-10" />

          {/* Yazı */}
          <p className="text-lg font-semibold text-[#1e73be]">Sıkça Sorulan Herhangi Bir Sorunuz Var mı?</p>
        </div>

        <h2 className="text-3xl mb-8 font-semibold text-[#161921]">Safir Ürünleriyle Güvenilir Çözümler</h2>
        <div className="mt-2 flex font-md text-md text-[#646464]">
          Safir olarak, **ağır metal ve karbür üretimi** konusunda uzmanlaşmış bir firmayız. **Otomotiv, savunma ve havacılık sektörlerine yönelik** ihtiyaçlarınıza en kaliteli çözümleri sunarak, iş süreçlerinizi iyileştirmeyi hedefliyoruz. Yenilikçi ve yüksek performanslı ürünlerimizle sektör standartlarını yükseltirken, **dayanıklılık, hassasiyet ve güvenilirlik** konularında ödün vermiyoruz. Müşterilerimizin beklentilerini aşmak ve **kalıcı, sürdürülebilir çözümler üretmek** bizim önceliğimizdir. Siz de Safir'in üstün kalitesini deneyimlemek için bizimle iletişime geçin!
        </div>
      </div>
      <div className="relative w-full mt-12 lg:mt-0 lg:w-1/2 ">
        <div className="max-w-lg   space-y-2">
          {accordionData.map((item, index) => (
            <div key={index} className="  shadow-sm overflow-hidden">
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex justify-between items-center p-4 bg-[#f7f7f7] hover:bg-[#edeaea] transition"
              >
                <span className="font-semibold text-md text-black">{item.title}</span>
                <ChevronDown
                  className={`w-5 h-5 text-black transition-transform ${openIndex === index ? "rotate-180" : ""
                    }`}
                />
              </button>
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: openIndex === index ? "auto" : 0, opacity: openIndex === index ? 1 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden bg-[#f0f0f0]"
              >
                <p className="p-4 text-[#848484]">{item.content}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
