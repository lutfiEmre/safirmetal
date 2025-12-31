import { useLocation, useNavigate } from "react-router-dom";
import PageDetailCompnent from "../../components/pageDetailComponent";
import { useDispatch } from "react-redux";
import { selectProduct } from "../../store";
import { useEffect, useState } from "react";
import MoreButton from "../../components/button";
import { Tag, User } from "lucide-react";


export const news = [
  {
    id: 1, 
    src: [
      "https://pentasan.net/wp-content/uploads/2025/01/1-1.png", 
      "https://pentasan.net/wp-content/uploads/2025/01/3-1.png"
    ], 
    title: "Ağır Metal ve Karbür Üretiminde Yerlileştirmenin Önemi ve Türkiye’nin Yükselen Gücü", 
    subTitle: "Ağır metal sektörü, ülkelerin ekonomik kalkınmasında ve endüstriyel bağımsızlığında kritik bir rol oynamaktadır.", 
    tags: ["Industry", "Automotive"]
  },
  {
    id: 2, 
    src: [
      "https://themeholy.com/wordpress/plumer/wp-content/uploads/2023/04/blog-s-1-2-1.jpg", 
      "https://themeholy.com/wordpress/plumer/wp-content/uploads/2023/04/blog-s-1-3-1.jpg"
    ], 
    title: "Otomotiv Sektöründe Karbürün Hayati Rolü ve SAFİR Çözümleri", 
    subTitle: "Otomotiv sektörü, yüksek hassasiyet ve dayanıklılık gerektiren üretim süreçleriyle dikkat çeker.", 
    tags: ["Automotive", "Technology"]
  },
  {
    id: 3, 
    src: [
      "https://pentasan.net/wp-content/uploads/2025/01/3-1.png", 
      "https://pentasan.net/wp-content/uploads/2025/01/1-1.png"
    ], 
    title: "Sürdürülebilir Üretim: Karbür ve Ağır Metal Üretiminde Çevre Dostu Yöntemler", 
    subTitle: "Ağır metal üretimi, doğal kaynakları en verimli şekilde kullanma sorumluluğuna sahiptir.", 
    tags: ["Sustainability", "Manufacturing"]
  }
];



const tagsList = ["Sustainability", "Manufacturing", "Automotive", "Technology", "Industry"];

export const cards = [
  { id: 1, src: ["https://pentasan.net/wp-content/uploads/2025/01/1-1.png", "https://pentasan.net/wp-content/uploads/2025/01/3-1.png",], title: "Ağır Metal ve Karbür Üretiminde Yerlileştirmenin Önemi ve Türkiye’nin Yükselen Gücü" ,tags: ["Industry", "Automotive"] },
  { id: 2, src: ["https://pentasan.net/wp-content/uploads/2025/01/2-1.png", "https://pentasan.net/wp-content/uploads/2025/01/3-1.png",], title: "Otomotiv Sektöründe Karbürün Hayati Rolü ve SAFİR Çözümleri", tags: ["Sustainability", "Manufacturing"]  },
  { id: 3, src: ["https://pentasan.net/wp-content/uploads/2025/01/3-1.png", "https://pentasan.net/wp-content/uploads/2025/01/3-1.png",], title: "Sürdürülebilir Üretim: Karbür ve Ağır Metal Üretiminde Çevre Dostu Yöntemler", tags: ["Sustainability", "Manufacturing"] }
]

