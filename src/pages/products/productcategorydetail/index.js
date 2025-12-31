import { useNavigate } from "react-router-dom";


import { motion } from "framer-motion";
import ProductCardCompnent from "../../../components/productCardComponent";
import PageDetailCompnent from "../../../components/pageDetailComponent";
function ProductCategoryDetail() {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };

  return (
    <div>
      <PageDetailCompnent title="Ürünlerimiz" link="Home" subtitle="Ürünlerimiz" onClick={handleClick} />
      <div className="w-[99%]  mt-24 mx-auto text-center">
        <div className="w-[80%] mx-auto">
          <h1 className="text-black text-4xl font-semibold mb-20">Uzun Çubuklar</h1>
          <div className="lg:flex mx-auto justify-center gap-1 mb-24">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mx-auto"
            >
              <ProductCardCompnent src={`${process.env.PUBLIC_URL}/img/img/urunu1.jpg`}  subtitle="Geniş ölçekli projeler için dayanıklı ve sağlam bir yapıya sahiptir. Büyük yapılar, ağır montaj işlemleri ve teknik sistemler için özel olarak üretilmiştir. Yüksek dirençli malzemesi sayesinde uzun yıllar dayanıklılığını korur. Montaj kolaylığı sağlayan tasarımı sayesinde, profesyonel veya kişisel projelerde rahatlıkla kullanılabilir."/>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className=" mx-auto lg:mt-0 mt-24"
            >
              <ProductCardCompnent src={`${process.env.PUBLIC_URL}/img/img/urunu2.jpg`} subtitle="Yüksek mukavemeti ve uzun ölçüsü sayesinde büyük yapılar için idealdir. Farklı bağlantı seçenekleriyle uyumlu çalışarak çok yönlü kullanım imkanı sunar. Çeşitli sektörlerde, inşaat ve otomotiv alanlarında tercih edilir. Özel kaplaması sayesinde paslanmaya karşı ekstra koruma sağlar. estetik  açısından üst düzey performans sunan üründür." />
            </motion.div>
            

          </div>
        </div>

       

       

       

        

        <div className="w-[80%] mx-auto">
          <h1 className="text-black text-4xl font-semibold mb-20">Kısa Çubuklar</h1>
          <div className="lg:flex mx-auto justify-center gap-1 mb-24">
          <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-sm mx-auto"
            >
                   <ProductCardCompnent  src={`${process.env.PUBLIC_URL}/img/img/urun3.jpg`}  subtitle="Kompakt yapısı sayesinde dar alanlarda kullanım için uygundur. Küçük boyutuna rağmen oldukça sağlamdır ve hassas montaj işlemlerine olanak tanır. Özellikle küçük ölçekli projelerde, bağlantı noktalarında  kullanılabilir. Yüzeyi özel bir işlemden geçirilerek aşınmaya  karşı dayanıklı hale getirilmiştir." />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-sm mx-auto lg:mt-0 mt-24"
            >
                 <ProductCardCompnent  src={`${process.env.PUBLIC_URL}/img/img/urun4.jpg`} subtitle="Dayanıklı malzemeden üretilmiş olup, yüksek basınca ve dış kuvvetlere karşı direnç gösterir. Esnek kullanım sunarak farklı montaj seçenekleriyle uyum sağlar. Küçük olmasına rağmen güçlü bir taşıma kapasitesine sahiptir. Endüstriyel makinelerden mobilya montajına kadar geniş bir kullanım alanına sahiptir." />
            </motion.div>
            </div>
            <div className="lg:flex mx-auto justify-center gap-1 mb-24">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-sm mx-auto lg:mt-0 mt-24"
            >
                  <ProductCardCompnent  src={`${process.env.PUBLIC_URL}/img/img/urun5.jpg`}  subtitle="Hassas ölçü toleransı sayesinde doğru hizalama gerektiren uygulamalarda mükemmel uyum sağlar. Küçük ama işlevsel tasarımı, teknik sistemlerin bir araya getirilmesi sırasında büyük kolaylık sunar. Aynı zamanda özel kaplaması sayesinde korozyona karşı dirençlidir ve uzun ömürlüdür." />
            </motion.div>  
          
          <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-sm mx-auto lg:mt-0 mt-24"
            >
                   <ProductCardCompnent src={`${process.env.PUBLIC_URL}/img/img/urun6.jpg`} subtitle="Kolay montaj yapılabilmesi için ideal ölçülere sahiptir. Küçük projelerde kullanılabilecek, dayanıklı ve güvenilir bir parçadır. Güçlü iç yapısı sayesinde ağırlık taşıma kapasitesi yüksektir. Mobilya montajından mekanik sistemlere kadar geniş bir kullanım alanına hitap eder." />
            </motion.div> 
            </div>
            <div className="lg:flex mx-auto justify-center gap-1 mb-24">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-sm mx-auto lg:mt-0 mt-24"
            >
                   <ProductCardCompnent src={`${process.env.PUBLIC_URL}/img/img/urun7.jpg`} subtitle="Özel kaplama teknolojisi sayesinde paslanmaya ve çevresel etkilere karşı dayanıklıdır. İç ve dış mekanlarda rahatlıkla kullanılabilir. Montaj sırasında sağlam duruşuyla güven verir ve yıllarca ilk günkü performansını korur. Güçlendirilmiş yüzeyi sayesinde çizilmelere ve darbeye karşı ekstra dirençlidir." />
            </motion.div> 
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-sm mx-auto lg:mt-0 mt-24"
            >
                  <ProductCardCompnent src={`${process.env.PUBLIC_URL}/img/img/urun8.jpg`}  subtitle="Güçlü malzemesi sayesinde yüksek mukavemet sağlar. Yüksek basınca dayanıklı yapısı, endüstriyel uygulamalar ve ağır yük gerektiren montajlar için idealdir. Mekanik sistemlerde, otomotiv sektöründe veya teknik projelerde rahatlıkla kullanılabilir. Yüzeyi pürüzsüz olup, montaj sırasında zarar görmeden uygulanabilir." />
            </motion.div> 
        
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCategoryDetail;
