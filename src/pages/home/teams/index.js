import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Teams() {
  return (
    <div className="relative w-full  h-[800px] flex items-center justify-center text-white">
      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-[#040303] bg-opacity-70 z-10"></div>

      {/* Arka Plan Resmi */}
      <img
        src="https://pentasan.net/wp-content/uploads/2025/01/Adsiz-tasarim-2.png"
        alt="Hakkımızda Banner"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />
      <img
        className="absolute top-0 left-0 w-[20%] h-[40%] z-10"
        src="https://themeholy.com/wordpress/plumer/wp-content/uploads/2023/04/line_shape_2.png"
        alt=""
      />

      <div className="relative  w-[80%] mx-auto z-20">
        <div className="py-12 px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            {/* Resim */}
            <img
              src="https://pentasan.net/wp-content/uploads/2025/01/kalite.png"
              alt="Örnek Resim"
              className="w-10 h-10"
            />
            {/* Yazı */}
            <p className="text-lg font-semibold text-[#1e73be]">Uzman Ekip</p>
          </div>
          <h2 className="text-4xl font-bold text-white mb-6">Ekibimizle Tanışın</h2>

          {/* Swiper Slider */}
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            loop={true}
            autoplay={{ delay: 3000 }}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 20 }, // Küçük ekran
              640: { slidesPerView: 2, spaceBetween: 50 }, // Tablet
              1024: { slidesPerView: 3, spaceBetween: 80 }, // Büyük ekran
          }}
            className="w-full max-w-4xl mt-12"
          >
            {/* SLIDE 1 */}
            <SwiperSlide>
              <div className="relative group w-full h-full inline-block">
                <img
                  src="https://pentasan.net/wp-content/uploads/2023/04/team_1_5.jpg"
                  alt="Tasarım ve Malzeme Seçimi"
                  className=" w-[100%] h-full object-cover transition-all duration-300 ease-in-out grayscale-0 group-hover:grayscale"
                />
                <div className="absolute top-[70%] left-0 w-[60%] h-[25%] transform -translate-y-1/2 bg-black bg-opacity-50 flex justify-start items-center transition-all duration-300 group-hover:w-3/4">
                  <div className="text-white text-left pl-2">
                    <h2 className="text-xl font-medium mb-1">Mehtap Tektaş</h2>
                    <p className="text-xs">Finans ve Satın Alma Direktörü</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* SLIDE 2 */}
            <SwiperSlide>
              <div className="relative group w-full h-full inline-block">
                <img
                  src="https://themeholy.com/wordpress/plumer/wp-content/uploads/2023/04/team_1_3.jpg"
                  alt="Yönetim Ekibi"
                  className="w-[100%] h-full object-cover transition-all duration-300 ease-in-out grayscale-0 group-hover:grayscale"
                />
                <div className="absolute top-[70%] left-0 w-[60%] h-[25%] transform -translate-y-1/2 bg-black bg-opacity-50 flex justify-start items-center transition-all duration-300 group-hover:w-3/4">
                  <div className="text-white text-left pl-2">
                    <h2 className="text-xl font-medium mb-1">Gökmen Türen</h2>
                    <p className="text-xs">Yönetim Kurulu Başkanı</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* SLIDE 3 */}
            <SwiperSlide>
              <div className="relative group w-full h-full inline-block">
                <img
                  src="https://themeholy.com/wordpress/plumer/wp-content/uploads/2023/04/team_1_4.jpg"
                  alt="Pazarlama Ekibi"
                  className="w-[100%] h-full object-cover transition-all duration-300 ease-in-out grayscale-0 group-hover:grayscale"
                />
                <div className="absolute top-[70%] left-0 w-[60%] h-[25%] transform -translate-y-1/2 bg-black bg-opacity-50 flex justify-start items-center transition-all duration-300 group-hover:w-3/4">
                  <div className="text-white text-left pl-2">
                    <h2 className="text-xl font-medium mb-1">Zeki Yıldız</h2>
                    <p className="text-xs">Üretim Sorumlusu</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="relative group w-full h-full inline-block">
                <img
                  src="https://themeholy.com/wordpress/plumer/wp-content/uploads/2023/04/team_1_1.jpg"
                  alt="Pazarlama Ekibi"
                  className="w-[100%] h-full object-cover transition-all duration-300 ease-in-out grayscale-0 group-hover:grayscale"
                />
                <div className="absolute top-[70%] left-0 w-[60%] h-[25%] transform -translate-y-1/2 bg-black bg-opacity-50 flex justify-start items-center transition-all duration-300 group-hover:w-3/4">
                  <div className="text-white text-left pl-2">
                    <h2 className="text-xl font-medium mb-1">Erkut Ölçen</h2>
                    <p className="text-xs">Satış ve Pazarlama Direktörü</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
}
