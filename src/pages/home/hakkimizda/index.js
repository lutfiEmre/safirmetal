import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import MoreButton from "../../../components/button";

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function About() {
    const navigate = useNavigate();
    const [homeAboutImages, setHomeAboutImages] = useState({
        main: `${process.env.PUBLIC_URL}/img/img/13.jpg`,
        small: `${process.env.PUBLIC_URL}/img/img/14.jpg`
    });

    useEffect(() => {
        fetchHomeAboutImages();
    }, []);

    const fetchHomeAboutImages = async () => {
        try {
            const mainRes = await axios.get(`${API_URL}/content/home-about-main`).catch(() => ({ data: { value: '' } }));
            const smallRes = await axios.get(`${API_URL}/content/home-about-small`).catch(() => ({ data: { value: '' } }));
            
            if (mainRes.data.value) {
                setHomeAboutImages(prev => ({
                    ...prev,
                    main: `${API_URL.replace('/api', '')}${mainRes.data.value}`
                }));
            }
            if (smallRes.data.value) {
                setHomeAboutImages(prev => ({
                    ...prev,
                    small: `${API_URL.replace('/api', '')}${smallRes.data.value}`
                }));
            }
        } catch (error) {
            console.error('Ana sayfa hakkımızda görselleri yüklenemedi:', error);
        }
    };

    const handleClick = () => {
        navigate("/about"); 
    };

    return (
        <div className=" w-[80%] mt-24 mx-auto flex flex-col md:flex-row items-center">
            {/* Sol taraf: Görseller */}
            <div className="relative w-full md:w-1/2">
                <img
                    src={homeAboutImages.main}
                    alt="Büyük Görsel"
                    className="w-[80%]"
                    onError={(e) => {
                        e.target.src = `${process.env.PUBLIC_URL}/img/img/13.jpg`;
                    }}
                />
                <div className="absolute bottom-[-6%] left-[60%] ">
                    <img
                        src={homeAboutImages.small}
                        alt="Küçük Görsel"
                        className="w-[50%] h-[50%] border-8 shadow-md border-gray-200 object-cover"
                        onError={(e) => {
                            e.target.src = `${process.env.PUBLIC_URL}/img/img/14.jpg`;
                        }}
                    />
                </div>
            </div>

            {/* Sağ taraf: Metin İçeriği */}
            <div className="w-full md:w-1/2">
                <div className="flex items-center gap-2">
                    {/* Resim */}
                    <img src="https://pentasan.net/wp-content/uploads/2025/01/kalite.png" alt="Örnek Resim" className="w-10 h-10" />

                    {/* Yazı */}
                    <p className="text-lg font-semibold text-[#1e73be]">Şirketimiz Hakkında</p>
                </div>

                <h2 className="text-3xl font-semibold text-[#161921]">Safir: Ağır Metal ve Karbür üretiminde Türkiye'nin Güvenilir Markası</h2>
                <div className="mt-2 flex font-semibold gap-4 text-[#161921]">
                    <button className="  pr-6 py-2 "><i class="fa-solid fa-circle-check text-[#1e73be] mr-1"></i>Planlama</button>
                    <button className="  pr-6 py-2  "><i class="fa-solid fa-circle-check text-[#1e73be] mr-1"></i>Üretim</button>
                    <button className="  pr-6 py-2  "><i class="fa-solid fa-circle-check text-[#1e73be] mr-1"></i>Uygulama</button>
                </div>
                <p className="mt-2 text-md text-[#646478]">
                ağır metal ve karbür üretiminde kalite ve güvenin simgesi haline gelmiştir. Endüstriyel üretim süreçlerine yüksek dayanıklılık ve hassasiyet sunan çözümleriyle kısa sürede sektörün öncü firmalarından biri olmayı başarmıştır. Müşteri memnuniyetini ve yenilikçi üretimi temel ilkeleri olarak benimseyen Safir, kurulduğu günden bu yana sektörde fark yaratmayı hedeflemektedir.


                </p>
                <div className="mt-6">
                    <MoreButton text="Hakkımızda" onClick={handleClick} />
                </div>
            </div>
        </div>
    );
}

export default About;