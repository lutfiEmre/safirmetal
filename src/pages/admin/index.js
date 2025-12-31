import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";
import {
  FiUpload,
  FiSave,
  FiTrash2,
  FiImage,
  FiMail,
  FiPhone,
  FiMapPin,
  FiLogOut,
  FiHome,
  FiSettings,
  FiPlus,
  FiX,
  FiMessageSquare,
  FiPackage,
  FiBarChart,
  FiHelpCircle,
  FiList,
} from "react-icons/fi";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

function AdminPanel() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [activeTab, setActiveTab] = useState("contact");
  const [contactInfo, setContactInfo] = useState({
    address: "",
    city: "",
    phone1: "",
    phone2: "",
    email: "",
    mapLatitude: "",
    mapLongitude: "",
    whatsapp: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageKey, setImageKey] = useState("");
  const [imageDescription, setImageDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [siteContents, setSiteContents] = useState([]);

  // Carousel yönetimi
  const [carouselImages, setCarouselImages] = useState([]);
  const [carouselTexts, setCarouselTexts] = useState([
    {
      title: "üretimde mükemmellik",
      subtitle: "SAFİR İLE ÜRETİMİNİZE DEĞER KATIN",
      description:
        "Dünya standartlarında ağır metal ve karbür üretimiyle sektörünüzde fark yaratın.",
    },
    {
      title: "dayanıklı çözümler",
      subtitle: "AĞIR METAL ÜRETİMİNDE GÜVENİLİRLİK",
      description:
        "Şirketimiz, endüstriyel üretim süreçleriniz için yüksek dayanıklılığa sahip ağır metal ve karbür çözümleri sunar.",
    },
  ]);

  // Hakkımızda görselleri
  const [aboutImages, setAboutImages] = useState([]);

  // Partner logoları
  const [partnerLogos, setPartnerLogos] = useState([]);

  // Ana sayfa hakkımızda görselleri
  const [homeAboutImages, setHomeAboutImages] = useState({
    main: "",
    small: "",
  });

  // Mesajlar
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);

  // Ürün kategorileri
  const [productCategories, setProductCategories] = useState([]);

  // Ürün kartları için icon görseli (tüm ürünler için ortak)
  const [productIconImage, setProductIconImage] = useState(
    "https://pentasan.net/wp-content/uploads/2025/01/Adsiz-tasarim-4.png"
  );

  // Hizmetler
  const [services, setServices] = useState([
    {
      subtitle: "Kalite ve Güven",
      description:
        "Yüksek performanslı, dayanıklı ürünlerimizle sektörün ihtiyaçlarını karşılıyoruz.",
    },
    {
      subtitle: "Teknoloji ve Yenilik",
      description:
        "Ar-Ge yatırımlarımız sayesinde, en yeni üretim teknolojilerini kullanarak verimli ve yüksek hassasiyetli çözümler sunuyoruz.",
    },
  ]);
  const [servicesImages, setServicesImages] = useState({ main: "", small: "" });

  // İstatistikler
  const [stats, setStats] = useState([
    { value: "1.24k", label: "Başarılı Projeler" },
    { value: "1.24k", label: "Memnun Müşteri" },
    { value: "20+", label: "Uzman Ekip" },
    { value: "100%", label: "Kaliteli Ürünler" },
  ]);

  // SSS
  const [faqs, setFaqs] = useState([
    {
      title: "1. Safir hangi ürünleri üretmektedir?",
      content:
        "Safir, ağır metal ve karbür ürünleri başta olmak üzere, otomotiv, savunma ve havacılık sektörlerine yönelik çeşitli yüksek kaliteli endüstriyel çözümler sunmaktadır.",
    },
    {
      title: "2. Ürünlerinizin dayanıklılığı nasıl garanti ediliyor?",
      content:
        "Tüm ürünlerimiz, uluslararası kalite standartlarına uygun olarak üretilmekte ve dayanıklılık testlerinden geçirilmektedir.",
    },
    {
      title: "3. Minimum sipariş miktarınız nedir?",
      content:
        "Minimum sipariş miktarı, ürün tipine ve özelleştirilmiş ihtiyaçlara göre değişiklik göstermektedir.",
    },
    {
      title: "4. Sipariş teslim süreniz ne kadar?",
      content:
        "Sipariş teslim süresi, ürün türüne, özelleştirme gereksinimlerine ve miktara bağlı olarak değişiklik gösterebilir.",
    },
  ]);

  useEffect(() => {
    fetchContactInfo();
    fetchSiteContents();
    fetchCarouselData();
    fetchAboutImages();
    fetchPartnerLogos();
    fetchHomeAboutImages();
    fetchMessages();
    fetchProductCategories();
    fetchServices();
    fetchStats();
    fetchFAQs();

    // Her 30 saniyede bir mesajları kontrol et
    const interval = setInterval(() => {
      fetchMessages();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
    toast.success("Çıkış yapıldı");
  };

  const fetchContactInfo = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/contact`);
      setContactInfo(response.data);
    } catch (error) {
      console.error("İletişim bilgileri yüklenemedi:", error);
      toast.error("İletişim bilgileri yüklenemedi");
    } finally {
      setLoading(false);
    }
  };

  const fetchSiteContents = async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/content`);
      setSiteContents(response.data);
    } catch (error) {
      console.error("Site içerikleri yüklenemedi:", error);
    }
  };

  const fetchCarouselData = async () => {
    try {
      const imagesRes = await axios
        .get(`${API_URL}/content/carousel-images`)
        .catch(() => ({ data: { value: [] } }));
      const textsRes = await axios
        .get(`${API_URL}/content/carousel-texts`)
        .catch(() => ({ data: { value: [] } }));

      const defaultTexts = [
        {
          title: "üretimde mükemmellik",
          subtitle: "SAFİR İLE ÜRETİMİNİZE DEĞER KATIN",
          description:
            "Dünya standartlarında ağır metal ve karbür üretimiyle sektörünüzde fark yaratın.",
        },
        {
          title: "dayanıklı çözümler",
          subtitle: "AĞIR METAL ÜRETİMİNDE GÜVENİLİRLİK",
          description:
            "Şirketimiz, endüstriyel üretim süreçleriniz için yüksek dayanıklılığa sahip ağır metal ve karbür çözümleri sunar.",
        },
      ];

      if (
        imagesRes.data &&
        imagesRes.data.value &&
        imagesRes.data.value.length > 0
      ) {
        setCarouselImages(imagesRes.data.value);
      } else {
        setCarouselImages([]);
      }

      if (
        textsRes.data &&
        textsRes.data.value &&
        textsRes.data.value.length > 0
      ) {
        setCarouselTexts(textsRes.data.value);
      } else {
        setCarouselTexts(defaultTexts);
      }
    } catch (error) {
      console.error("Carousel verileri yüklenemedi:", error);
      // Hata durumunda varsayılan değerleri ayarla
      setCarouselTexts([
        {
          title: "üretimde mükemmellik",
          subtitle: "SAFİR İLE ÜRETİMİNİZE DEĞER KATIN",
          description:
            "Dünya standartlarında ağır metal ve karbür üretimiyle sektörünüzde fark yaratın.",
        },
        {
          title: "dayanıklı çözümler",
          subtitle: "AĞIR METAL ÜRETİMİNDE GÜVENİLİRLİK",
          description:
            "Şirketimiz, endüstriyel üretim süreçleriniz için yüksek dayanıklılığa sahip ağır metal ve karbür çözümleri sunar.",
        },
      ]);
    }
  };

  const fetchAboutImages = async () => {
    try {
      const res = await axios
        .get(`${API_URL}/content/about-images`)
        .catch(() => ({ data: { value: [] } }));
      setAboutImages(res.data.value || []);
    } catch (error) {
      console.error("Hakkımızda görselleri yüklenemedi:", error);
    }
  };

  const fetchPartnerLogos = async () => {
    try {
      const res = await axios
        .get(`${API_URL}/content/partner-logos`)
        .catch(() => ({ data: { value: [] } }));
      setPartnerLogos(res.data.value || []);
    } catch (error) {
      console.error("Partner logoları yüklenemedi:", error);
    }
  };

  const fetchHomeAboutImages = async () => {
    try {
      const mainRes = await axios
        .get(`${API_URL}/content/home-about-main`)
        .catch(() => ({ data: { value: "" } }));
      const smallRes = await axios
        .get(`${API_URL}/content/home-about-small`)
        .catch(() => ({ data: { value: "" } }));
      setHomeAboutImages({
        main: mainRes.data.value || "",
        small: smallRes.data.value || "",
      });
    } catch (error) {
      console.error("Ana sayfa hakkımızda görselleri yüklenemedi:", error);
    }
  };

  const saveCarouselData = async () => {
    try {
      setLoading(true);
      await axios.post(`${API_URL}/admin/content`, {
        key: "carousel-images",
        value: carouselImages,
        type: "array",
      });
      await axios.post(`${API_URL}/admin/content`, {
        key: "carousel-texts",
        value: carouselTexts,
        type: "array",
      });
      toast.success("Carousel verileri kaydedildi!");
    } catch (error) {
      toast.error("Kayıt başarısız!");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const uploadCarouselImage = async (file, index) => {
    const formData = new FormData();
    formData.append("image", file);
    formData.append("key", `carousel-image-${index}`);

    try {
      const response = await axios.post(`${API_URL}/images/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const newImages = [...carouselImages];
      newImages[index] = response.data.imageUrl;
      setCarouselImages(newImages);
      await axios.post(`${API_URL}/admin/content`, {
        key: "carousel-images",
        value: newImages,
        type: "array",
      });
      toast.success("Görsel yüklendi!");
    } catch (error) {
      toast.error("Görsel yüklenemedi!");
    }
  };

  // Mesajları getir
  const fetchMessages = async () => {
    try {
      const response = await axios.get(`${API_URL}/messages`);
      if (response.data && Array.isArray(response.data)) {
        setMessages(response.data);
        const unread = response.data.filter((m) => !m.read).length;
        setUnreadCount(unread);
      } else {
        setMessages([]);
        setUnreadCount(0);
      }
    } catch (error) {
      console.error("Mesajlar yüklenemedi:", error);
      setMessages([]);
      setUnreadCount(0);
    }
  };

  // Ürün kategorilerini getir
  const fetchProductCategories = async () => {
    try {
      const response = await axios
        .get(`${API_URL}/content/product-categories`)
        .catch(() => ({ data: { value: [] } }));
      if (
        response.data &&
        response.data.value &&
        response.data.value.length > 0
      ) {
        setProductCategories(response.data.value);
      } else {
        // Varsayılan kategorileri yükle (API'de veri yoksa)
        const defaultCategories = [
          {
            name: "Karbür Pantoğraf Çeşitleri",
            description:
              "Karbür pantoğraf uçları, hassas oyma, yazı yazma, işaretleme ve ince gravür işlemlerinde kullanılan dayanıklı kesici uçlardır. Sert metal yapısı sayesinde yüksek aşınma direncine sahiptir ve uzun ömürlü kullanım sunar. Ahşap, alüminyum, pirinç, bakır gibi yumuşak metallerin yanı sıra sert malzemelerde de yüksek performans gösterir. Farklı ölçü ve uç tipleriyle ihtiyaca uygun çözümler sağlar.",
            image: `${process.env.PUBLIC_URL}/img/img/urunu1.jpg`,
            order: 0,
            products: [],
          },
          {
            name: "Lama Elmas Çeşitleri",
            description:
              "Lama elmas, sert ve dayanıklı elmas karbürü metal bir şeridin üzerine yapıştırılmış, genellikle uzun ve ince biçimde kesici veya aşındırıcı eleman olarak kullanılan bir üründür. Ahşap, taş, seramik ya da beton gibi sert yüzeylerde kesme, kanal açma, profil işleme gibi uygulamalarında kullanılır.",
            image: `${process.env.PUBLIC_URL}/img/img/8.jpg`,
            order: 1,
            products: [],
          },
          {
            name: "Elmas ve Kanal Testere Diş Elmasları",
            description:
              "Elmas ve Kanal Testere Diş Elmasları, özellikle ahşap, laminat, PVC, MDF gibi yüzeylerde temiz ve hassas kesim yapmak isteyenlerin kullandığı özel testere bıçaklarıdır. Kanal (oluk) açma, kanal kestiyle groove oluşturma gibi işler için tasarlanırlar.",
            image: `${process.env.PUBLIC_URL}/img/img/u9.jpg`,
            order: 2,
            products: [],
          },
          {
            name: "Aşındırıcı Diamond Taşlar",
            description:
              "Dayanıklı malzemeden üretilmiş olup, yüksek basınca ve dış kuvvetlere karşı direnç gösterir. Esnek kullanım sunarak farklı montaj seçenekleriyle uyum sağlar. Küçük olmasına rağmen güçlü bir taşıma kapasitesine sahiptir. Endüstriyel makinelerden mobilya montajına kadar geniş bir kullanım alanına sahiptir.",
            image: `${process.env.PUBLIC_URL}/img/img/u20.png`,
            order: 3,
            products: [],
          },
          {
            name: "Elmas aşındırıcı Taşlar",
            description:
              "Elmas aşındırıcı taşlar, metal, seramik, beton, cam ya da diğer aşındırıcı veya sert malzemeleri bileme, taşlama, yüzey düzeltme ya da nihai finiş işlemleri için kullanılan yüksek performanslı araçlardır. Elmas tanecikleri (doğal ya da sentetik) içeren bu taşlar, sert bağlayıcılarla desteklenir ve iş parçasına yüksek verim ile malzeme kazandırma / düzeltme sağlar.",
            image: `${process.env.PUBLIC_URL}/img/img/u10.jpg`,
            order: 4,
            products: [],
          },
          {
            name: "Karbür Freze Çeşitleri",
            description:
              "Karbür frezeler; dayanıklı, sert ve yüksek verimli kesim yapan kesici takımlar olup CNC tezgâhları, kalıp işleri, metal frezeleme, oyma, ahşap işleme gibi birçok alanda kullanılır. Aşağıda başlıca freze tipleri, seçim kriterleri ve faydaları yer alıyor.",
            image: `${process.env.PUBLIC_URL}/img/img/u11.jpg`,
            order: 5,
            products: [],
          },
          {
            name: "Karbür Matkaplar",
            description:
              "Karbür matkaplar, endüstriyel delme işlemlerinde yüksek performans sağlayan, dayanıklı ve uzun ömürlü delik açma takımlarıdır. Çelik, paslanmaz çelik, dökme demir, alüminyum gibi sert veya yarı sert malzemelerde kullanılırlar.",
            image: `${process.env.PUBLIC_URL}/img/img/u12.jpg`,
            order: 6,
            products: [],
          },
          {
            name: "Değiştirilebilir Torna ve Freze Uçları",
            description:
              "Değiştirilebilir torna ve freze uçları, CNC makinelerinde kullanılan kesici takımlardır. Bu uçlar, iş parçasının şekline ve işleme gereksinimlerine göre farklı geometrilerde ve malzemelerde üretilir. Karbür, CBN (kübik bor nitrür), seramik ve PCD (elmas) gibi malzemeler, uçların dayanıklılığını ve performansını artırır.",
            image: `${process.env.PUBLIC_URL}/img/img/u13.webp`,
            order: 7,
            products: [],
          },
          {
            name: "PCD Tornalama Uçları",
            description:
              "PCD (Polikristalin Elmas) tornalama uçları, aşındırıcı özelliklere sahip malzemelerin işlenmesinde yüksek performans gösteren kesici takımlardır. Bu uçlar, özellikle alüminyum, bakır, bronz ve diğer demir içermeyen alaşımların işlenmesinde kullanılır. PCD uçlar, yüksek sertlikleri sayesinde uzun ömürlüdür ve yüksek hızda kesim yapabilme kapasitesine sahiptir.",
            image: `${process.env.PUBLIC_URL}/img/img/u14.webp`,
            order: 8,
            products: [],
          },
          {
            name: "Diş Çekme Kılavuz ve Pafta Çeşitleri",
            description:
              "Diş çekme kılavuz ve pafta setleri, vida dişi açma işlemlerinde kullanılan temel el aletleridir. Bu setler, özellikle torna tezgahı bulunmayan ortamlarda, silindirik yüzeylere vida yuvaları açmak amacıyla kullanılır. Kılavuzlar, diş açma işlemini yönlendiren ve düzgün bir diş profili oluşturan araçlardır; paftalar ise bu diş profilini açmak için kullanılan kesici uçlardır.",
            image: `${process.env.PUBLIC_URL}/img/img/u15.jpg`,
            order: 9,
            products: [],
          },
          {
            name: "Tutucu ve Pens Çeşitleri",
            description:
              "Tutucu ve pens çeşitleri, CNC ve torna tezgâhlarında kesici takımların iş miline güvenli ve hassas bir şekilde bağlanmasını sağlayan kritik bileşenlerdir. Bu sistemler, işleme hassasiyetini artırır, titreşimi azaltır ve takım ömrünü uzatır. Aşağıda, yaygın kullanılan tutucu ve pens türlerini açıklamalarıyla birlikte bulabilirsiniz.",
            image: `${process.env.PUBLIC_URL}/img/img/u16.jpg`,
            order: 10,
            products: [],
          },
          {
            name: "Şerit ve Daire Testereler",
            description:
              "Şerit testereler, uzun ve ince bıçakları sayesinde düz, eğri ve karmaşık şekillerin hassas bir şekilde kesilmesini sağlar. Genellikle metal, ahşap ve plastik gibi malzemelerin işlenmesinde kullanılır.",
            image: `${process.env.PUBLIC_URL}/img/img/u17.webp`,
            order: 11,
            products: [],
          },
          {
            name: "Elmas Testereler",
            description:
              "Elmas testereler, sert ve aşındırıcı malzemelerin kesilmesinde yüksek performans sunan özel bıçaklardır. Farklı kullanım alanlarına göre çeşitlenirler ve her biri belirli malzemelere uygun olarak tasarlanmıştır.",
            image: `${process.env.PUBLIC_URL}/img/img/u18.jpg`,
            order: 12,
            products: [],
          },
        ];
        setProductCategories(defaultCategories);
      }

      // Icon görselini getir
      const iconRes = await axios
        .get(`${API_URL}/content/product-icon-image`)
        .catch(() => ({ data: { value: "" } }));
      if (iconRes.data && iconRes.data.value) {
        setProductIconImage(iconRes.data.value);
      }
    } catch (error) {
      console.error("Ürün kategorileri yüklenemedi:", error);
      // Hata durumunda varsayılan kategorileri yükle
      const defaultCategories = [
        {
          name: "Karbür Pantoğraf Çeşitleri",
          description:
            "Karbür pantoğraf uçları, hassas oyma, yazı yazma, işaretleme ve ince gravür işlemlerinde kullanılan dayanıklı kesici uçlardır. Sert metal yapısı sayesinde yüksek aşınma direncine sahiptir ve uzun ömürlü kullanım sunar. Ahşap, alüminyum, pirinç, bakır gibi yumuşak metallerin yanı sıra sert malzemelerde de yüksek performans gösterir. Farklı ölçü ve uç tipleriyle ihtiyaca uygun çözümler sağlar.",
          image: `${process.env.PUBLIC_URL}/img/img/urunu1.jpg`,
          order: 0,
          products: [],
        },
        {
          name: "Lama Elmas Çeşitleri",
          description:
            "Lama elmas, sert ve dayanıklı elmas karbürü metal bir şeridin üzerine yapıştırılmış, genellikle uzun ve ince biçimde kesici veya aşındırıcı eleman olarak kullanılan bir üründür. Ahşap, taş, seramik ya da beton gibi sert yüzeylerde kesme, kanal açma, profil işleme gibi uygulamalarında kullanılır.",
          image: `${process.env.PUBLIC_URL}/img/img/8.jpg`,
          order: 1,
          products: [],
        },
        {
          name: "Elmas ve Kanal Testere Diş Elmasları",
          description:
            "Elmas ve Kanal Testere Diş Elmasları, özellikle ahşap, laminat, PVC, MDF gibi yüzeylerde temiz ve hassas kesim yapmak isteyenlerin kullandığı özel testere bıçaklarıdır. Kanal (oluk) açma, kanal kestiyle groove oluşturma gibi işler için tasarlanırlar.",
          image: `${process.env.PUBLIC_URL}/img/img/u9.jpg`,
          order: 2,
          products: [],
        },
        {
          name: "Aşındırıcı Diamond Taşlar",
          description:
            "Dayanıklı malzemeden üretilmiş olup, yüksek basınca ve dış kuvvetlere karşı direnç gösterir. Esnek kullanım sunarak farklı montaj seçenekleriyle uyum sağlar. Küçük olmasına rağmen güçlü bir taşıma kapasitesine sahiptir. Endüstriyel makinelerden mobilya montajına kadar geniş bir kullanım alanına sahiptir.",
          image: `${process.env.PUBLIC_URL}/img/img/u20.png`,
          order: 3,
          products: [],
        },
        {
          name: "Elmas aşındırıcı Taşlar",
          description:
            "Elmas aşındırıcı taşlar, metal, seramik, beton, cam ya da diğer aşındırıcı veya sert malzemeleri bileme, taşlama, yüzey düzeltme ya da nihai finiş işlemleri için kullanılan yüksek performanslı araçlardır. Elmas tanecikleri (doğal ya da sentetik) içeren bu taşlar, sert bağlayıcılarla desteklenir ve iş parçasına yüksek verim ile malzeme kazandırma / düzeltme sağlar.",
          image: `${process.env.PUBLIC_URL}/img/img/u10.jpg`,
          order: 4,
          products: [],
        },
        {
          name: "Karbür Freze Çeşitleri",
          description:
            "Karbür frezeler; dayanıklı, sert ve yüksek verimli kesim yapan kesici takımlar olup CNC tezgâhları, kalıp işleri, metal frezeleme, oyma, ahşap işleme gibi birçok alanda kullanılır. Aşağıda başlıca freze tipleri, seçim kriterleri ve faydaları yer alıyor.",
          image: `${process.env.PUBLIC_URL}/img/img/u11.jpg`,
          order: 5,
          products: [],
        },
        {
          name: "Karbür Matkaplar",
          description:
            "Karbür matkaplar, endüstriyel delme işlemlerinde yüksek performans sağlayan, dayanıklı ve uzun ömürlü delik açma takımlarıdır. Çelik, paslanmaz çelik, dökme demir, alüminyum gibi sert veya yarı sert malzemelerde kullanılırlar.",
          image: `${process.env.PUBLIC_URL}/img/img/u12.jpg`,
          order: 6,
          products: [],
        },
        {
          name: "Değiştirilebilir Torna ve Freze Uçları",
          description:
            "Değiştirilebilir torna ve freze uçları, CNC makinelerinde kullanılan kesici takımlardır. Bu uçlar, iş parçasının şekline ve işleme gereksinimlerine göre farklı geometrilerde ve malzemelerde üretilir. Karbür, CBN (kübik bor nitrür), seramik ve PCD (elmas) gibi malzemeler, uçların dayanıklılığını ve performansını artırır.",
          image: `${process.env.PUBLIC_URL}/img/img/u13.webp`,
          order: 7,
          products: [],
        },
        {
          name: "PCD Tornalama Uçları",
          description:
            "PCD (Polikristalin Elmas) tornalama uçları, aşındırıcı özelliklere sahip malzemelerin işlenmesinde yüksek performans gösteren kesici takımlardır. Bu uçlar, özellikle alüminyum, bakır, bronz ve diğer demir içermeyen alaşımların işlenmesinde kullanılır. PCD uçlar, yüksek sertlikleri sayesinde uzun ömürlüdür ve yüksek hızda kesim yapabilme kapasitesine sahiptir.",
          image: `${process.env.PUBLIC_URL}/img/img/u14.webp`,
          order: 8,
          products: [],
        },
        {
          name: "Diş Çekme Kılavuz ve Pafta Çeşitleri",
          description:
            "Diş çekme kılavuz ve pafta setleri, vida dişi açma işlemlerinde kullanılan temel el aletleridir. Bu setler, özellikle torna tezgahı bulunmayan ortamlarda, silindirik yüzeylere vida yuvaları açmak amacıyla kullanılır. Kılavuzlar, diş açma işlemini yönlendiren ve düzgün bir diş profili oluşturan araçlardır; paftalar ise bu diş profilini açmak için kullanılan kesici uçlardır.",
          image: `${process.env.PUBLIC_URL}/img/img/u15.jpg`,
          order: 9,
          products: [],
        },
        {
          name: "Tutucu ve Pens Çeşitleri",
          description:
            "Tutucu ve pens çeşitleri, CNC ve torna tezgâhlarında kesici takımların iş miline güvenli ve hassas bir şekilde bağlanmasını sağlayan kritik bileşenlerdir. Bu sistemler, işleme hassasiyetini artırır, titreşimi azaltır ve takım ömrünü uzatır. Aşağıda, yaygın kullanılan tutucu ve pens türlerini açıklamalarıyla birlikte bulabilirsiniz.",
          image: `${process.env.PUBLIC_URL}/img/img/u16.jpg`,
          order: 10,
          products: [],
        },
        {
          name: "Şerit ve Daire Testereler",
          description:
            "Şerit testereler, uzun ve ince bıçakları sayesinde düz, eğri ve karmaşık şekillerin hassas bir şekilde kesilmesini sağlar. Genellikle metal, ahşap ve plastik gibi malzemelerin işlenmesinde kullanılır.",
          image: `${process.env.PUBLIC_URL}/img/img/u17.webp`,
          order: 11,
          products: [],
        },
        {
          name: "Elmas Testereler",
          description:
            "Elmas testereler, sert ve aşındırıcı malzemelerin kesilmesinde yüksek performans sunan özel bıçaklardır. Farklı kullanım alanlarına göre çeşitlenirler ve her biri belirli malzemelere uygun olarak tasarlanmıştır.",
          image: `${process.env.PUBLIC_URL}/img/img/u18.jpg`,
          order: 12,
          products: [],
        },
      ];
      setProductCategories(defaultCategories);
    }
  };

  // Hizmetleri getir
  const fetchServices = async () => {
    try {
      const servicesRes = await axios
        .get(`${API_URL}/content/services`)
        .catch(() => ({ data: { value: [] } }));
      const mainImgRes = await axios
        .get(`${API_URL}/content/services-main-image`)
        .catch(() => ({ data: { value: "" } }));
      const smallImgRes = await axios
        .get(`${API_URL}/content/services-small-image`)
        .catch(() => ({ data: { value: "" } }));

      if (
        servicesRes.data &&
        servicesRes.data.value &&
        servicesRes.data.value.length > 0
      ) {
        setServices(servicesRes.data.value);
      } else {
        // Varsayılan hizmetleri ayarla
        setServices([
          {
            subtitle: "Kalite ve Güven",
            description:
              "Yüksek performanslı, dayanıklı ürünlerimizle sektörün ihtiyaçlarını karşılıyoruz.",
          },
          {
            subtitle: "Teknoloji ve Yenilik",
            description:
              "Ar-Ge yatırımlarımız sayesinde, en yeni üretim teknolojilerini kullanarak verimli ve yüksek hassasiyetli çözümler sunuyoruz.",
          },
        ]);
      }

      setServicesImages({
        main: mainImgRes.data?.value || "",
        small: smallImgRes.data?.value || "",
      });
    } catch (error) {
      console.error("Hizmetler yüklenemedi:", error);
      // Hata durumunda varsayılan hizmetleri ayarla
      setServices([
        {
          subtitle: "Kalite ve Güven",
          description:
            "Yüksek performanslı, dayanıklı ürünlerimizle sektörün ihtiyaçlarını karşılıyoruz.",
        },
        {
          subtitle: "Teknoloji ve Yenilik",
          description:
            "Ar-Ge yatırımlarımız sayesinde, en yeni üretim teknolojilerini kullanarak verimli ve yüksek hassasiyetli çözümler sunuyoruz.",
        },
      ]);
    }
  };

  // İstatistikleri getir
  const fetchStats = async () => {
    try {
      const response = await axios
        .get(`${API_URL}/content/stats`)
        .catch(() => ({
          data: {
            value: [
              { value: "1.24k", label: "Başarılı Projeler" },
              { value: "1.24k", label: "Memnun Müşteri" },
              { value: "20+", label: "Uzman Ekip" },
              { value: "100%", label: "Kaliteli Ürünler" },
            ],
          },
        }));
      if (
        response.data &&
        response.data.value &&
        response.data.value.length > 0
      ) {
        setStats(response.data.value);
      } else {
        // Varsayılan değerleri ayarla
        setStats([
          { value: "1.24k", label: "Başarılı Projeler" },
          { value: "1.24k", label: "Memnun Müşteri" },
          { value: "20+", label: "Uzman Ekip" },
          { value: "100%", label: "Kaliteli Ürünler" },
        ]);
      }
    } catch (error) {
      console.error("İstatistikler yüklenemedi:", error);
      // Hata durumunda varsayılan değerleri ayarla
      setStats([
        { value: "1.24k", label: "Başarılı Projeler" },
        { value: "1.24k", label: "Memnun Müşteri" },
        { value: "20+", label: "Uzman Ekip" },
        { value: "100%", label: "Kaliteli Ürünler" },
      ]);
    }
  };

  // SSS'leri getir
  const fetchFAQs = async () => {
    try {
      const response = await axios
        .get(`${API_URL}/content/faqs`)
        .catch(() => ({ data: { value: [] } }));
      if (
        response.data &&
        response.data.value &&
        response.data.value.length > 0
      ) {
        setFaqs(response.data.value);
      } else {
        // Varsayılan SSS'leri ayarla
        setFaqs([
          {
            title: "1. Safir hangi ürünleri üretmektedir?",
            content:
              "Safir, ağır metal ve karbür ürünleri başta olmak üzere, otomotiv, savunma ve havacılık sektörlerine yönelik çeşitli yüksek kaliteli endüstriyel çözümler sunmaktadır.",
          },
          {
            title: "2. Ürünlerinizin dayanıklılığı nasıl garanti ediliyor?",
            content:
              "Tüm ürünlerimiz, uluslararası kalite standartlarına uygun olarak üretilmekte ve dayanıklılık testlerinden geçirilmektedir.",
          },
          {
            title: "3. Minimum sipariş miktarınız nedir?",
            content:
              "Minimum sipariş miktarı, ürün tipine ve özelleştirilmiş ihtiyaçlara göre değişiklik göstermektedir.",
          },
          {
            title: "4. Sipariş teslim süreniz ne kadar?",
            content:
              "Sipariş teslim süresi, ürün türüne, özelleştirme gereksinimlerine ve miktara bağlı olarak değişiklik gösterebilir.",
          },
        ]);
      }
    } catch (error) {
      console.error("SSS yüklenemedi:", error);
      // Hata durumunda varsayılan SSS'leri ayarla
      setFaqs([
        {
          title: "1. Safir hangi ürünleri üretmektedir?",
          content:
            "Safir, ağır metal ve karbür ürünleri başta olmak üzere, otomotiv, savunma ve havacılık sektörlerine yönelik çeşitli yüksek kaliteli endüstriyel çözümler sunmaktadır.",
        },
        {
          title: "2. Ürünlerinizin dayanıklılığı nasıl garanti ediliyor?",
          content:
            "Tüm ürünlerimiz, uluslararası kalite standartlarına uygun olarak üretilmekte ve dayanıklılık testlerinden geçirilmektedir.",
        },
        {
          title: "3. Minimum sipariş miktarınız nedir?",
          content:
            "Minimum sipariş miktarı, ürün tipine ve özelleştirilmiş ihtiyaçlara göre değişiklik göstermektedir.",
        },
        {
          title: "4. Sipariş teslim süreniz ne kadar?",
          content:
            "Sipariş teslim süresi, ürün türüne, özelleştirme gereksinimlerine ve miktara bağlı olarak değişiklik gösterebilir.",
        },
      ]);
    }
  };

  // Mesajı okundu işaretle
  const markAsRead = async (messageId) => {
    try {
      await axios.put(`${API_URL}/messages/${messageId}/read`);
      fetchMessages();
    } catch (error) {
      toast.error("Hata oluştu");
    }
  };

  // Mesajı yanıtlandı işaretle
  const markAsReplied = async (messageId) => {
    try {
      await axios.put(`${API_URL}/messages/${messageId}/replied`);
      fetchMessages();
      toast.success("Mesaj yanıtlandı olarak işaretlendi");
    } catch (error) {
      toast.error("Hata oluştu");
    }
  };

  // Mesajı sil
  const deleteMessage = async (messageId) => {
    if (!window.confirm("Bu mesajı silmek istediğinize emin misiniz?")) {
      return;
    }
    try {
      await axios.delete(`${API_URL}/messages/${messageId}`);
      fetchMessages();
      setSelectedMessage(null);
      toast.success("Mesaj silindi");
    } catch (error) {
      toast.error("Mesaj silinemedi");
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await axios.put(`${API_URL}/contact`, contactInfo);
      toast.success("İletişim bilgileri başarıyla güncellendi!");
    } catch (error) {
      toast.error("Güncelleme başarısız!");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error("Dosya boyutu 10MB'dan küçük olmalıdır");
        return;
      }
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = async (e) => {
    e.preventDefault();
    if (!selectedImage) {
      toast.error("Lütfen bir görsel seçin");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("image", selectedImage);
    if (imageKey) {
      formData.append("key", imageKey);
    }
    if (imageDescription) {
      formData.append("description", imageDescription);
    }

    try {
      const response = await axios.post(`${API_URL}/images/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Görsel başarıyla yüklendi!");
      setSelectedImage(null);
      setImagePreview(null);
      setImageKey("");
      setImageDescription("");
      e.target.reset();
      fetchSiteContents();
    } catch (error) {
      toast.error(error.response?.data?.error || "Görsel yükleme başarısız!");
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteImage = async (key) => {
    if (!window.confirm("Bu görseli silmek istediğinize emin misiniz?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/images/${key}`);
      toast.success("Görsel silindi!");
      fetchSiteContents();
    } catch (error) {
      toast.error("Görsel silinemedi!");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Admin Panel
            </h1>
            <p className="text-gray-600">
              Site içeriklerini ve görselleri yönetin
            </p>
            {user && (
              <p className="text-sm text-gray-500 mt-1">
                Hoş geldiniz, Safir Metal Yetkilisi
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate("/")}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 flex items-center"
            >
              <FiHome className="mr-2" />
              Ana Sayfa
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 flex items-center"
            >
              <FiLogOut className="mr-2" />
              Çıkış
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab("contact")}
              className={`px-6 py-3 font-medium ${
                activeTab === "contact"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              <FiMail className="inline mr-2" />
              İletişim Bilgileri
            </button>
            <button
              onClick={() => setActiveTab("images")}
              className={`px-6 py-3 font-medium ${
                activeTab === "images"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              <FiImage className="inline mr-2" />
              Görsel Yönetimi
            </button>
            <button
              onClick={() => setActiveTab("carousel")}
              className={`px-6 py-3 font-medium ${
                activeTab === "carousel"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              <FiSettings className="inline mr-2" />
              Carousel
            </button>
            <button
              onClick={() => setActiveTab("messages")}
              className={`px-6 py-3 font-medium ${
                activeTab === "messages"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              <FiMessageSquare className="inline mr-2" />
              Mesajlar{" "}
              {unreadCount > 0 && (
                <span className="ml-1 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`px-6 py-3 font-medium ${
                activeTab === "products"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              <FiPackage className="inline mr-2" />
              Ürünler
            </button>
            <button
              onClick={() => setActiveTab("content")}
              className={`px-6 py-3 font-medium ${
                activeTab === "content"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              <FiList className="inline mr-2" />
              İçerikler
            </button>
          </div>
        </div>

        {/* İletişim Bilgileri Tab */}
        {activeTab === "contact" && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <FiMail className="mr-2" />
              İletişim Bilgileri
            </h2>
            <form onSubmit={handleContactSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FiMapPin className="inline mr-1" />
                    Adres
                  </label>
                  <input
                    type="text"
                    value={contactInfo.address}
                    onChange={(e) =>
                      setContactInfo({
                        ...contactInfo,
                        address: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Şehir
                  </label>
                  <input
                    type="text"
                    value={contactInfo.city}
                    onChange={(e) =>
                      setContactInfo({ ...contactInfo, city: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FiPhone className="inline mr-1" />
                    Telefon 1
                  </label>
                  <input
                    type="text"
                    value={contactInfo.phone1}
                    onChange={(e) =>
                      setContactInfo({ ...contactInfo, phone1: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefon 2
                  </label>
                  <input
                    type="text"
                    value={contactInfo.phone2}
                    onChange={(e) =>
                      setContactInfo({ ...contactInfo, phone2: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FiMail className="inline mr-1" />
                    E-posta
                  </label>
                  <input
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) =>
                      setContactInfo({ ...contactInfo, email: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    WhatsApp
                  </label>
                  <input
                    type="text"
                    value={contactInfo.whatsapp}
                    onChange={(e) =>
                      setContactInfo({
                        ...contactInfo,
                        whatsapp: e.target.value,
                      })
                    }
                    placeholder="905324634576"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Harita Enlem
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={contactInfo.mapLatitude}
                    onChange={(e) =>
                      setContactInfo({
                        ...contactInfo,
                        mapLatitude: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Harita Boylam
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={contactInfo.mapLongitude}
                    onChange={(e) =>
                      setContactInfo({
                        ...contactInfo,
                        mapLongitude: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 flex items-center"
              >
                <FiSave className="mr-2" />
                {loading ? "Kaydediliyor..." : "Kaydet"}
              </button>
            </form>
          </div>
        )}

        {/* Görsel Yönetimi Tab */}
        {activeTab === "images" && (
          <div className="space-y-6">
            {/* Görsel Yükleme Formu */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <FiUpload className="mr-2" />
                Yeni Görsel Yükle
              </h2>
              <form onSubmit={handleImageUpload}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Görsel Seçin (Max 10MB)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    required
                  />
                  {imagePreview && (
                    <div className="mt-4">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="max-w-xs rounded-md shadow-md"
                      />
                    </div>
                  )}
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Görsel Anahtarı (Opsiyonel) - Bu görselin hangi bölümde
                    kullanılacağını belirtin
                  </label>
                  <input
                    type="text"
                    value={imageKey}
                    onChange={(e) => setImageKey(e.target.value)}
                    placeholder="örn: homepage-banner, logo, hero-image, carousel-image-1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Örnekler: <br />
                    • carousel-image-0, carousel-image-1 → Ana sayfa carousel
                    görselleri
                    <br />
                    • home-about-main, home-about-small → Ana sayfa hakkımızda
                    görselleri
                    <br />
                    • about-image-1, about-image-2, about-image-3 → Hakkımızda
                    sayfası görselleri
                    <br />
                    • partner-logo-1, partner-logo-2 → Partner logoları
                    <br />
                    • services-main-image, services-small-image → Hizmetler
                    bölümü görselleri
                    <br />• product-category-0, product-category-1 → Ürün
                    kategori görselleri
                  </p>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Açıklama (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    value={imageDescription}
                    onChange={(e) => setImageDescription(e.target.value)}
                    placeholder="Görsel hakkında kısa açıklama"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={uploading || !selectedImage}
                  className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400 flex items-center"
                >
                  <FiUpload className="mr-2" />
                  {uploading ? "Yükleniyor..." : "Görseli Yükle"}
                </button>
              </form>
            </div>

            {/* Yüklenen Görseller Listesi */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">
                Yüklenen Görseller
              </h2>
              <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800 font-semibold mb-2">
                  📌 Görsel Kullanım Rehberi:
                </p>
                <ul className="text-xs text-blue-700 space-y-1 list-disc list-inside">
                  <li>
                    <strong>carousel-image-0, carousel-image-1</strong> → Ana
                    sayfa carousel görselleri (2 adet)
                  </li>
                  <li>
                    <strong>home-about-main, home-about-small</strong> → Ana
                    sayfa hakkımızda bölümü görselleri
                  </li>
                  <li>
                    <strong>about-image-1, about-image-2, about-image-3</strong>{" "}
                    → Hakkımızda sayfası görselleri
                  </li>
                  <li>
                    <strong>
                      partner-logo-1, partner-logo-2, partner-logo-3,
                      partner-logo-4
                    </strong>{" "}
                    → Partner logoları
                  </li>
                  <li>
                    <strong>services-main-image, services-small-image</strong> →
                    Hizmetler bölümü görselleri
                  </li>
                  <li>
                    <strong>product-category-0, product-category-1, ...</strong>{" "}
                    → Ürün kategori görselleri
                  </li>
                </ul>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    key: "carousel-image-0",
                    label: "Carousel Görsel 1",
                    info: "Ana sayfa Carousel",
                  },
                  {
                    key: "carousel-image-1",
                    label: "Carousel Görsel 2",
                    info: "Ana sayfa Carousel",
                  },
                  {
                    key: "home-about-main",
                    label: "Ana Sayfa Hakkımızda (Büyük)",
                    info: "Ana sayfa Hakkımızda",
                  },
                  {
                    key: "home-about-small",
                    label: "Ana Sayfa Hakkımızda (Küçük)",
                    info: "Ana sayfa Hakkımızda",
                  },
                  {
                    key: "about-image-1",
                    label: "Hakkımızda Görsel 1",
                    info: "/about",
                  },
                  {
                    key: "about-image-2",
                    label: "Hakkımızda Görsel 2",
                    info: "/about",
                  },
                  {
                    key: "about-image-3",
                    label: "Hakkımızda Görsel 3",
                    info: "/about",
                  },
                  {
                    key: "partner-logo-1",
                    label: "Partner Logo 1",
                    info: "Ana sayfa partner",
                  },
                  {
                    key: "partner-logo-2",
                    label: "Partner Logo 2",
                    info: "Ana sayfa partner",
                  },
                  {
                    key: "partner-logo-3",
                    label: "Partner Logo 3",
                    info: "Ana sayfa partner",
                  },
                  {
                    key: "partner-logo-4",
                    label: "Partner Logo 4",
                    info: "Ana sayfa partner",
                  },
                  {
                    key: "services-main-image",
                    label: "Hizmetler Ana Görsel",
                    info: "Hizmetler",
                  },
                  {
                    key: "services-small-image",
                    label: "Hizmetler Küçük Görsel",
                    info: "Hizmetler",
                  },
                  {
                    key: "product-icon-image",
                    label: "Ürün Kartları Icon",
                    info: "Tüm ürünler",
                  },
                  ...Array.from({ length: 8 }).map((_, i) => ({
                    key: `product-category-${i}`,
                    label: `Ürün Kategori Görsel ${i + 1}`,
                    info: "/products",
                  })),
                ].map((item) => {
                  const content = siteContents.find(
                    (c) => c.key === item.key && c.type === "image"
                  );
                  const imageUrl = content?.value || "";
                  const fallbackImages = {
                    "carousel-image-0": "/img/img/1.jpg",
                    "carousel-image-1": "/img/img/2.jpg",
                    "home-about-main": "/img/img/3.jpg",
                    "home-about-small": "/img/img/4.jpg",
                    "about-image-1": "/img/img/5.jpg",
                    "about-image-2": "/img/img/6.jpg",
                    "about-image-3": "/img/img/7.jpg",
                    "partner-logo-1": "/img/logo/logo1.png",
                    "partner-logo-2": "/img/logo/logo1.png",
                    "partner-logo-3": "/img/logo/logo1.png",
                    "partner-logo-4": "/img/logo/logo1.png",
                    "services-main-image": "/img/img/8.jpg",
                    "services-small-image": "/img/img/9.webp",
                    "product-icon-image": "/img/img/img1.jpg",
                    "product-category-0": "/img/img/urunu1.jpg",
                    "product-category-1": "/img/img/8.jpg",
                    "product-category-2": "/img/img/u9.jpg",
                    "product-category-3": "/img/img/u20.png",
                    "product-category-4": "/img/img/u10.jpg",
                    "product-category-5": "/img/img/u11.jpg",
                    "product-category-6": "/img/img/u12.jpg",
                    "product-category-7": "/img/img/u13.webp",
                  };
                  const resolvedUrl = imageUrl
                    ? imageUrl.startsWith("http")
                      ? imageUrl
                      : imageUrl.startsWith("/img")
                      ? `${process.env.PUBLIC_URL}${imageUrl}`
                      : `${API_URL.replace("/api", "")}${imageUrl}`
                    : fallbackImages[item.key]
                    ? `${process.env.PUBLIC_URL}${fallbackImages[item.key]}`
                    : "";
                  return (
                    <div
                      key={item.key}
                      className="border border-gray-200 rounded-lg p-4 bg-gray-50 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-gray-800">
                            {item.label}
                          </p>
                          <p className="text-blue-600 text-xs mt-1 font-semibold">
                            📍 {item.info}
                          </p>
                          <p className="text-xs text-gray-500">{item.key}</p>
                        </div>
                        {imageUrl && (
                          <button
                            onClick={() => handleDeleteImage(item.key)}
                            className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 flex items-center"
                          >
                            <FiTrash2 className="mr-1" />
                            Sil
                          </button>
                        )}
                      </div>
                      <div className="w-full h-40 bg-white border border-gray-200 rounded-md flex items-center justify-center overflow-hidden">
                        {resolvedUrl ? (
                          <img
                            src={resolvedUrl}
                            alt={item.label}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-gray-400 text-sm">
                            Görsel yok
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 space-y-2 sm:space-y-0">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={async (e) => {
                            const file = e.target.files[0];
                            if (file) {
                              const formData = new FormData();
                              formData.append("image", file);
                              formData.append("key", item.key);
                              try {
                                await axios.post(
                                  `${API_URL}/images/upload`,
                                  formData,
                                  {
                                    headers: {
                                      "Content-Type": "multipart/form-data",
                                    },
                                  }
                                );
                                await fetchSiteContents();
                                toast.success("Görsel yüklendi!");
                              } catch (error) {
                                toast.error("Yükleme başarısız!");
                              }
                            }
                          }}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md"
                        />
                        {imageUrl && (
                          <button
                            onClick={() => handleDeleteImage(item.key)}
                            className="px-3 py-2 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                          >
                            Kaldır
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Carousel Tab */}
        {activeTab === "carousel" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">
                Ana Sayfa Carousel Yönetimi
              </h2>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>📌 Carousel Nedir?</strong> Ana sayfanın en üstündeki
                  kaydırılabilir görsel ve metin bölümüdür. 2 adet görsel ve her
                  görsel için başlık, alt başlık ve açıklama metinleri
                  ekleyebilirsiniz.
                </p>
              </div>

              {/* Carousel Görselleri */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">
                  Carousel Görselleri (Ana sayfa üst bölüm)
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  2 adet görsel yükleyebilirsiniz. Görsel anahtarları:{" "}
                  <strong>carousel-image-0</strong> ve{" "}
                  <strong>carousel-image-1</strong>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[0, 1].map((index) => {
                    const key = `carousel-image-${index}`;
                    const fallback =
                      index === 0 ? "/img/img/1.jpg" : "/img/img/2.jpg";
                    const imageUrl = carouselImages[index] || "";
                    const resolved = imageUrl
                      ? imageUrl.startsWith("http")
                        ? imageUrl
                        : imageUrl.startsWith("/img")
                        ? `${process.env.PUBLIC_URL}${imageUrl}`
                        : `${API_URL.replace("/api", "")}${imageUrl}`
                      : `${process.env.PUBLIC_URL}${fallback}`;
                    return (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-lg p-4 space-y-3"
                      >
                        <label className="block text-sm font-medium text-gray-700">
                          Carousel Görsel {index + 1} ({key})
                        </label>
                        <div className="w-full h-48 bg-gray-50 border border-gray-200 rounded-md flex items-center justify-center overflow-hidden">
                          <img
                            src={resolved}
                            alt={`Carousel ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 space-y-2 sm:space-y-0">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files[0];
                              if (file) uploadCarouselImage(file, index);
                            }}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md"
                          />
                          {imageUrl && (
                            <button
                              onClick={() => {
                                const newImages = [...carouselImages];
                                newImages[index] = "";
                                setCarouselImages(newImages);
                              }}
                              className="px-3 py-2 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                            >
                              <FiX className="inline mr-1" /> Kaldır
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Carousel Metinleri */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">
                  Carousel Metinleri
                </h3>
                {carouselTexts.map((text, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4 mb-4"
                  >
                    <h4 className="font-semibold mb-3">Slide {index + 1}</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Başlık
                        </label>
                        <input
                          type="text"
                          value={text.title}
                          onChange={(e) => {
                            const newTexts = [...carouselTexts];
                            newTexts[index].title = e.target.value;
                            setCarouselTexts(newTexts);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                          placeholder="Başlık"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Alt Başlık
                        </label>
                        <input
                          type="text"
                          value={text.subtitle}
                          onChange={(e) => {
                            const newTexts = [...carouselTexts];
                            newTexts[index].subtitle = e.target.value;
                            setCarouselTexts(newTexts);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                          placeholder="Alt başlık"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Açıklama
                        </label>
                        <textarea
                          value={text.description}
                          onChange={(e) => {
                            const newTexts = [...carouselTexts];
                            newTexts[index].description = e.target.value;
                            setCarouselTexts(newTexts);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                          rows="3"
                          placeholder="Açıklama"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={saveCarouselData}
                disabled={loading}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 flex items-center"
              >
                <FiSave className="mr-2" />
                {loading ? "Kaydediliyor..." : "Carousel Verilerini Kaydet"}
              </button>
            </div>
          </div>
        )}

        {/* Hakkımızda Tab */}
        {activeTab === "about" && (
          <div className="space-y-6">
            {/* Ana Sayfa Hakkımızda Görselleri */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <FiImage className="mr-2" />
                Ana Sayfa Hakkımızda Görselleri
              </h2>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>📌 Bu bölüm:</strong> Ana sayfadaki "Hakkımızda"
                  bölümünde kullanılan görselleri yönetir. Görsel anahtarları:{" "}
                  <strong>home-about-main</strong> (büyük görsel) ve{" "}
                  <strong>home-about-small</strong> (küçük görsel)
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Ana Görsel (home-about-main)
                  </label>
                  <div className="w-full h-48 bg-gray-50 border border-gray-200 rounded-md flex items-center justify-center overflow-hidden">
                    {homeAboutImages.main ? (
                      <img
                        src={`${API_URL.replace("/api", "")}${
                          homeAboutImages.main
                        }`}
                        alt="Ana görsel"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-400 text-sm">Görsel yok</span>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 space-y-2 sm:space-y-0">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files[0];
                        if (file) {
                          const formData = new FormData();
                          formData.append("image", file);
                          formData.append("key", "home-about-main");
                          try {
                            const res = await axios.post(
                              `${API_URL}/images/upload`,
                              formData,
                              {
                                headers: {
                                  "Content-Type": "multipart/form-data",
                                },
                              }
                            );
                            setHomeAboutImages({
                              ...homeAboutImages,
                              main: res.data.imageUrl,
                            });
                            await axios.post(`${API_URL}/admin/content`, {
                              key: "home-about-main",
                              value: res.data.imageUrl,
                              type: "image",
                            });
                            toast.success("Görsel yüklendi!");
                          } catch (error) {
                            toast.error("Yükleme başarısız!");
                          }
                        }
                      }}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    />
                    {homeAboutImages.main && (
                      <button
                        onClick={() =>
                          setHomeAboutImages({ ...homeAboutImages, main: "" })
                        }
                        className="px-3 py-2 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                      >
                        <FiX className="inline mr-1" /> Kaldır
                      </button>
                    )}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Küçük Görsel (home-about-small)
                  </label>
                  <div className="w-full h-48 bg-gray-50 border border-gray-200 rounded-md flex items-center justify-center overflow-hidden">
                    {homeAboutImages.small ? (
                      <img
                        src={`${API_URL.replace("/api", "")}${
                          homeAboutImages.small
                        }`}
                        alt="Küçük görsel"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-400 text-sm">Görsel yok</span>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 space-y-2 sm:space-y-0">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files[0];
                        if (file) {
                          const formData = new FormData();
                          formData.append("image", file);
                          formData.append("key", "home-about-small");
                          try {
                            const res = await axios.post(
                              `${API_URL}/images/upload`,
                              formData,
                              {
                                headers: {
                                  "Content-Type": "multipart/form-data",
                                },
                              }
                            );
                            setHomeAboutImages({
                              ...homeAboutImages,
                              small: res.data.imageUrl,
                            });
                            await axios.post(`${API_URL}/admin/content`, {
                              key: "home-about-small",
                              value: res.data.imageUrl,
                              type: "image",
                            });
                            toast.success("Görsel yüklendi!");
                          } catch (error) {
                            toast.error("Yükleme başarısız!");
                          }
                        }
                      }}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    />
                    {homeAboutImages.small && (
                      <button
                        onClick={() =>
                          setHomeAboutImages({ ...homeAboutImages, small: "" })
                        }
                        className="px-3 py-2 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                      >
                        <FiX className="inline mr-1" /> Kaldır
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Hakkımızda Sayfası Görselleri */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <FiImage className="mr-2" />
                Hakkımızda Sayfası Görselleri (/about)
              </h2>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>📌 Bu bölüm:</strong> "/about" sayfasında kullanılan
                  görselleri yönetir. 3 adet görsel yükleyebilirsiniz. Görsel
                  anahtarları: <strong>about-image-1</strong>,{" "}
                  <strong>about-image-2</strong>, <strong>about-image-3</strong>
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[0, 1, 2].map((index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hakkımızda Görsel {index + 1} (1-1.png, 2-1.png, 3-1.png)
                    </label>
                    {aboutImages[index] ? (
                      <div>
                        <img
                          src={`${API_URL.replace("/api", "")}${
                            aboutImages[index]
                          }`}
                          alt={`About ${index + 1}`}
                          className="w-full h-48 object-cover rounded-md mb-2"
                        />
                        <button
                          onClick={() => {
                            const newImages = [...aboutImages];
                            newImages[index] = "";
                            setAboutImages(newImages);
                          }}
                          className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                        >
                          <FiX className="inline mr-1" /> Kaldır
                        </button>
                      </div>
                    ) : (
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const formData = new FormData();
                            formData.append("image", file);
                            formData.append("key", `about-image-${index + 1}`);
                            try {
                              const res = await axios.post(
                                `${API_URL}/images/upload`,
                                formData,
                                {
                                  headers: {
                                    "Content-Type": "multipart/form-data",
                                  },
                                }
                              );
                              const newImages = [...aboutImages];
                              newImages[index] = res.data.imageUrl;
                              setAboutImages(newImages);
                              await axios.post(`${API_URL}/admin/content`, {
                                key: "about-images",
                                value: newImages,
                                type: "array",
                              });
                              toast.success("Görsel yüklendi!");
                            } catch (error) {
                              toast.error("Yükleme başarısız!");
                            }
                          }
                        }}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                      />
                    )}
                  </div>
                ))}
              </div>
              <button
                onClick={async () => {
                  try {
                    await axios.post(`${API_URL}/admin/content`, {
                      key: "about-images",
                      value: aboutImages,
                      type: "array",
                    });
                    toast.success("Görseller kaydedildi!");
                  } catch (error) {
                    toast.error("Kayıt başarısız!");
                  }
                }}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <FiSave className="inline mr-2" /> Kaydet
              </button>
            </div>

            {/* Partner Logoları */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <FiImage className="mr-2" />
                Partner Logoları
              </h2>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>📌 Bu bölüm:</strong> Ana sayfada partner/ortak
                  logolarını yönetir. 4 adet logo yükleyebilirsiniz. Görsel
                  anahtarları: <strong>partner-logo-1</strong>,{" "}
                  <strong>partner-logo-2</strong>,{" "}
                  <strong>partner-logo-3</strong>,{" "}
                  <strong>partner-logo-4</strong>
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                {[0, 1, 2, 3].map((index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Logo {index + 1}
                    </label>
                    {partnerLogos[index] ? (
                      <div>
                        <img
                          src={`${API_URL.replace("/api", "")}${
                            partnerLogos[index]
                          }`}
                          alt={`Partner ${index + 1}`}
                          className="w-full h-24 object-contain rounded-md mb-2"
                        />
                        <button
                          onClick={() => {
                            const newLogos = [...partnerLogos];
                            newLogos[index] = "";
                            setPartnerLogos(newLogos);
                          }}
                          className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                        >
                          <FiX className="inline mr-1" /> Kaldır
                        </button>
                      </div>
                    ) : (
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const formData = new FormData();
                            formData.append("image", file);
                            formData.append("key", `partner-logo-${index + 1}`);
                            try {
                              const res = await axios.post(
                                `${API_URL}/images/upload`,
                                formData,
                                {
                                  headers: {
                                    "Content-Type": "multipart/form-data",
                                  },
                                }
                              );
                              const newLogos = [...partnerLogos];
                              newLogos[index] = res.data.imageUrl;
                              setPartnerLogos(newLogos);
                              await axios.post(`${API_URL}/admin/content`, {
                                key: "partner-logos",
                                value: newLogos,
                                type: "array",
                              });
                              toast.success("Logo yüklendi!");
                            } catch (error) {
                              toast.error("Yükleme başarısız!");
                            }
                          }
                        }}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                      />
                    )}
                  </div>
                ))}
              </div>
              <button
                onClick={async () => {
                  try {
                    await axios.post(`${API_URL}/admin/content`, {
                      key: "partner-logos",
                      value: partnerLogos,
                      type: "array",
                    });
                    toast.success("Logolar kaydedildi!");
                  } catch (error) {
                    toast.error("Kayıt başarısız!");
                  }
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <FiSave className="inline mr-2" /> Kaydet
              </button>
            </div>
          </div>
        )}

        {/* Mesajlar Tab */}
        {activeTab === "messages" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold flex items-center">
                  <FiMessageSquare className="mr-2" />
                  Gelen Mesajlar
                </h2>
                {unreadCount > 0 && (
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                    {unreadCount} Okunmamış
                  </span>
                )}
              </div>

              {messages.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  Henüz mesaj yok
                </p>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message._id}
                      className={`border rounded-lg p-4 cursor-pointer transition ${
                        !message.read
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200"
                      } ${
                        selectedMessage?._id === message._id
                          ? "ring-2 ring-blue-500"
                          : ""
                      }`}
                      onClick={() => {
                        setSelectedMessage(message);
                        if (!message.read) markAsRead(message._id);
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg">
                              {message.name}
                            </h3>
                            {!message.read && (
                              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded">
                                Yeni
                              </span>
                            )}
                            {message.replied && (
                              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
                                Yanıtlandı
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 text-sm mb-1">
                            <FiMail className="inline mr-1" />
                            {message.email}
                          </p>
                          <p className="text-gray-600 text-sm mb-2">
                            <FiPhone className="inline mr-1" />
                            {message.phone}
                          </p>
                          <p className="text-gray-700 mt-2 line-clamp-2">
                            {message.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-2">
                            {new Date(message.createdAt).toLocaleString(
                              "tr-TR"
                            )}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 ml-4">
                          {!message.replied && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                markAsReplied(message._id);
                              }}
                              className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600"
                            >
                              Yanıtlandı
                            </button>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteMessage(message._id);
                            }}
                            className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                          >
                            <FiTrash2 className="inline mr-1" />
                            Sil
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mesaj Detayı */}
            {selectedMessage && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold">Mesaj Detayı</h3>
                  <button
                    onClick={() => setSelectedMessage(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <FiX className="w-6 h-6" />
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Ad Soyad
                    </label>
                    <p className="text-gray-900">{selectedMessage.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      E-posta
                    </label>
                    <p className="text-gray-900">{selectedMessage.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Telefon
                    </label>
                    <p className="text-gray-900">{selectedMessage.phone}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Mesaj
                    </label>
                    <p className="text-gray-900 whitespace-pre-wrap">
                      {selectedMessage.message}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Tarih
                    </label>
                    <p className="text-gray-900">
                      {new Date(selectedMessage.createdAt).toLocaleString(
                        "tr-TR"
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Ürünler Tab */}
        {activeTab === "products" && (
          <div className="space-y-6">
            {/* Ürün Icon Görseli (Tüm ürünler için ortak) */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <FiImage className="mr-2" />
                Ürün Kartları Icon Görseli
              </h2>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>📌 Bu görsel:</strong> Tüm ürün kartlarının üst
                  kısmında görünen icon görselidir. Tüm ürünler için ortak
                  kullanılır.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  {productIconImage && !productIconImage.startsWith("http") ? (
                    <div>
                      <img
                        src={`${API_URL.replace(
                          "/api",
                          ""
                        )}${productIconImage}`}
                        alt="Icon"
                        className="w-32 h-32 object-contain rounded-md mb-2"
                      />
                      <button
                        onClick={() =>
                          setProductIconImage(
                            "https://pentasan.net/wp-content/uploads/2025/01/Adsiz-tasarim-4.png"
                          )
                        }
                        className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                      >
                        <FiX className="inline mr-1" /> Varsayılana Dön
                      </button>
                    </div>
                  ) : (
                    <div>
                      <img
                        src={productIconImage}
                        alt="Icon"
                        className="w-32 h-32 object-contain rounded-md mb-2 border border-gray-300"
                      />
                      <p className="text-sm text-gray-600 mb-2">
                        URL: {productIconImage}
                      </p>
                      <input
                        type="text"
                        value={productIconImage}
                        onChange={(e) => setProductIconImage(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="Icon görsel URL'i"
                      />
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const formData = new FormData();
                        formData.append("image", file);
                        formData.append("key", "product-icon-image");
                        try {
                          const res = await axios.post(
                            `${API_URL}/images/upload`,
                            formData,
                            {
                              headers: {
                                "Content-Type": "multipart/form-data",
                              },
                            }
                          );
                          setProductIconImage(res.data.imageUrl);
                          await axios.post(`${API_URL}/admin/content`, {
                            key: "product-icon-image",
                            value: res.data.imageUrl,
                            type: "image",
                          });
                          toast.success("Icon görseli yüklendi!");
                        } catch (error) {
                          toast.error("Yükleme başarısız!");
                        }
                      }
                    }}
                    className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>
            </div>

            {/* Ürün Kategorileri */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <FiPackage className="mr-2" />
                Ürün Kategorileri ve Alt Ürünler Yönetimi
              </h2>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800 mb-2">
                  <strong>📌 Bu bölüm:</strong> "/products" sayfasında görünen
                  ürün kategorilerini ve her kategori altındaki ürünleri
                  yönetir.
                </p>
                <p className="text-sm text-blue-800">
                  Her kategori için: <strong>Kategori adı</strong>,{" "}
                  <strong>Açıklama</strong>, <strong>Görsel</strong> ve{" "}
                  <strong>Sıra numarası</strong> belirleyebilirsiniz. Her
                  kategori altında <strong>alt ürünler</strong> ekleyebilir ve
                  her alt ürün için <strong>başlık</strong>,{" "}
                  <strong>açıklama</strong> ve <strong>görsel</strong>{" "}
                  yönetebilirsiniz.
                </p>
              </div>

              <div className="space-y-6">
                {productCategories.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500 mb-4">
                      Henüz kategori eklenmemiş
                    </p>
                    <button
                      onClick={() => {
                        const newCategory = {
                          name: "",
                          description: "",
                          image: "",
                          order: productCategories.length,
                          products: [],
                        };
                        setProductCategories([
                          ...productCategories,
                          newCategory,
                        ]);
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      <FiPlus className="inline mr-2" />
                      Yeni Kategori Ekle
                    </button>
                  </div>
                ) : (
                  productCategories.map((category, index) => (
                    <div
                      key={index}
                      className="border-2 border-gray-300 rounded-lg p-6 mb-6"
                    >
                      <h3 className="text-xl font-semibold mb-4 text-blue-600">
                        Kategori {index + 1}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Kategori Adı
                          </label>
                          <input
                            type="text"
                            value={category.name || ""}
                            onChange={(e) => {
                              const updated = [...productCategories];
                              updated[index].name = e.target.value;
                              setProductCategories(updated);
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            placeholder="örn: Karbür Pantoğraf Çeşitleri"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Sıra
                          </label>
                          <input
                            type="number"
                            value={
                              category.order !== undefined
                                ? category.order
                                : index
                            }
                            onChange={(e) => {
                              const updated = [...productCategories];
                              updated[index].order = parseInt(e.target.value);
                              setProductCategories(updated);
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Kategori Açıklaması
                          </label>
                          <textarea
                            value={category.description || ""}
                            onChange={(e) => {
                              const updated = [...productCategories];
                              updated[index].description = e.target.value;
                              setProductCategories(updated);
                            }}
                            rows="3"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md"
                            placeholder="Kategori açıklaması"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Kategori Görseli
                          </label>
                          {category.image ? (
                            <div>
                              <img
                                src={(() => {
                                  const imgUrl = category.image;
                                  if (!imgUrl) return "";
                                  // Dış URL
                                  if (imgUrl.startsWith("http")) {
                                    return imgUrl;
                                  }
                                  // Backend'den yüklenen görsel
                                  if (imgUrl.startsWith("/uploads")) {
                                    return `${API_URL.replace(
                                      "/api",
                                      ""
                                    )}${imgUrl}`;
                                  }
                                  // process.env.PUBLIC_URL ile başlıyorsa direkt döndür
                                  if (
                                    imgUrl.includes(
                                      process.env.PUBLIC_URL || ""
                                    )
                                  ) {
                                    return imgUrl;
                                  }
                                  // Public klasöründen
                                  if (imgUrl.startsWith("/")) {
                                    return `${
                                      process.env.PUBLIC_URL || ""
                                    }${imgUrl}`;
                                  }
                                  // Sadece dosya adı ise
                                  return `${
                                    process.env.PUBLIC_URL || ""
                                  }/img/img/${imgUrl}`;
                                })()}
                                alt={category.name}
                                className="w-full h-48 object-cover rounded-md mb-2"
                                onError={(e) => {
                                  e.target.src = `${
                                    process.env.PUBLIC_URL || ""
                                  }/img/img/urunu1.jpg`;
                                }}
                              />
                              <button
                                onClick={() => {
                                  const updated = [...productCategories];
                                  updated[index].image = "";
                                  setProductCategories(updated);
                                }}
                                className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                              >
                                <FiX className="inline mr-1" /> Kaldır
                              </button>
                            </div>
                          ) : (
                            <input
                              type="file"
                              accept="image/*"
                              onChange={async (e) => {
                                const file = e.target.files[0];
                                if (file) {
                                  const formData = new FormData();
                                  formData.append("image", file);
                                  formData.append(
                                    "key",
                                    `product-category-${index}`
                                  );
                                  try {
                                    const res = await axios.post(
                                      `${API_URL}/images/upload`,
                                      formData,
                                      {
                                        headers: {
                                          "Content-Type": "multipart/form-data",
                                        },
                                      }
                                    );
                                    const updated = [...productCategories];
                                    updated[index].image = res.data.imageUrl;
                                    setProductCategories(updated);
                                    toast.success("Görsel yüklendi!");
                                  } catch (error) {
                                    toast.error("Yükleme başarısız!");
                                  }
                                }
                              }}
                              className="w-full px-4 py-2 border border-gray-300 rounded-md"
                            />
                          )}
                        </div>
                      </div>

                      {/* Alt Ürünler */}
                      <div className="mt-6 border-t pt-4">
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="text-lg font-semibold">Alt Ürünler</h4>
                          <button
                            onClick={() => {
                              const updated = [...productCategories];
                              if (!updated[index].products) {
                                updated[index].products = [];
                              }
                              updated[index].products.push({
                                name: "",
                                title: "",
                                description: "",
                                image: "",
                              });
                              setProductCategories(updated);
                            }}
                            className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                          >
                            <FiPlus className="inline mr-1" /> Alt Ürün Ekle
                          </button>
                        </div>

                        {category.products && category.products.length > 0 ? (
                          <div className="space-y-4">
                            {category.products.map((product, productIndex) => (
                              <div
                                key={productIndex}
                                className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                              >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                      Alt Ürün Adı
                                    </label>
                                    <input
                                      type="text"
                                      value={product.name || ""}
                                      onChange={(e) => {
                                        const updated = [...productCategories];
                                        updated[index].products[
                                          productIndex
                                        ].name = e.target.value;
                                        // Otomatik olarak başlık oluştur (kategori adı - alt ürün adı)
                                        if (
                                          updated[index].name &&
                                          e.target.value
                                        ) {
                                          updated[index].products[
                                            productIndex
                                          ].title = `${updated[
                                            index
                                          ].name.toLowerCase()} - ${
                                            e.target.value
                                          }`;
                                        }
                                        setProductCategories(updated);
                                      }}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                      placeholder="örn: Uzun Ölçüler"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                      Kart Başlığı (Görünen Başlık)
                                    </label>
                                    <input
                                      type="text"
                                      value={product.title || ""}
                                      onChange={(e) => {
                                        const updated = [...productCategories];
                                        updated[index].products[
                                          productIndex
                                        ].title = e.target.value;
                                        setProductCategories(updated);
                                      }}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                      placeholder="örn: karbür pantoğraf-çeşitleri - Uzun Ölçüler"
                                    />
                                  </div>
                                  <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                      Açıklama
                                    </label>
                                    <textarea
                                      value={product.description || ""}
                                      onChange={(e) => {
                                        const updated = [...productCategories];
                                        updated[index].products[
                                          productIndex
                                        ].description = e.target.value;
                                        setProductCategories(updated);
                                      }}
                                      rows="2"
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                      placeholder="Ürün açıklaması"
                                    />
                                  </div>
                                  <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                      Ürün Görseli
                                    </label>
                                    {product.image ? (
                                      <div>
                                        <img
                                          src={(() => {
                                            const imgUrl = product.image;
                                            if (!imgUrl) return "";
                                            // Dış URL
                                            if (imgUrl.startsWith("http")) {
                                              return imgUrl;
                                            }
                                            // Backend'den yüklenen görsel
                                            if (imgUrl.startsWith("/uploads")) {
                                              return `${API_URL.replace(
                                                "/api",
                                                ""
                                              )}${imgUrl}`;
                                            }
                                            // process.env.PUBLIC_URL ile başlıyorsa direkt döndür
                                            if (
                                              imgUrl.includes(
                                                process.env.PUBLIC_URL || ""
                                              )
                                            ) {
                                              return imgUrl;
                                            }
                                            // Public klasöründen
                                            if (imgUrl.startsWith("/")) {
                                              return `${
                                                process.env.PUBLIC_URL || ""
                                              }${imgUrl}`;
                                            }
                                            // Sadece dosya adı ise
                                            return `${
                                              process.env.PUBLIC_URL || ""
                                            }/img/img/${imgUrl}`;
                                          })()}
                                          alt={product.title || product.name}
                                          className="w-full h-32 object-cover rounded-md mb-2"
                                          onError={(e) => {
                                            e.target.src = `${
                                              process.env.PUBLIC_URL || ""
                                            }/img/img/urunu1.jpg`;
                                          }}
                                        />
                                        <button
                                          onClick={() => {
                                            const updated = [
                                              ...productCategories,
                                            ];
                                            updated[index].products[
                                              productIndex
                                            ].image = "";
                                            setProductCategories(updated);
                                          }}
                                          className="px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600"
                                        >
                                          <FiX className="inline mr-1" /> Kaldır
                                        </button>
                                      </div>
                                    ) : (
                                      <input
                                        type="file"
                                        accept="image/*"
                                        onChange={async (e) => {
                                          const file = e.target.files[0];
                                          if (file) {
                                            const formData = new FormData();
                                            formData.append("image", file);
                                            formData.append(
                                              "key",
                                              `product-${index}-${productIndex}`
                                            );
                                            try {
                                              const res = await axios.post(
                                                `${API_URL}/images/upload`,
                                                formData,
                                                {
                                                  headers: {
                                                    "Content-Type":
                                                      "multipart/form-data",
                                                  },
                                                }
                                              );
                                              const updated = [
                                                ...productCategories,
                                              ];
                                              updated[index].products[
                                                productIndex
                                              ].image = res.data.imageUrl;
                                              setProductCategories(updated);
                                              toast.success("Görsel yüklendi!");
                                            } catch (error) {
                                              toast.error("Yükleme başarısız!");
                                            }
                                          }
                                        }}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                      />
                                    )}
                                  </div>
                                  <div className="md:col-span-2">
                                    <button
                                      onClick={() => {
                                        const updated = [...productCategories];
                                        updated[index].products = updated[
                                          index
                                        ].products.filter(
                                          (_, i) => i !== productIndex
                                        );
                                        setProductCategories(updated);
                                      }}
                                      className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                                    >
                                      <FiTrash2 className="inline mr-1" /> Alt
                                      Ürünü Sil
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 text-sm">
                            Henüz alt ürün eklenmemiş
                          </p>
                        )}
                      </div>

                      <div className="mt-4 pt-4 border-t">
                        <button
                          onClick={() => {
                            const updated = productCategories.filter(
                              (_, i) => i !== index
                            );
                            setProductCategories(updated);
                          }}
                          className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                        >
                          <FiTrash2 className="inline mr-2" />
                          Kategoriyi Sil
                        </button>
                      </div>
                    </div>
                  ))
                )}

                <button
                  onClick={() => {
                    const newCategory = {
                      name: "",
                      description: "",
                      image: "",
                      order: productCategories.length,
                    };
                    setProductCategories([...productCategories, newCategory]);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  <FiPlus className="inline mr-2" />
                  Yeni Kategori Ekle
                </button>

                <div className="flex gap-4 mt-4">
                  <button
                    onClick={async () => {
                      try {
                        await axios.post(`${API_URL}/admin/content`, {
                          key: "product-icon-image",
                          value: productIconImage,
                          type: "image",
                        });
                        await axios.post(`${API_URL}/admin/content`, {
                          key: "product-categories",
                          value: productCategories,
                          type: "array",
                        });
                        toast.success("Tüm ürün verileri kaydedildi!");
                      } catch (error) {
                        toast.error("Kayıt başarısız!");
                      }
                    }}
                    className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                  >
                    <FiSave className="inline mr-2" />
                    Tüm Ürün Verilerini Kaydet
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* İçerikler Tab */}
        {activeTab === "content" && (
          <div className="space-y-6">
            {/* Sabit Kaydet Butonu */}
            <div className="sticky top-0 z-10 bg-white border-b-2 border-green-500 shadow-lg p-4 rounded-lg mb-6">
              <button
                onClick={async () => {
                  try {
                    // Hizmetler
                    await axios.post(`${API_URL}/admin/content`, {
                      key: "services",
                      value: services,
                      type: "array",
                    });

                    // İstatistikler
                    await axios.post(`${API_URL}/admin/content`, {
                      key: "stats",
                      value: stats,
                      type: "array",
                    });

                    // SSS
                    await axios.post(`${API_URL}/admin/content`, {
                      key: "faqs",
                      value: faqs,
                      type: "array",
                    });

                    toast.success("Tüm içerikler başarıyla kaydedildi!");
                  } catch (error) {
                    console.error("Kayıt hatası:", error);
                    toast.error("Bazı içerikler kaydedilemedi!");
                  }
                }}
                className="w-full px-6 py-3 bg-green-600 text-white text-lg font-semibold rounded-md hover:bg-green-700 shadow-md transition-all duration-200 flex items-center justify-center"
              >
                <FiSave className="inline mr-2 text-xl" />
                Tüm İçerikleri Kaydet
              </button>
            </div>

            {/* Hizmetler */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">Hizmetler Bölümü</h2>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>📌 Bu bölüm:</strong> Ana sayfadaki "Hizmetler"
                  bölümünü yönetir. Görsel anahtarları:{" "}
                  <strong>services-main-image</strong> (büyük görsel, 15.jpg) ve{" "}
                  <strong>services-small-image</strong> (küçük görsel,
                  img3.avif)
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">
                  Hizmet Görselleri
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ana Görsel (15.jpg)
                    </label>
                    {servicesImages.main ? (
                      <div>
                        <img
                          src={`${API_URL.replace("/api", "")}${
                            servicesImages.main
                          }`}
                          alt="Ana görsel"
                          className="w-full h-48 object-cover rounded-md mb-2"
                        />
                        <button
                          onClick={() =>
                            setServicesImages({ ...servicesImages, main: "" })
                          }
                          className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                        >
                          <FiX className="inline mr-1" /> Kaldır
                        </button>
                      </div>
                    ) : (
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const formData = new FormData();
                            formData.append("image", file);
                            formData.append("key", "services-main-image");
                            try {
                              const res = await axios.post(
                                `${API_URL}/images/upload`,
                                formData,
                                {
                                  headers: {
                                    "Content-Type": "multipart/form-data",
                                  },
                                }
                              );
                              setServicesImages({
                                ...servicesImages,
                                main: res.data.imageUrl,
                              });
                              await axios.post(`${API_URL}/admin/content`, {
                                key: "services-main-image",
                                value: res.data.imageUrl,
                                type: "image",
                              });
                              toast.success("Görsel yüklendi!");
                            } catch (error) {
                              toast.error("Yükleme başarısız!");
                            }
                          }
                        }}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                      />
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Küçük Görsel (img3.avif)
                    </label>
                    {servicesImages.small ? (
                      <div>
                        <img
                          src={`${API_URL.replace("/api", "")}${
                            servicesImages.small
                          }`}
                          alt="Küçük görsel"
                          className="w-full h-48 object-cover rounded-md mb-2"
                        />
                        <button
                          onClick={() =>
                            setServicesImages({ ...servicesImages, small: "" })
                          }
                          className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                        >
                          <FiX className="inline mr-1" /> Kaldır
                        </button>
                      </div>
                    ) : (
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const formData = new FormData();
                            formData.append("image", file);
                            formData.append("key", "services-small-image");
                            try {
                              const res = await axios.post(
                                `${API_URL}/images/upload`,
                                formData,
                                {
                                  headers: {
                                    "Content-Type": "multipart/form-data",
                                  },
                                }
                              );
                              setServicesImages({
                                ...servicesImages,
                                small: res.data.imageUrl,
                              });
                              await axios.post(`${API_URL}/admin/content`, {
                                key: "services-small-image",
                                value: res.data.imageUrl,
                                type: "image",
                              });
                              toast.success("Görsel yüklendi!");
                            } catch (error) {
                              toast.error("Yükleme başarısız!");
                            }
                          }
                        }}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">
                  Hizmet İçerikleri
                </h3>
                <div className="space-y-4">
                  {services.map((service, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Başlık
                        </label>
                        <input
                          type="text"
                          value={service.subtitle || ""}
                          onChange={(e) => {
                            const updated = [...services];
                            updated[index].subtitle = e.target.value;
                            setServices(updated);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                          placeholder="örn: Kalite ve Güven"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Açıklama
                        </label>
                        <textarea
                          value={service.description || ""}
                          onChange={(e) => {
                            const updated = [...services];
                            updated[index].description = e.target.value;
                            setServices(updated);
                          }}
                          rows="3"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                          placeholder="Hizmet açıklaması"
                        />
                      </div>
                      <button
                        onClick={() => {
                          const updated = services.filter(
                            (_, i) => i !== index
                          );
                          setServices(updated);
                        }}
                        className="mt-2 px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                      >
                        <FiTrash2 className="inline mr-1" /> Sil
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => {
                      setServices([
                        ...services,
                        { subtitle: "", description: "" },
                      ]);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    <FiPlus className="inline mr-2" />
                    Yeni Hizmet Ekle
                  </button>
                </div>
                <button
                  onClick={async () => {
                    try {
                      await axios.post(`${API_URL}/admin/content`, {
                        key: "services",
                        value: services,
                        type: "array",
                      });
                      toast.success("Hizmetler kaydedildi!");
                    } catch (error) {
                      toast.error("Kayıt başarısız!");
                    }
                  }}
                  className="mt-4 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  <FiSave className="inline mr-2" />
                  Hizmetleri Kaydet
                </button>
              </div>
            </div>

            {/* İstatistikler */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <FiBarChart className="mr-2" />
                İstatistikler (Numbers Bölümü)
              </h2>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>📌 Bu bölüm:</strong> Ana sayfadaki sayısal
                  istatistikleri yönetir (örn: "1.24k Başarılı Projeler"). Değer
                  formatları: <strong>1.24k</strong> (bin), <strong>20+</strong>{" "}
                  (artı), <strong>100%</strong> (yüzde)
                </p>
              </div>
              <div className="space-y-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Değer (örn: 1.24k, 20+, 100%)
                        </label>
                        <input
                          type="text"
                          value={stat.value || ""}
                          onChange={(e) => {
                            const updated = [...stats];
                            updated[index].value = e.target.value;
                            setStats(updated);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                          placeholder="1.24k"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Etiket
                        </label>
                        <input
                          type="text"
                          value={stat.label || ""}
                          onChange={(e) => {
                            const updated = [...stats];
                            updated[index].label = e.target.value;
                            setStats(updated);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                          placeholder="Başarılı Projeler"
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  onClick={async () => {
                    try {
                      await axios.post(`${API_URL}/admin/content`, {
                        key: "stats",
                        value: stats,
                        type: "array",
                      });
                      toast.success("İstatistikler kaydedildi!");
                    } catch (error) {
                      toast.error("Kayıt başarısız!");
                    }
                  }}
                  className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  <FiSave className="inline mr-2" />
                  İstatistikleri Kaydet
                </button>
              </div>
            </div>

            {/* SSS */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <FiHelpCircle className="mr-2" />
                Sıkça Sorulan Sorular (SSS)
              </h2>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>📌 Bu bölüm:</strong> Ana sayfadaki "Sıkça Sorulan
                  Sorular" accordion bölümünü yönetir. Sorular ve cevapları
                  ekleyip düzenleyebilirsiniz.
                </p>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="mb-3">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Soru
                      </label>
                      <input
                        type="text"
                        value={faq.title || ""}
                        onChange={(e) => {
                          const updated = [...faqs];
                          updated[index].title = e.target.value;
                          setFaqs(updated);
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="Soru başlığı"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Cevap
                      </label>
                      <textarea
                        value={faq.content || ""}
                        onChange={(e) => {
                          const updated = [...faqs];
                          updated[index].content = e.target.value;
                          setFaqs(updated);
                        }}
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="Cevap"
                      />
                    </div>
                    <button
                      onClick={() => {
                        const updated = faqs.filter((_, i) => i !== index);
                        setFaqs(updated);
                      }}
                      className="mt-2 px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                    >
                      <FiTrash2 className="inline mr-1" /> Sil
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    setFaqs([...faqs, { title: "", content: "" }]);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  <FiPlus className="inline mr-2" />
                  Yeni Soru Ekle
                </button>
              </div>
              <button
                onClick={async () => {
                  try {
                    await axios.post(`${API_URL}/admin/content`, {
                      key: "faqs",
                      value: faqs,
                      type: "array",
                    });
                    toast.success("SSS kaydedildi!");
                  } catch (error) {
                    toast.error("Kayıt başarısız!");
                  }
                }}
                className="mt-4 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                <FiSave className="inline mr-2" />
                SSS'leri Kaydet
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
