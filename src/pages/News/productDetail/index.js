import { useDispatch, useSelector } from "react-redux";
import PageDetailCompnent from "../../../components/pageDetailComponent";
import { useNavigate } from "react-router-dom";
import { cards, news } from "..";
import { selectProduct } from "../../../store";
import { Facebook, Instagram, Linkedin, Tag, Twitter, User } from "lucide-react";
import { useState } from "react";

function ProductDetail() {
    const [selectedTag, setSelectedTag] = useState(null);
    const filteredNews = selectedTag ? news.filter(item => item.tags.includes(selectedTag)) : news;
    const tagsList = ["Sustainability", "Manufacturing", "Automotive", "Technology", "Industry"];


    const selectedProduct = useSelector((state) => state.product.selectedProduct);

    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/");
    };
    const dispatch = useDispatch();

    const handleProductClick = (product) => {

        dispatch(selectProduct(product));
        navigate(`/projects/${product.id}`);
    };
    return (
        <div className="mb-12 ">
            <PageDetailCompnent title={selectedProduct?.title} link="Home" subtitle="Blog" onClick={handleClick} />
            <div className="w-[80%] mt-24 mx-auto flex flex-col lg:flex-row gap-24">
                {/* Sağ taraf: Metin İçeriği */}
                <div className=" w-full lg:w-2/3">
                    <div className=" shadow-lg h-auto p-4">
                        <div className="w-[100%]  mx-auto flex flex-col lg:flex-row gap-12">
                            <div className="relative w-full lg:w-1/3">
                                <img
                                    src={selectedProduct?.src[0]}
                                    alt="Büyük Görsel"
                                    className="w-[100%] h-[190px]"
                                />
                            </div>
                            <div className="relative w-full lg:w-2/3">
                                <div className="text-md font-semibold text-[#646464]">
                                    <span className="font-bold">Ağır Metal ve Karbür Üretiminde Yerlileştirmenin Ekonomik Katkıları <br /><br /></span>
                                    Yerlileştirme, ülkelerin ekonomik bağımsızlıklarını artırırken, ithalatı azaltarak döviz tasarrufu sağlar. Ağır metal ve karbür gibi kritik ürünlerin yerli olarak üretilmesi, bu alandaki dışa bağımlılığı azaltır ve yerel ekonomiyi güçlendirir. Aynı zamanda yerel tedarik zincirlerinin gelişmesine ve istihdam yaratılmasına olanak tanır. SAFİR olarak, 2011 yılında ithal ağır metal ve karbür ürünlerini yerlileştirme hedefiyle attığımız adımlar, bu alanda büyük bir fark yaratmıştır.
                                </div>
                                <div className="flex items-center text-gray-600 text-xs font-semibold my-2">
                                    <User className="w-4 h-4 mr-2 text-[#1e73be]" /> <span>By Kurumsalio</span>
                                    <Tag className="w-4 h-4 mx-2 text-[#1e73be]" /> <span>Safir</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between bg-[#f7f7f7] w-full mt-24  py-6 px-3">
                            <div className=" flex w-1/3 h-auto gap-2">
                                {selectedProduct && selectedProduct.tags && selectedProduct.tags.length > 0 ? (
                                    selectedProduct.tags.map((item, index) => (
                                        <div className="bg-white px-3 py-2 text-[#646473] font-bold text-xs" key={index}>{item}</div>
                                    ))
                                ) : (
                                    <div>No tags available</div>
                                )}
                            </div>
                            <div className="flex w-2/3  justify-end float-right items-center space-x-3">
                                <span className="font-bold text-xs hidden lg:inline text-gray-800">SHARE:</span>
                                <div className="flex space-x-1">
                                    <button onClick={() => window.open("https://www.facebook.com/", "_blank")} className="p-1 w-full bg-white transition">
                                        <Facebook size={14} className="text-gray-700" />
                                    </button>
                                    <button onClick={() => window.open("https://twitter.com/", "_blank")} className="p-1 bg-white transition">
                                        <Twitter size={14} className="text-gray-700" />
                                    </button>
                                    <button onClick={() => window.open("https://www.linkedin.com/", "_blank")} className="p-1 bg-white transition">
                                        <Linkedin size={14} className="text-gray-700" />
                                    </button>
                                    <button onClick={() => window.open("https://www.instagram.com/", "_blank")} className="p-1 bg-white transition">
                                        <Instagram size={14} className="text-gray-700" />
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className=" shadow-lg  bg-white mt-24 py-12 px-4">
                        <div className="flex items-center gap-2 mb-3">
                            <i class="fa-solid fa-reply text-[#1e73be] text-3xl"></i>
                            <div className="text-xl font-bold ">Bizimle İletişime Geçin</div>
                        </div>

                        <form
                            action="https://formspree.io/f/xrbbrzvn"
                            method="POST"
                            className="w-full  space-y-5"
                        >
                            <div className="flex gap-4 ">
                                <div className="relative z-0 w-full group">
                                    <input
                                        type="text"
                                        name="floating_name"
                                        id="floating_name"
                                        className="block px-2 py-2  w-full text-sm text-gray-900 bg-[#f7f7f7] border-1 border-gray-400 appearance-none focus:outline-none focus:ring-0 focus:border-gray-600 peer"
                                        placeholder="Adınız Soyadınız "
                                        required
                                    />

                                </div>
                                <div className="relative z-0 w-full group">
                                    <input
                                        type="email"
                                        name="floating_email"
                                        id="floating_email"
                                        className="block px-2 py-2  w-full text-sm text-gray-900 bg-[#f7f7f7] border-1 border-gray-400 appearance-none focus:outline-none focus:ring-0 focus:border-gray-600 peer"
                                        placeholder=" E-mail Adresiniz"
                                        required
                                    />

                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="relative z-0 w-full group">
                                    <input
                                        type="text"
                                        name="phone"
                                        id="phone"
                                        className="block py-2 px-2 w-full text-sm text-gray-900 bg-[#f7f7f7] border-1 border-gray-400 appearance-none focus:outline-none focus:ring-0 focus:border-gray-600 peer"
                                        placeholder="Telefon Numaranız "
                                        required
                                    />

                                </div>
                                <div className="relative z-0 w-full group">
                                    <input
                                        type="text"
                                        name="message"
                                        id="message"
                                        className="block py-2 px-2 w-full text-sm text-gray-900 bg-[#f7f7f7] border-1 border-gray-400 appearance-none focus:outline-none focus:ring-0 focus:border-gray-600 peer"
                                        placeholder=" Mesajınız"
                                        required
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="w-full py-2 mt-4   border-2 border-[#1e73bd] text-[#1e73bd] font-semibold hover:bg-[#1e73bd] hover:text-white  transition duration-500"
                            >
                                Gönder
                            </button>
                        </form>
                    </div>
                </div>


                {/* Sol taraf: Görseller */}
                <div className="relative w-full lg:w-1/3">
                    <div className="w-full h-auto bg-[#f7f7f7]">
                        <div className="text-black text-xl font-bold m-4 mt-0 py-3 border-b-2">Son Gönderiler</div>
                        {
                            cards.map((card) => (
                                <div onClick={() => handleProductClick(card)} key={card.id} className="flex items-start space-x-4 p-4 bg-[#f7f7f7]  cursor-pointer group  w-full">
                                    {/* Resim kapsayıcı */}
                                    <div className="relative w-[50%] md:w-[40%] lg:w-[60%] overflow-hidden">
                                        {/* Resim */}
                                        <img
                                            src={card.src[0]}
                                            alt="Sanayi Bantları"
                                            className={`w-full h-full object-cover transition-transform duration-300 ease-in-out`}
                                        />

                                        {/* Overlay */}
                                        <div
                                            className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center 
transform scale-50 opacity-10 transition-all duration-300 ease-in-out 
group-hover:scale-100 group-hover:opacity-100"
                                        >
                                            {/* Ataş İkonu */}
                                            <i className="fa-solid fa-link text-[#4173be] text-xl"></i>
                                        </div>
                                    </div>

                                    {/* İçerik */}
                                    <div className="flex flex-col w-[50%] md:w-[60%]">
                                        {/* Başlık */}
                                        <h2 className="text-md font-semibold text-[#161921] transation-all duration-300 group-hover:text-[#4173be] leading-tight">
                                            {card.title}
                                        </h2>

                                        {/* Tarih */}
                                        <div className="flex items-center text-gray-500 text-sm mt-2">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-4 w-4 mr-1 text-[#4173be]"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                            >
                                                <path d="M7 10h5v5H7v-5z"></path>
                                                <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10z"></path>
                                            </svg>
                                            <span>Nis 05 2023</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    <div className="w-full h-auto bg-[#f7f7f7]">
                        <div className="text-black text-xl font-bold m-4 py-3 border-b-2">Son Gönderiler</div>
                        <div className="flex flex-wrap">
                            {
                                tagsList.map((tag) => (
                                    <div key={tag} onClick={() => {
                                        setSelectedTag(selectedTag === tag ? null : tag);
                                        navigate(`/projects?tag=${tag}`);
                                    }} className="bg-[#feffff] hover:bg-[#1e73be] transation-all duration-300  hover:text-white w-auto px-2 h-[40px] ml-4 mb-4  flex items-center justify-center text-[#646b7d] text-sm font-semibold  cursor-pointer">{tag}</div>
                                ))
                            }
                        </div>

                    </div>
                </div>


            </div>
        </div>
    );
}
export default ProductDetail