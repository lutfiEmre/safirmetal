import { Link, useNavigate } from "react-router-dom";
import { cards } from "../../../pages/News";
import { useDispatch } from "react-redux";
import { selectProduct } from "../../../store";
import { useEffect, useState } from "react";
import { FaAngleUp } from "react-icons/fa";
import { FiBriefcase, FiMail, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function Footer() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [progress, setProgress] = useState(0);
    const [contactInfo, setContactInfo] = useState({
        address: 'Halyolu caddesi ,Mayıs sokak Dumankaya Lobi sitesi C1-C2 Blok No:2',
        city: 'Tuzla/İstanbul',
        phone1: '+90 532 463 45 76',
        email: 'safirsertmetal@gmail.com',
        whatsapp: '905324634576'
    });
    const handleProductClick = (product) => {
        dispatch(selectProduct(product));
        navigate(`/projects/${product.id}`);
    };
    const [isVisible, setIsVisible] = useState(true);

    const toggleVisibility = () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progressValue = scrollY / docHeight;

        setProgress(progressValue * 100);
        setIsVisible(scrollY > 200);
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    useEffect(() => {
        fetchContactInfo();
    }, []);

    const fetchContactInfo = async () => {
        try {
            const response = await axios.get(`${API_URL}/contact`);
            setContactInfo(response.data);
        } catch (error) {
            console.error('İletişim bilgileri yüklenemedi:', error);
        }
    };
    return (
        <div style={{ backgroundColor: "#161921" }} className="h-full relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1  md:grid-cols-3 gap-8 pt-16 sm:pt-24">
                <div className="text-xl font-bold flex flex-col place-self-start">
                    <img className=" object-contain mb-4  w-[60%] h-[40%]" src={`${process.env.PUBLIC_URL}/img/logo/logo1.png`} alt="Logo" />
                    <div className="text-white font-bold text-md mb-2">Hakkımızda</div>
                    <div className="text-[#5f6264] text-xs">Safir, ağır metal ve karbür ürünleriyle sektöre güçlü bir giriş yapmış ve kısa sürede Türkiye'nin önde gelen firmaları arasında yer almayı başarmıştır.</div>
                </div>
                <div className="flex justify-right md:justify-center">
                    <div className="text-[#b5b5b5] font-normal text-left flex flex-col text-md">
                        <div className="border-b-2 border-[#1c5c97] pb-2 text-xl font-semibold text-white mb-2">Hızlı Bağlantılar</div>
                        <Link to="/" className="hover:text-white"><i class="fa-solid fa-arrow-right mr-2"></i>Ana Sayfa</Link>
                        <Link to="/about" className="mt-3 hover:text-white"><i class="fa-solid fa-arrow-right mr-2"></i>Hakkımızda</Link>
                        <Link to="/products" className="mt-3 hover:text-white"><i class="fa-solid fa-arrow-right mr-2"></i>Ürünler</Link>
                        <Link to="/contact" className="mt-3 hover:text-white"><i class="fa-solid fa-arrow-right mr-2"></i>İletişim</Link>
                    </div>
                </div>

                <div className="font-normal text-[#b5b5b5]">
                    <div className="border-b-2 inline-block border-[#1c5c97] pb-2  mx-2 text-xl font-semibold text-white mb-2">İletişim</div>
                    <div className="flex items-start space-x-4 py-2 cursor-pointer group  w-full">
                        <div className="relative w-full">
                            <div className="flex flex-col gap-2 text-base md:text-xl font-medium text-[#b5b5b5]">

                                <div className="flex flex-col lg:flex-row items-left lg:items-center  group">
                                    <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center  overflow-hidden relative">

                                        <FiBriefcase className="relative z-10 text-lg md:text-xl  transition-colors duration-100" />
                                    </div>
                                    <p className=" sm:text-left text-sm  sm:text-md">
                                       {contactInfo.address}
                    <br />  {contactInfo.city}
                                    </p>
                                </div>


                                <div className="flex flex-col lg:flex-row items-left lg:items-center  group">
                                    <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center  overflow-hidden relative">

                                        <FiPhone className="relative z-10 text-lg md:text-xl  transition-colors duration-100" />
                                    </div>
                                    <p className="text-sm  sm:text-md">{contactInfo.phone1}</p>
                                </div>


                                <div className="flex flex-col lg:flex-row items-left lg:items-center  group">
                                    <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center  overflow-hidden relative">

                                        <FiMail className="relative z-10 text-lg md:text-xl  transition-colors duration-100" />
                                    </div>
                                    <p className="text-sm  sm:text-md">{contactInfo.email}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div className="text-center bg-[#2a2f3c] justify-center flex py-4 text-sm text-[#b5b5b5] mt-8 sm:mt-16">
                Safir © 2025. Tüm Hakları Saklıdır.
            </div>

            <div
                onClick={scrollToTop}
                className={`${isVisible ? 'flex' : '!hidden'
                    } flex hidden sm:flex flex-col z-[10000] items-center justify-center cursor-pointer fixed right-4 bottom-12 sm:right-8 sm:bottom-16 bg-white rounded-full w-12 h-12 `}
            >
                <svg
                    className="absolute"
                    width="87"
                    height="87"
                    viewBox="0 0 100 100"
                >
                    <circle
                        cx="50"
                        cy="50"
                        r="25"
                        stroke="#1e73be"
                        strokeWidth="5"
                        fill="none"
                        opacity="0.2"
                    />
                    <circle
                        cx="50"
                        cy="50"
                        r="25"
                        stroke="#1e73be"
                        strokeWidth="5"
                        fill="none"
                        strokeDasharray="157"
                        strokeDashoffset={157 - (progress / 100) * 157}
                        strokeLinecap="round"
                        transform="rotate(-90 50 50)"
                        className="transition-all duration-300"
                    />
                </svg>

                <div className="text-[#8f8f8f] rounded-full hover:text-gray-700 transition">
                    <i class="fa-solid fa-arrow-up text-[#1e73be]"></i>
                </div>

            </div>

            <a
                href={`https://wa.me/${contactInfo.whatsapp || '905324634576'}?text=Merhaba,%20bilgi%20almak%20istiyorum`}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-8 left-4 sm:bottom-8 sm:left-8 bg-green-500 hover:bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg z-[10000]"
            >
                <FaWhatsapp className="text-2xl" />
            </a>

        </div>
    );
}
