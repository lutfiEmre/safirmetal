import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import PageDetailCompnent from "../../components/pageDetailComponent";
import { motion } from "framer-motion";
import ProductCategoryCompnent from "../../components/productCataegoryComponent";

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function Products() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchProductCategories();
  }, []);

  const fetchProductCategories = async () => {
    try {
      const response = await axios.get(`${API_URL}/content/product-categories`).catch(() => ({ data: { value: [] } }));
      if (response.data && response.data.value && response.data.value.length > 0) {
        // Sıraya göre sırala
        const sorted = response.data.value.sort((a, b) => (a.order || 0) - (b.order || 0));
        setCategories(sorted);
      } else {
        // Varsayılan kategorileri ayarla
        const defaultCategories = [
          { name: "Karbür Pantoğraf Çeşitleri", description: "Karbür pantoğraf uçları, hassas oyma, yazı yazma, işaretleme ve ince gravür işlemlerinde kullanılan dayanıklı kesici uçlardır. Sert metal yapısı sayesinde yüksek aşınma direncine sahiptir ve uzun ömürlü kullanım sunar. Ahşap, alüminyum, pirinç, bakır gibi yumuşak metallerin yanı sıra sert malzemelerde de yüksek performans gösterir. Farklı ölçü ve uç tipleriyle ihtiyaca uygun çözümler sağlar.", image: `${process.env.PUBLIC_URL}/img/img/urunu1.jpg`, order: 0 },
          { name: "Lama Elmas Çeşitleri", description: "Lama elmas, sert ve dayanıklı elmas karbürü metal bir şeridin üzerine yapıştırılmış, genellikle uzun ve ince biçimde kesici veya aşındırıcı eleman olarak kullanılan bir üründür. Ahşap, taş, seramik ya da beton gibi sert yüzeylerde kesme, kanal açma, profil işleme gibi uygulamalarında kullanılır.", image: `${process.env.PUBLIC_URL}/img/img/8.jpg`, order: 1 },
          { name: "Elmas ve Kanal Testere Diş Elmasları", description: "Elmas ve Kanal Testere Diş Elmasları, özellikle ahşap, laminat, PVC, MDF gibi yüzeylerde temiz ve hassas kesim yapmak isteyenlerin kullandığı özel testere bıçaklarıdır. Kanal (oluk) açma, kanal kestiyle groove oluşturma gibi işler için tasarlanırlar.", image: `${process.env.PUBLIC_URL}/img/img/u9.jpg`, order: 2 },
          { name: "Aşındırıcı Diamond Taşlar", description: "Dayanıklı malzemeden üretilmiş olup, yüksek basınca ve dış kuvvetlere karşı direnç gösterir. Esnek kullanım sunarak farklı montaj seçenekleriyle uyum sağlar. Küçük olmasına rağmen güçlü bir taşıma kapasitesine sahiptir. Endüstriyel makinelerden mobilya montajına kadar geniş bir kullanım alanına sahiptir.", image: `${process.env.PUBLIC_URL}/img/img/u20.png`, order: 3 },
          { name: "Elmas aşındırıcı Taşlar", description: "Elmas aşındırıcı taşlar, metal, seramik, beton, cam ya da diğer aşındırıcı veya sert malzemeleri bileme, taşlama, yüzey düzeltme ya da nihai finiş işlemleri için kullanılan yüksek performanslı araçlardır. Elmas tanecikleri (doğal ya da sentetik) içeren bu taşlar, sert bağlayıcılarla desteklenir ve iş parçasına yüksek verim ile malzeme kazandırma / düzeltme sağlar.", image: `${process.env.PUBLIC_URL}/img/img/u10.jpg`, order: 4 },
          { name: "Karbür Freze Çeşitleri", description: "Karbür frezeler; dayanıklı, sert ve yüksek verimli kesim yapan kesici takımlar olup CNC tezgâhları, kalıp işleri, metal frezeleme, oyma, ahşap işleme gibi birçok alanda kullanılır. Aşağıda başlıca freze tipleri, seçim kriterleri ve faydaları yer alıyor.", image: `${process.env.PUBLIC_URL}/img/img/u11.jpg`, order: 5 },
          { name: "Karbür Matkaplar", description: "Karbür matkaplar, endüstriyel delme işlemlerinde yüksek performans sağlayan, dayanıklı ve uzun ömürlü delik açma takımlarıdır. Çelik, paslanmaz çelik, dökme demir, alüminyum gibi sert veya yarı sert malzemelerde kullanılırlar.", image: `${process.env.PUBLIC_URL}/img/img/u12.jpg`, order: 6 },
          { name: "Değiştirilebilir Torna ve Freze Uçları", description: "Değiştirilebilir torna ve freze uçları, CNC makinelerinde kullanılan kesici takımlardır. Bu uçlar, iş parçasının şekline ve işleme gereksinimlerine göre farklı geometrilerde ve malzemelerde üretilir. Karbür, CBN (kübik bor nitrür), seramik ve PCD (elmas) gibi malzemeler, uçların dayanıklılığını ve performansını artırır.", image: `${process.env.PUBLIC_URL}/img/img/u13.webp`, order: 7 },
          { name: "PCD Tornalama Uçları", description: "PCD (Polikristalin Elmas) tornalama uçları, aşındırıcı özelliklere sahip malzemelerin işlenmesinde yüksek performans gösteren kesici takımlardır. Bu uçlar, özellikle alüminyum, bakır, bronz ve diğer demir içermeyen alaşımların işlenmesinde kullanılır. PCD uçlar, yüksek sertlikleri sayesinde uzun ömürlüdür ve yüksek hızda kesim yapabilme kapasitesine sahiptir.", image: `${process.env.PUBLIC_URL}/img/img/u14.webp`, order: 8 },
          { name: "Diş Çekme Kılavuz ve Pafta Çeşitleri", description: "Diş çekme kılavuz ve pafta setleri, vida dişi açma işlemlerinde kullanılan temel el aletleridir. Bu setler, özellikle torna tezgahı bulunmayan ortamlarda, silindirik yüzeylere vida yuvaları açmak amacıyla kullanılır. Kılavuzlar, diş açma işlemini yönlendiren ve düzgün bir diş profili oluşturan araçlardır; paftalar ise bu diş profilini açmak için kullanılan kesici uçlardır.", image: `${process.env.PUBLIC_URL}/img/img/u15.jpg`, order: 9 },
          { name: "Tutucu ve Pens Çeşitleri", description: "Tutucu ve pens çeşitleri, CNC ve torna tezgâhlarında kesici takımların iş miline güvenli ve hassas bir şekilde bağlanmasını sağlayan kritik bileşenlerdir. Bu sistemler, işleme hassasiyetini artırır, titreşimi azaltır ve takım ömrünü uzatır. Aşağıda, yaygın kullanılan tutucu ve pens türlerini açıklamalarıyla birlikte bulabilirsiniz.", image: `${process.env.PUBLIC_URL}/img/img/u16.jpg`, order: 10 },
          { name: "Şerit ve Daire Testereler", description: "Şerit testereler, uzun ve ince bıçakları sayesinde düz, eğri ve karmaşık şekillerin hassas bir şekilde kesilmesini sağlar. Genellikle metal, ahşap ve plastik gibi malzemelerin işlenmesinde kullanılır.", image: `${process.env.PUBLIC_URL}/img/img/u17.webp`, order: 11 },
          { name: "Elmas Testereler", description: "Elmas testereler, sert ve aşındırıcı malzemelerin kesilmesinde yüksek performans sunan özel bıçaklardır. Farklı kullanım alanlarına göre çeşitlenirler ve her biri belirli malzemelere uygun olarak tasarlanmıştır.", image: `${process.env.PUBLIC_URL}/img/img/u18.jpg`, order: 12 },
        ];
        setCategories(defaultCategories);
      }
    } catch (error) {
      console.error('Ürün kategorileri yüklenemedi:', error);
      // Hata durumunda da varsayılan kategorileri göster
      const defaultCategories = [
        { name: "Karbür Pantoğraf Çeşitleri", description: "Karbür pantoğraf uçları, hassas oyma, yazı yazma, işaretleme ve ince gravür işlemlerinde kullanılan dayanıklı kesici uçlardır. Sert metal yapısı sayesinde yüksek aşınma direncine sahiptir ve uzun ömürlü kullanım sunar. Ahşap, alüminyum, pirinç, bakır gibi yumuşak metallerin yanı sıra sert malzemelerde de yüksek performans gösterir. Farklı ölçü ve uç tipleriyle ihtiyaca uygun çözümler sağlar.", image: `${process.env.PUBLIC_URL}/img/img/urunu1.jpg`, order: 0 },
        { name: "Lama Elmas Çeşitleri", description: "Lama elmas, sert ve dayanıklı elmas karbürü metal bir şeridin üzerine yapıştırılmış, genellikle uzun ve ince biçimde kesici veya aşındırıcı eleman olarak kullanılan bir üründür. Ahşap, taş, seramik ya da beton gibi sert yüzeylerde kesme, kanal açma, profil işleme gibi uygulamalarında kullanılır.", image: `${process.env.PUBLIC_URL}/img/img/8.jpg`, order: 1 },
        { name: "Elmas ve Kanal Testere Diş Elmasları", description: "Elmas ve Kanal Testere Diş Elmasları, özellikle ahşap, laminat, PVC, MDF gibi yüzeylerde temiz ve hassas kesim yapmak isteyenlerin kullandığı özel testere bıçaklarıdır. Kanal (oluk) açma, kanal kestiyle groove oluşturma gibi işler için tasarlanırlar.", image: `${process.env.PUBLIC_URL}/img/img/u9.jpg`, order: 2 },
        { name: "Aşındırıcı Diamond Taşlar", description: "Dayanıklı malzemeden üretilmiş olup, yüksek basınca ve dış kuvvetlere karşı direnç gösterir. Esnek kullanım sunarak farklı montaj seçenekleriyle uyum sağlar. Küçük olmasına rağmen güçlü bir taşıma kapasitesine sahiptir. Endüstriyel makinelerden mobilya montajına kadar geniş bir kullanım alanına sahiptir.", image: `${process.env.PUBLIC_URL}/img/img/u20.png`, order: 3 },
        { name: "Elmas aşındırıcı Taşlar", description: "Elmas aşındırıcı taşlar, metal, seramik, beton, cam ya da diğer aşındırıcı veya sert malzemeleri bileme, taşlama, yüzey düzeltme ya da nihai finiş işlemleri için kullanılan yüksek performanslı araçlardır. Elmas tanecikleri (doğal ya da sentetik) içeren bu taşlar, sert bağlayıcılarla desteklenir ve iş parçasına yüksek verim ile malzeme kazandırma / düzeltme sağlar.", image: `${process.env.PUBLIC_URL}/img/img/u10.jpg`, order: 4 },
        { name: "Karbür Freze Çeşitleri", description: "Karbür frezeler; dayanıklı, sert ve yüksek verimli kesim yapan kesici takımlar olup CNC tezgâhları, kalıp işleri, metal frezeleme, oyma, ahşap işleme gibi birçok alanda kullanılır. Aşağıda başlıca freze tipleri, seçim kriterleri ve faydaları yer alıyor.", image: `${process.env.PUBLIC_URL}/img/img/u11.jpg`, order: 5 },
        { name: "Karbür Matkaplar", description: "Karbür matkaplar, endüstriyel delme işlemlerinde yüksek performans sağlayan, dayanıklı ve uzun ömürlü delik açma takımlarıdır. Çelik, paslanmaz çelik, dökme demir, alüminyum gibi sert veya yarı sert malzemelerde kullanılırlar.", image: `${process.env.PUBLIC_URL}/img/img/u12.jpg`, order: 6 },
        { name: "Değiştirilebilir Torna ve Freze Uçları", description: "Değiştirilebilir torna ve freze uçları, CNC makinelerinde kullanılan kesici takımlardır. Bu uçlar, iş parçasının şekline ve işleme gereksinimlerine göre farklı geometrilerde ve malzemelerde üretilir. Karbür, CBN (kübik bor nitrür), seramik ve PCD (elmas) gibi malzemeler, uçların dayanıklılığını ve performansını artırır.", image: `${process.env.PUBLIC_URL}/img/img/u13.webp`, order: 7 },
        { name: "PCD Tornalama Uçları", description: "PCD (Polikristalin Elmas) tornalama uçları, aşındırıcı özelliklere sahip malzemelerin işlenmesinde yüksek performans gösteren kesici takımlardır. Bu uçlar, özellikle alüminyum, bakır, bronz ve diğer demir içermeyen alaşımların işlenmesinde kullanılır. PCD uçlar, yüksek sertlikleri sayesinde uzun ömürlüdür ve yüksek hızda kesim yapabilme kapasitesine sahiptir.", image: `${process.env.PUBLIC_URL}/img/img/u14.webp`, order: 8 },
        { name: "Diş Çekme Kılavuz ve Pafta Çeşitleri", description: "Diş çekme kılavuz ve pafta setleri, vida dişi açma işlemlerinde kullanılan temel el aletleridir. Bu setler, özellikle torna tezgahı bulunmayan ortamlarda, silindirik yüzeylere vida yuvaları açmak amacıyla kullanılır. Kılavuzlar, diş açma işlemini yönlendiren ve düzgün bir diş profili oluşturan araçlardır; paftalar ise bu diş profilini açmak için kullanılan kesici uçlardır.", image: `${process.env.PUBLIC_URL}/img/img/u15.jpg`, order: 9 },
        { name: "Tutucu ve Pens Çeşitleri", description: "Tutucu ve pens çeşitleri, CNC ve torna tezgâhlarında kesici takımların iş miline güvenli ve hassas bir şekilde bağlanmasını sağlayan kritik bileşenlerdir. Bu sistemler, işleme hassasiyetini artırır, titreşimi azaltır ve takım ömrünü uzatır. Aşağıda, yaygın kullanılan tutucu ve pens türlerini açıklamalarıyla birlikte bulabilirsiniz.", image: `${process.env.PUBLIC_URL}/img/img/u16.jpg`, order: 10 },
        { name: "Şerit ve Daire Testereler", description: "Şerit testereler, uzun ve ince bıçakları sayesinde düz, eğri ve karmaşık şekillerin hassas bir şekilde kesilmesini sağlar. Genellikle metal, ahşap ve plastik gibi malzemelerin işlenmesinde kullanılır.", image: `${process.env.PUBLIC_URL}/img/img/u17.webp`, order: 11 },
        { name: "Elmas Testereler", description: "Elmas testereler, sert ve aşındırıcı malzemelerin kesilmesinde yüksek performans sunan özel bıçaklardır. Farklı kullanım alanlarına göre çeşitlenirler ve her biri belirli malzemelere uygun olarak tasarlanmıştır.", image: `${process.env.PUBLIC_URL}/img/img/u18.jpg`, order: 12 },
      ];
      setCategories(defaultCategories);
    }
  };

  const handleClick = () => {
    navigate("/");
  };

  const handleClick1 = () => {
    navigate("/products/uzuncubuk");
  };

  const handleClick2 = () => {
    navigate("/products/kısacubuk");
  };

  const getImageUrl = (image) => {
    if (!image) return `${process.env.PUBLIC_URL}/img/img/urunu1.jpg`; // Varsayılan görsel
    if (image.startsWith('http')) {
      return image; // Dış URL
    }
    if (image.startsWith('/uploads')) {
      return `${API_URL.replace('/api', '')}${image}`; // Backend'den yüklenen görsel
    }
    if (image.startsWith('/')) {
      return `${process.env.PUBLIC_URL}${image}`; // Public klasöründen
    }
    // process.env.PUBLIC_URL ile başlıyorsa direkt döndür
    if (image.includes(process.env.PUBLIC_URL)) {
      return image;
    }
    // Sadece dosya adı ise public klasöründen al
    return `${process.env.PUBLIC_URL}/img/img/${image}`;
  };

  return (
    <div>
      <PageDetailCompnent title="Ürünlerimiz" link="Home" subtitle="Ürünlerimiz" onClick={handleClick} />
      <div className="w-[99%] mt-24 mx-auto text-center">
        {categories.map((category, index) => (
          <div key={index} className="w-[80%] mx-auto mb-24">
            <h1 className="text-black text-4xl font-semibold mb-20">{category.name}</h1>
            <div 
              className="lg:flex mx-auto justify-center gap-1 mb-24"
              onClick={() => {
                if (category.name === "Karbür Pantoğraf Çeşitleri") handleClick1();
                if (category.name === "Karbür Freze Çeşitleri") handleClick2();
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="mx-auto"
              >
                <ProductCategoryCompnent 
                  title={category.name}
                  src={getImageUrl(category.image) || `${process.env.PUBLIC_URL}/img/img/urunu1.jpg`} 
                  subtitle={category.description || ''} 
                />
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
