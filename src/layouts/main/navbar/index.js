import { Link, useLocation, useNavigate } from "react-router-dom";
import "../../../index.css";
import { useEffect, useState } from "react";
import "animate.css";

export default function NavBar() {
  const location = useLocation();
const navigate = useNavigate();
  const isActive = (path) => location.pathname === path;

  const [isScrolled, setIsScrolled] = useState(false);
  const [screenSize, setScreenSize] = useState(window.innerWidth);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);
  const [openSubCategory, setOpenSubCategory] = useState(null);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleResize = () => {
      setScreenSize(window.innerWidth);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setClosing(true);
    setTimeout(() => {
      setIsMenuOpen(false);
      setClosing(false);
    }, 300);
  };

  const categories = [
    {
      name: "Karbür Pantoğraf Çeşitleri",
      products: ["Uzun Ölçüler", "Kısa Ölçüler", "Delikli Ölçüler"]
    },
    {
      name: "Karbür Freze Çeşitleri",
      products: ["Düz Frezeler", "Küre Frezeler", "Köşe Radyüs Frezeler","Konik Frezeler"]
    },
    {
      name: "Lama Elmas Çeşitleri",
      products: []
    },
    {
      name: "Elmas ve Kanal Testere Diş Elmasları",
      products: []
    },
    {
      name: "Aşındırıcı Diamond Taşlar",
      products: []
    },
    {
      name: "Elmas Aşındırıcı Taşlar",
      products: []
    },
    {
      name: "Karbür Matkaplar",
      products: []
    },
    {
      name: "Değiştirilebilir Torna ve Freze Uçları",
      products: []
    },
    {
      name: "PCD Tornalama Uçları",
      products: []
    },
    {
      name: "Diş Çekme Kılavuz ve Pafta Çeşitleri",
      products: []
    },
    {
      name: "Tutucu ve Pens Çeşitleri",
      products: []
    },
    {
      name: "Şerit ve Daire Testereler",
      products: []
    },
    {
      name: "Elmas Testereler",
      products: []
    },
  ];


  return (
    <section className="relative w-full mb-[125px]">
      <nav
        className={`fixed top-10 w-full z-50 text-[#3b383e] transition-all duration-300 ${screenSize <= 660
          ? isScrolled
            ? "bg-[#eff3fa] py-12 "
            : "bg-[#eff3fa] py-24 "
          : isScrolled
            ? "bg-white py-4 shadow-md "
            : "bg-white py-8 "
          }
          
          `}
      >
        {screenSize > 990 && (
          <div className="flex z-50 items-center fixed top-0  left-0 w-full text-white">
            {/* Sol Kısım */}
            <div className="bg-[#161921] w-1/2 py-2 px-6">
              <p className="text-md font-normal">Sanayi Üretiminde Öncü!</p>
            </div>
            {/* Sağ Kısım */}
            <div className="relative w-1/2 bg-[#1e73be] py-2 px-6 flex items-center justify-end">
              <div className="absolute left-[-10px] top-0 bottom-0 w-6 bg-[#161921]  clip-triangle"></div>
              <i class="fa-regular fa-clock mr-2"></i>
              <p className="text-md">7/24 Üretim - Hızlı Teslimat</p>
            </div>
          </div>
        )}
        {screenSize <= 990 && (
          <div className="flex z-50 items-center fixed top-0  left-0 w-full text-white">
            {/* Sağ Kısım */}
            <div className="relative w-full bg-[#1e73be] py-4 px-6 flex items-center justify-end">

            </div>
          </div>
        )}


        <div
          className={`container mx-auto flex items-center ${screenSize <= 660 ? "justify-end" : "justify-between"
            }`}
        >
          {screenSize > 660 && (
            <div className="text-xl font-bold">
              <Link to="/" aria-label="Ana sayfa">
                <img
                  className="absolute top-1 w-[150px] z-50 h-[65px] text-[#3b383e] drop-shadow-lg "
                  src={`${process.env.PUBLIC_URL}/img/logo/logo1.png`}
                  alt="Logo"
                />
              </Link>
              <div className="absolute left-[-36px]  top-0 bottom-0 w-[300px] md:w-[400px]   bg-[#eff3fa]  clip-triangle1"></div>
            </div>
          )}
          {screenSize <= 660 && (
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <Link to="/" aria-label="Ana sayfa">
                <img
                  className="w-[150px] h-[65px] text-[#3b383e]"
                  src={`${process.env.PUBLIC_URL}/img/logo/logo1.png`}
                  alt="Logo"
                />
              </Link>
            </div>
          )}
          {screenSize <= 990 && (
            <button
              className={`text-[#1f73be] text-xl font-bold focus:outline-none ${screenSize <= 660 ? "absolute bottom-4 right-4" : ""
                }`}
              onClick={toggleMenu}
            >
              ☰
            </button>
          )}
          {screenSize > 990 && (
            <ul className="flex space-x-6 font-bold">
              <li>
                <Link
                  to="/"
                  className={`hover:text-gray-500 ${isActive("/") ? "text-[#1e73be]" : ""
                    }`}
                >
                  Ana Sayfa
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className={`hover:text-gray-500 ${isActive("/about") ? "text-[#1e73be]" : ""
                    }`}
                >
                  Hakkımızda
                </Link>
              </li>
           
            <li
      className="relative"
      onMouseEnter={() => setOpenCategory(true)}
      onMouseLeave={() => {
        setOpenCategory(null);
        setOpenSubCategory(null);
      }}
    >
      <button className="hover:text-gray-500 flex">
        Ürün kategorileri <i className="fa-solid fa-angle-down text-xl ml-2"></i>
      </button>
      {openCategory && (
        <div className="absolute left-0 top-full bg-white shadow-md w-60 py-2">
          {categories.map((category, index) => (
            <div
              key={index}
              className="relative"
              onMouseEnter={() => index < 2 && setOpenSubCategory(index)}
              onMouseLeave={() => index < 2 && setOpenSubCategory(null)}
              onClick={() => {
                if (index >= 2) {
                  navigate('/products');
                }
              }}
            >
              {index < 2 ? (
                <>
                  <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex justify-between text-sm">
                    {category.name} <i className="fa-solid fa-chevron-right"></i>
                  </div>
                  {openSubCategory === index && (
  <div className="absolute right-full top-0 bg-white shadow-md w-60 py-2 grid grid-cols-2 text-sm">
    {category.products.map((size, j) => (
      <Link
        to={`/urunler/${category.name.toLowerCase().replace(/\s+/g, "-")}/${size}`}
        key={j}
        className="px-2 py-2 hover:bg-gray-100 cursor-pointer text-xs text-gray-500"
      >
        {size}
      </Link>
    ))}
  </div>
)}
                </>
              ) : (
                <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-700">
                  {category.name}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </li>
              
              {/* <li>
                <Link
                  to="/products"
                  className={`hover:text-gray-500 ${isActive("/products") ? "text-[#1e73be]" : ""
                    }`}
                >
                  Ürünlerimiz
                </Link>
              </li> */}
              <li>
                <Link
                  to="/contact"
                  className={`hover:text-gray-500 ${isActive("/contact") ? "text-[#1e73be]" : ""
                    }`}
                >
                  İletişim
                </Link>
              </li>
            </ul>
          )}
        </div>
      </nav>

      {/* Modal (Hamburger Menü Açıldığında) */}
      {screenSize <= 990 && isMenuOpen && (
        <div
          className={`fixed top-0 left-0 w-full h-full bg-[#2d2d2d] bg-opacity-90 z-50 flex justify-center items-center ${closing ? "animate__animated animate__fadeOut" : "animate__animated animate__fadeIn animate__faster"
            }`}
          onClick={closeMenu}
        >
          <div
            className="relative w-full h-full flex justify-center items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Çarpı İkonu */}
            <button
              className="absolute   items-center justify-center  rounded-full top-4 right-4 text-white text-3xl font-bold focus:outline-none animate__animated animate__fadeIn"
              onClick={closeMenu}
              style={{ animationDelay: "400ms" }}
            >
              ×
            </button>
            <ul
              className="flex flex-col space-y-6 text-white text-2xl animate__animated animate__fadeIn "
              style={{ animationDelay: "400ms" }}
            >
              <li>
                <Link
                  to="/"
                  className={`hover:text-gray-300 ${isActive("/") ? "text-[#8594b0]" : ""
                    }`}
                  onClick={closeMenu}
                >
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className={`hover:text-gray-300 ${isActive("/about") ? "text-[#8594b0]" : ""
                    }`}
                  onClick={closeMenu}
                >
                  Hakkımızda
                </Link>
              </li>
              {/* <li>
                <Link
                  to="/products"
                  className={`hover:text-gray-300 ${isActive("/products") ? "text-[#8594b0]" : ""
                    }`}
                  onClick={closeMenu}
                >
                  Ürünlerimiz
                </Link>
              </li> */}
              <li>
                <Link
                  to="/contact"
                  className={`hover:text-gray-300 ${isActive("/contact") ? "text-[#8594b0]" : ""
                    }`}
                  onClick={closeMenu}
                >
                  İletişim
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