function News() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedTag, setSelectedTag] = useState(null);
  const handleClick = () => {
    navigate("/");
  };

  const dispatch = useDispatch();

  const handleProductClick = (product) => {
    dispatch(selectProduct(product));
    navigate(`/projects/${product.id}`);
  };

  const prevImage = (id) => {
    setNews(prevState => {
      const updatedNews = prevState.map(item => {
        if (item.id === id) {
          return {
            ...item,
            currentImage: item.currentImage === 0 ? item.src.length - 1 : item.currentImage - 1,
          };
        }
        return item;
      });
      return updatedNews;
    });
  };

  const nextImage = (id) => {
    setNews(prevState => {
      const updatedNews = prevState.map(item => {
        if (item.id === id) {
          return {
            ...item,
            currentImage: item.currentImage === item.src.length - 1 ? 0 : item.currentImage + 1,
          };
        }
        return item;
      });
      return updatedNews;
    });
  };

  const [newsData, setNews] = useState(news.map(item => ({
    ...item,
    currentImage: 0
  })));
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const tagFromURL = queryParams.get("tag");
    if (tagFromURL && tagsList.includes(tagFromURL)) {
      setSelectedTag(tagFromURL);
    }
  }, [location.search]);
  const filteredNews = selectedTag ? newsData.filter(item => item.tags.includes(selectedTag)) : newsData;




  return (
    <div className="mb-12">
      <PageDetailCompnent title="Latest News" link="Home" subtitle="Blog" onClick={handleClick} />
      <div className="w-[90%] mt-24 mx-auto flex flex-col lg:flex-row gap-12">
        {/* Sol taraf: Görseller */}
        <div className="relative w-full lg:w-1/3">
          <div className="w-full bg-[#f7f7f7] p-4 rounded-lg">
            <div className="text-black text-xl font-bold py-3 border-b-2">Son Gönderiler</div>
            {cards.map((card) => (
              <div
                key={card.id}
                onClick={() => handleProductClick(card)}
                className="flex items-start space-x-4 p-4 bg-[#f7f7f7] cursor-pointer group w-full hover:bg-gray-200 transition"
              >
                <div className="relative w-[50%] md:w-[40%] lg:w-[60%] overflow-hidden">
                  <img
                    src={card.src[0]}
                    alt={card.title}
                    className="w-full h-auto object-cover rounded-md"
                  />
                </div>

                <div className="flex flex-col w-[50%] md:w-[60%]">
                  <h2 className="text-md font-semibold text-[#161921] group-hover:text-[#4173be] leading-tight">
                    {card.title}
                  </h2>
                  <div className="flex items-center text-gray-500 text-xs mt-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-[#4173be]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M7 10h5v5H7v-5z"></path>
                      <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10z"></path>
                    </svg>
                    <span>Nis 05 2023</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Etiketler */}
          <div className="w-full bg-[#f7f7f7] p-4 mt-6 rounded-lg">
            <div className="text-black text-xl font-bold py-3 border-b-2">Kategoriler</div>
            <div className="flex flex-wrap gap-2 mt-2">
              {tagsList.map((tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    setSelectedTag(tag);
                    navigate(`/projects?tag=${tag}`);
                  }}
                  className="bg-[#feffff] hover:bg-[#1e73be] hover:text-white px-4 py-2 text-sm font-semibold transition rounded-md"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sağ taraf: Metin İçeriği */}
        <div className="w-full lg:w-2/3">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredNews.length > 0 ? (
              filteredNews.map((item) => (
                <div className="max-w-full w-full md:max-w-sm bg-white shadow-lg rounded-lg overflow-hidden" key={item.id}>
                  <div className="relative">
                    <img
                      src={item.src[item.currentImage]}
                      alt={item.title}
                      className="w-full h-48 object-cover transition-all duration-500 ease-in-out"
                    />
                    <button
                      onClick={() => prevImage(item.id)}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"
                    >
                      ❮
                    </button>
                    <button
                      onClick={() => nextImage(item.id)}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"
                    >
                      ❯
                    </button>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center text-gray-600 text-xs font-semibold mb-2">
                      <User className="w-4 h-4 mr-2 text-[#1e73be]" /> <span>By Kurumsalio</span>
                      <Tag className="w-4 h-4 mx-2 text-[#1e73be]" /> <span>Pentasan</span>
                    </div>
                    <h2 className="text-lg font-bold text-gray-800 hover:text-[#1e73be] transition">
                      {item.title}
                    </h2>
                    <p className="text-sm text-gray-600 mt-2">{item.subTitle}</p>
                    <MoreButton className="mt-3" text="Devamını Oku" onClick={() => handleProductClick(item)} />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center w-full text-lg">Seçilen etiket için içerik bulunamadı.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default News;
