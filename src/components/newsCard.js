import { Tag, User } from "lucide-react";
import { useEffect, useState } from "react";
import MoreButton from "./button";


function NewsCard({images,handleClick,title,subTitle}){
    const [currentImage, setCurrentImage] = useState(0);
    
      const prevImage = () => {
        setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      };
    
      const nextImage = () => {
        setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      };

    return(
        <div className="max-w-sm w-[48%] group bg-white text-left shadow-lg h-auto   overflow-hidden">
        <div className="relative">
    <div className="overflow-hidden">
      <img
        src={images[currentImage]}
        alt="Sanayi Bantları"
        className="w-full h-48 object-cover transition-all duration-500 ease-in-out group-hover:scale-110"
      />
    </div>

    {/* Sol Buton */}
    <button
      onClick={prevImage}
      className="absolute left-2 top-1/2 transform -translate-y-1/2 w-[11%] h-[20%] bg-black bg-opacity-50 text-white p-2  hover:bg-opacity-80 transition"
    >
      ❮
    </button>

    {/* Sağ Buton */}
    <button
      onClick={nextImage}
      className="absolute right-2 top-1/2 transform -translate-y-1/2 w-[11%] h-[20%] bg-black bg-opacity-50 text-white p-2  hover:bg-opacity-80 transition"
    >
      ❯
    </button>
  </div>
          <div className="p-4">
            <div className="flex items-center text-gray-600 text-xs font-semibold mb-2">
              <User className="w-4 h-4 mr-2 text-[#1e73be]" /> <span>By Kurumsalio</span>
              <Tag className="w-4 h-4 mx-2 text-[#1e73be]" /> <span>Pentasan</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 hover:text-[#1e73be] transation-all duration-300">
            {title}
            </h2>
            <p className="pt-2 text-sm font-semibold text-[#646464]">{subTitle}</p>
            <MoreButton className="mt-3" text="Devamını Oku" onClick={handleClick} />
          </div>
        </div>
    );
}
export default NewsCard;