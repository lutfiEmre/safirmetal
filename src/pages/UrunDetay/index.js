import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCategoryCompnent from "../../components/productCataegoryComponent";
import PageDetailCompnent from "../../components/pageDetailComponent";
const productsData = [
    {
      category: 'karbür pantoğraf çeşitleri',
      sizes: [
        { size: 'uzun ölçüler', description: 'Uzun ölçüler, büyük boyutlu ve derin kesimler gerektiren işlemler için tasarlanmıştır. Daha fazla stabilite ve hassasiyet sağlayarak, özellikle derin oyma ve kazıma işlemlerinde yüksek performans sunar.' },
        { size: 'kısa ölçüler', description: 'Kısa ölçüler, hassas ve detaylı işlem gerektiren uygulamalarda tercih edilir. Daha kısa boyutları sayesinde titreşimi azaltır ve kesim esnasında daha fazla kontrol sağlar. Küçük ölçekli gravür ve ince detay işçiliklerinde kullanıma uygundur.' },
        { size: 'delikli ölçüler', description: 'Delikli ölçüler, belirli açılarda veya özel tasarım kesimlerde kullanılmak üzere optimize edilmiştir. Kesim esnasında talaş tahliyesini kolaylaştırarak daha temiz ve pürüzsüz yüzeyler elde etmeye yardımcı olur.' },
      ]
    },
    {
      category: 'karbür freze çeşitleri',
      sizes: [
        { size: 'düz frezeler', description: 'Düz frezeler, yüzey düzleme ve kanal açma işlemleri için kullanılır. Keskin ve düz kesim hatları sayesinde yüksek hassasiyet sunar. Genel frezeleme işlemlerinde yaygın olarak tercih edilir.' },
        { size: 'küre frezeler', description: 'Küre frezeler, yuvarlak ve pürüzsüz yüzeyler oluşturmak için idealdir. 3D şekillendirme, kalıp işleme ve detaylı oyma işlemlerinde kullanılır. Yumuşak geçişler ve kusursuz kıvrımlar elde etmeye yardımcı olur.' },
        { size: 'köşe radyüs frezeler', description: 'Köşe radyüs frezeler, keskin köşeleri yuvarlatmak ve kenarları pürüzsüz hale getirmek için tasarlanmıştır. Metal ve ahşap işleme süreçlerinde, dayanıklılığı artırmak ve köşe aşınmasını azaltmak için kullanılır.' },
        { size: 'konik frezeler', description: 'Konik frezeler, dar alanlarda hassas kesim yapmak ve açılı yüzeyler oluşturmak için idealdir. Özellikle gravür işlemleri, kalıp kesme ve detaylı iç yüzey işlemlerinde tercih edilir.' },
      ]
    }
  ];
export default function UrunDetay() {
    const { category, size } = useParams();
    const formattedCategory = category.replace(/-/g, ' ');
    

    // Ürün kategorisini bul
    const productCategory = productsData.find(product => product.category === formattedCategory);
  
console.log(formattedCategory)
    // Boyuta göre açıklamayı bul
    const productSize = productCategory?.sizes.find(item => item.size.trim().toLowerCase() === size.trim().toLowerCase());

   
      
    return (
        <div>
            <PageDetailCompnent title="Ürünlerimiz" link="Home" subtitle="Ürünlerimiz" />
            <div className="w-[99%]  mt-24 mx-auto text-center">
                {/* Burada ürün detaylarını gösterebilirsin */}
                <div className="w-[80%] mx-auto">
                    <div className="lg:flex mx-auto justify-center gap-1 mb-24">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="w-full h-full"
                        >
                            <div className="group cursor-pointer mx-auto bg-[#fafafa] rounded-2xl shadow-lg p-6 text-center transition-all duration-500 relative ">
                                <div className="absolute z-0 inset-x-0 bottom-0 bg-[#1e73be] rounded-2xl h-0 group-hover:h-full transition-all duration-700 ease-in-out"></div>

                                {/* Hover efektinin arka planını eklemek için */}

                                <div className="relative z-10 -mt-20 flex rounded-full items-center justify-center mx-auto w-32 h-32 bg-white">
                                    <div className="rounded-full w-24 h-24 bg-[#c6c7d9] flex items-center justify-center mx-auto">
                                        <div className="rounded-full w-20 h-20 bg-[#00045f] flex items-center justify-center">
                                            <img
                                                src={"https://pentasan.net/wp-content/uploads/2025/01/Adsiz-tasarim-4.png"}
                                                className="w-14 h-14 object-contain"
                                                alt="icon"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <img
                                    className="w-full h-48 object-cover -mt-12 relative z-1 transition-all duration-500 group-hover:brightness-90"
                                    src={`${process.env.PUBLIC_URL}/img/img/urunu1.jpg`}
                                    alt="worker"
                                />
                                <h2 className="text-2xl font-bold mt-4 relative z-10 group-hover:text-white">{category.replace("-", " ")} - {size}</h2>
                                <p className="text-[#6d6d6d] font-md mt-2 text-md mb-4 relative z-10 group-hover:text-white">
                                {productSize ? productSize.description : 'Açıklama bulunamadı.'}
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}