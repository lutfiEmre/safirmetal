import React, { useState, useEffect } from 'react';
import ReactCardFlip from 'react-card-flip';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import MoreButton from '../../../components/button';
import { useNavigate } from 'react-router-dom';

const MyCard = () => {
    const [flipped, setFlipped] = useState({}); // Her kartın dönme durumunu tutmak için boş bir obje

    const handleMouseEnter = (id) => {
        setFlipped((prev) => ({ ...prev, [id]: true })); // Yalnızca hover yapılan kartın ters dönmesini sağlar
    };

    const handleMouseLeave = (id) => {
        setFlipped((prev) => ({ ...prev, [id]: false })); // Yalnızca hover yapılan kartın düz dönmesini sağlar
    };
    const navigate = useNavigate();
    
        const handleClick = () => {
            navigate("/products"); 
        };

    return (
        <div className='w-full bg-[#f7f7f7] mt-24 py-12 '>
            <div className='w-[80%] mt-24 mx-auto'>
                <div className="w-full md:w-1/2">
                    <div className="flex items-center gap-2">
                        {/* Resim */}
                        <img src="https://pentasan.net/wp-content/uploads/2025/01/kalite.png" alt="Örnek Resim" className="lg:w-10 w-6 h-6 lg:h-10" />

                        {/* Yazı */}
                        <p className="lg:text-lg text-md font-semibold text-[#1e73be]">Safir</p>
                    </div>
                </div>
                <div className="flex justify-between items-center">
                    <h2 className="lg:text-3xl sm:text-xl text-sm font-semibold text-[#161921]">Seri Üretim Ürünlerimiz</h2>
                    <MoreButton className='py-3 px-4' onClick={handleClick} text="Ürünlerimizi İncele" />
                </div>

                <div className="overflow-hidden mt-12">
                    {/* Swiper Kartlar */}
                    <Swiper
                        spaceBetween={40}
                        loop={true}
                        autoplay={{ delay: 3000 }}
                        speed={1000}
                        effect="slide"
                        modules={[Navigation, Autoplay]}
                        breakpoints={{
                            0: { slidesPerView: 1, spaceBetween: 20 }, // Küçük ekran
                            640: { slidesPerView: 2, spaceBetween: 50 }, // Tablet
                            1024: { slidesPerView: 3, spaceBetween: 80 }, // Büyük ekran
                        }}
                        
                        
                    >
                        {/* Kart 1 */}
                        <SwiperSlide>
                            <div className="w-auto  text-center">
                                <ReactCardFlip isFlipped={flipped[0] || false} flipDirection="horizontal">
                                    {/* Ön Yüz */}
                                    <div
                                        className="w-full h-[370px] relative text-white bg-[#c6c7d9] rounded-md p-4 flex items-center justify-center"
                                        onMouseEnter={() => handleMouseEnter(0)}
                                        onMouseLeave={() => handleMouseLeave(0)}
                                        style={{
                                            backgroundImage: `url(${process.env.PUBLIC_URL}/img/img/urunu1.jpg)`,
                                            backgroundSize: 'cover', // Resmin alanı tamamen doldurması için
                                            backgroundPosition: 'center', // Resmin ortalanmasını sağlar
                                        }}
                                    >
                                        {/* Koyu şeffaf alan */}
                                        <div className="absolute top-0 left-0 rounded-md w-full h-full bg-[#132438] opacity-70"></div>

                                        {/* İçerik alanı */}
                                        <div className="relative z-10 text-center">
                                            <div className="mt-[-90px] rounded-full w-24 h-24 bg-[#c6c7d9] flex items-center justify-center mx-auto">
                                                <div className="rounded-full w-20 h-20 bg-[#00045f] flex items-center justify-center">
                                                    <img src="https://pentasan.net/wp-content/uploads/2025/01/Adsiz-tasarim-4.png" className="w-14 h-14 object-contain" />
                                                </div>
                                            </div>
                                            <h2 className="text-xl font-bold mt-4">Uzun Ölçülü Çubuk</h2>
                                        </div>
                                    </div>


                                    {/* Arka Yüz */}
                                    <div
                                        className="w-full h-[370px] bg-[#c6c7d9] pt-10 rounded-md p-8 text-white justify-center items-center cursor-pointer"
                                        onMouseEnter={() => handleMouseEnter(0)}
                                        onMouseLeave={() => handleMouseLeave(0)}
                                    >
                                        <p className='lg:text-sm md:text-sm text-sm   font-bold'>Uzun çubuklar, büyük ölçekli projelerde sağlam ve dengeli bir yapı oluşturmak için tasarlanmıştır. Dayanıklı malzemesi sayesinde dış etkenlere karşı direnç gösterir ve uzun ömürlü kullanım sunar. </p>
                                        <MoreButton onClick={handleClick} className=" bg-[#000343] w-full md:mt-8 mt-4 border-[#000343] hover:text-[#000343] " text="Ürünü İncele"/>
                                    </div>
                                </ReactCardFlip>
                            </div>
                        </SwiperSlide>

                        {/* Kart 2 */}
                        <SwiperSlide>
                            <div className="w-auto  text-center">
                                <ReactCardFlip isFlipped={flipped[1] || false} flipDirection="horizontal">
                                    {/* Ön Yüz */}
                                    <div
                                        className="w-full h-[370px] relative text-white bg-[#c6c7d9] rounded-md p-4 flex items-center justify-center"
                                        onMouseEnter={() => handleMouseEnter(1)}
                                        onMouseLeave={() => handleMouseLeave(1)}
                                        style={{
                                            backgroundImage:  `url(${process.env.PUBLIC_URL}/img/img/urunu2.jpg)`,
                                            backgroundSize: 'cover', // Resmin alanı tamamen doldurması için
                                            backgroundPosition: 'center', // Resmin ortalanmasını sağlar
                                        }}
                                    >
                                        {/* Koyu şeffaf alan */}
                                        <div className="absolute rounded-md top-0 left-0 w-full h-full bg-[#132438] opacity-70"></div>

                                        {/* İçerik alanı */}
                                        <div className="relative z-10 text-center">
                                            <div className="mt-[-90px] rounded-full w-24 h-24 bg-[#c6c7d9] flex items-center justify-center mx-auto">
                                                <div className="rounded-full w-20 h-20 bg-[#00045f] flex items-center justify-center">
                                                    <img src="https://pentasan.net/wp-content/uploads/2025/01/Adsiz-tasarim-4.png" className="w-14 h-14 object-contain" />
                                                </div>
                                            </div>
                                            <h2 className="text-xl font-bold mt-4">Uzun Ölçülü Çubuk</h2>
                                        </div>
                                    </div>


                                    {/* Arka Yüz */}
                                    <div
                                        className="w-full h-[370px] bg-[#c6c7d9] pt-10 rounded-md p-8 text-white justify-center items-center cursor-pointer"
                                        onMouseEnter={() => handleMouseEnter(1)}
                                        onMouseLeave={() => handleMouseLeave(1)}
                                    >
                                        <p className='lg:text-sm md:text-sm text-sm   font-bold'>Bu çubuklar, hem sağlamlığı hem de esnek kullanım alanı sunan yapısıyla dikkat çeker. Farklı uzunluklardaki versiyonlarıyla ihtiyaca göre özelleştirilebilir.</p>
                                        <MoreButton onClick={handleClick} className="bg-[#000343] mt-8 border-[#000343] hover:text-[#000343] " text="Ürünü İncele"/>
                                    </div>
                                </ReactCardFlip>
                            </div>
                        </SwiperSlide>

                        {/* Kart 3 */}
                        <SwiperSlide>
                            <div className="w-auto  text-center">
                                <ReactCardFlip isFlipped={flipped[2] || false} flipDirection="horizontal">
                                    {/* Ön Yüz */}
                                    <div
                                        className="w-full h-[370px] relative text-white bg-[#c6c7d9] rounded-md p-4 flex items-center justify-center"
                                        onMouseEnter={() => handleMouseEnter(2)}
                                        onMouseLeave={() => handleMouseLeave(2)}
                                        style={{
                                            backgroundImage:   `url(${process.env.PUBLIC_URL}/img/img/urun3.jpg)`,
                                            backgroundSize: 'cover', // Resmin alanı tamamen doldurması için
                                            backgroundPosition: 'center', // Resmin ortalanmasını sağlar
                                        }}
                                    >
                                        {/* Koyu şeffaf alan */}
                                        <div className="absolute rounded-md top-0 left-0 w-full h-full bg-[#132438] opacity-70"></div>

                                        {/* İçerik alanı */}
                                        <div className="relative z-10 text-center">
                                            <div className="mt-[-90px] rounded-full w-24 h-24 bg-[#c6c7d9] flex items-center justify-center mx-auto">
                                                <div className="rounded-full w-20 h-20 bg-[#00045f] flex items-center justify-center">
                                                    <img src="https://pentasan.net/wp-content/uploads/2025/01/Adsiz-tasarim-4.png" className="w-14 h-14 object-contain" />
                                                </div>
                                            </div>
                                            <h2 className="text-xl font-bold mt-4">Kısa Ölçülü Çubuk</h2>
                                        </div>
                                    </div>


                                    {/* Arka Yüz */}
                                    <div
                                        className="w-full h-[370px] bg-[#c6c7d9] pt-10 rounded-md p-8 text-white justify-center items-center cursor-pointer"
                                        onMouseEnter={() => handleMouseEnter(2)}
                                        onMouseLeave={() => handleMouseLeave(2)}
                                    >
                                        <p className='lg:text-sm md:text-sm text-sm   font-bold'>Bu kısa ölçülü çubuklar, kompakt yapısı sayesinde dar alanlarda kullanım için idealdir. Hassas ölçüleri, yüksek dayanıklılığı ve kaliteli malzemesiyle öne çıkar. </p>
                                        <MoreButton onClick={handleClick} className="bg-[#000343] mt-8 border-[#000343] hover:text-[#000343] " text="Ürünü İncele"/>
                                    </div>
                                </ReactCardFlip>
                            </div>
                        </SwiperSlide>

                        {/* Kart 4 */}
                        <SwiperSlide>
                            <div className="w-auto  text-center">
                                <ReactCardFlip isFlipped={flipped[3] || false} flipDirection="horizontal">
                                    {/* Ön Yüz */}
                                    <div
                                        className="w-full h-[370px] relative text-white bg-[#c6c7d9] rounded-md p-4 flex items-center justify-center"
                                        onMouseEnter={() => handleMouseEnter(3)}
                                        onMouseLeave={() => handleMouseLeave(3)}
                                        style={{
                                            backgroundImage:  `url(${process.env.PUBLIC_URL}/img/img/urun4.jpg)`,
                                            backgroundSize: 'cover', // Resmin alanı tamamen doldurması için
                                            backgroundPosition: 'center', // Resmin ortalanmasını sağlar
                                        }}
                                    >
                                        {/* Koyu şeffaf alan */}
                                        <div className="absolute rounded-md top-0 left-0 w-full h-full bg-[#132438] opacity-70"></div>

                                        {/* İçerik alanı */}
                                        <div className="relative z-10 text-center">
                                            <div className="mt-[-90px] rounded-full w-24 h-24 bg-[#c6c7d9] flex items-center justify-center mx-auto">
                                                <div className="rounded-full w-20 h-20 bg-[#00045f] flex items-center justify-center">
                                                    <img src="https://pentasan.net/wp-content/uploads/2025/01/Adsiz-tasarim-4.png" className="w-14 h-14 object-contain" />
                                                </div>
                                            </div>
                                            <h2 className="text-xl font-bold mt-4">Kısa Ölçülü Çubuk</h2>
                                        </div>
                                    </div>


                                    {/* Arka Yüz */}
                                    <div
                                        className="w-full h-[370px] bg-[#c6c7d9] pt-10 rounded-md p-8 text-white justify-center items-center cursor-pointer"
                                        onMouseEnter={() => handleMouseEnter(3)}
                                        onMouseLeave={() => handleMouseLeave(3)}
                                    >
                                        <p className='lg:text-sm md:text-sm text-sm   font-bold'>Küçük ama güçlü bir yapı gerektiren projeler için mükemmel bir seçimdir. Montaj kolaylığı sunarak esnek kullanım imkânı sağlar.</p>
                                        <MoreButton onClick={handleClick} className="bg-[#000343] mt-8 border-[#000343] hover:text-[#000343] " text="Ürünü İncele"/>
                                    </div>
                                </ReactCardFlip>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </div>
    );
};

export default MyCard;
