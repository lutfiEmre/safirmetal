import { useNavigate } from "react-router-dom";


import { motion } from "framer-motion";
import PageDetailCompnent from "../../../../components/pageDetailComponent";
import ProductCardCompnent from "../../../../components/productCardComponent";

function UzunCubuk() {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };

  return (
    <div>
      <PageDetailCompnent title="Ürünlerimiz" link="Home" subtitle="Ürünlerimiz" onClick={handleClick} />
      <div className="w-[99%]  mt-24 mx-auto text-center">
        <div className="w-[80%] mx-auto">
          <h1 className="text-black text-4xl font-semibold mb-20">Uzun Ölçüler</h1>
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

          <h1 className="text-black text-4xl font-semibold mb-20">Kısa Ölçüler</h1>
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

          <h1 className="text-black text-4xl font-semibold mb-20">Delikli Ölçüler</h1>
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

      </div>
    </div>
  );
}

export default UzunCubuk;
