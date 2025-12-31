import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import PageDetailCompnent from "../../components/pageDetailComponent";
import { FiBriefcase, FiPhone, FiMail } from "react-icons/fi";

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function Contact() {
  const navigate = useNavigate();
  const [contactInfo, setContactInfo] = useState({
    address: 'Halyolu caddesi ,Mayıs sokak Dumankaya Lobi sitesi C1-C2 Blok No:2',
    city: 'Tuzla/İstanbul',
    phone1: '+90 532 463 45 76',
    phone2: '+90 530 594 68 76',
    email: 'safirsertmetal@gmail.com',
    mapLatitude: 40.74383,
    mapLongitude: 29.97192
  });
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const fetchContactInfo = async () => {
    try {
      const response = await axios.get(`${API_URL}/contact`);
      setContactInfo(response.data);
    } catch (error) {
      console.error('İletişim bilgileri yüklenemedi:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await axios.post(`${API_URL}/messages`, formData);
      if (response.data.success) {
        alert('Mesajınız başarıyla gönderildi!');
        setFormData({ name: '', email: '', phone: '', message: '' });
      }
    } catch (error) {
      alert('Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleClick = () => {
    navigate("/");
  };

  return (
    <div>
      <PageDetailCompnent title="İletişim" link="Home" subtitle="İletişim" onClick={handleClick} />
      <div className="w-[80%] mt-24 mx-auto flex flex-col md:flex-row gap-12">
        <div className="relative w-full md:w-1/2 bg-[#eff3fa] p-4">
        <div className="flex flex-col gap-8 text-base md:text-xl font-bold text-[#1e73bd]">
            
            <div className="flex flex-col lg:flex-row items-center lg:items-center gap-4 group">
              <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center  overflow-hidden relative">
               
                <FiBriefcase className="relative z-10 text-2xl md:text-3xl  transition-colors duration-100" />
              </div>
              <p className=" sm:text-left text-sm  sm:text-lg">
              {contactInfo.address}
                    <br />  {contactInfo.city}
              </p>
            </div>

          
            <div className="flex flex-col lg:flex-row items-center lg:items-center gap-4 group">
              <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center  overflow-hidden relative">
                
                <FiPhone className="relative z-10 text-2xl md:text-3xl  transition-colors duration-100" />
              </div>
              <p className="text-sm  sm:text-lg">{contactInfo.phone1}</p>
              {contactInfo.phone2 && (
                <>
                  <br/>
                  <p className="text-sm  sm:text-lg">{contactInfo.phone2}</p>
                </>
              )}
            </div>

           
            <div className="flex flex-col lg:flex-row items-center lg:items-center gap-4 group">
              <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center  overflow-hidden relative">
                
                <FiMail className="relative z-10 text-2xl md:text-3xl  transition-colors duration-100" />
              </div>
              <p className="text-sm  sm:text-lg">{contactInfo.email}</p>
            </div>
          </div>
        </div>
        <div className="relative w-full md:w-1/2 bg-white p-4">
        <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-5"
          >
            <div className="relative z-0 w-full group">
              <input
                type="text"
                name="name"
                id="floating_name"
                value={formData.name}
                onChange={handleFormChange}
                className="block py-2 px-0 w-full text-sm text-gray-900 bg-transparent border-b-2 border-gray-400 appearance-none focus:outline-none focus:ring-0 focus:border-gray-600 peer"
                placeholder=" "
                required
              />
              <label
                htmlFor="floating_name"
                className="peer-focus:font-medium absolute text-sm text-gray-600 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
              >
                Adınız Soyadınız
              </label>
            </div>
            <div className="relative z-0 w-full group">
              <input
                type="email"
                name="email"
                id="floating_email"
                value={formData.email}
                onChange={handleFormChange}
                className="block py-2 px-0 w-full text-sm text-gray-900 bg-transparent border-b-2 border-gray-400 appearance-none focus:outline-none focus:ring-0 focus:border-gray-600 peer"
                placeholder=" "
                required
              />
              <label
                htmlFor="floating_email"
                className="peer-focus:font-medium absolute text-sm text-gray-600 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
              >
                E-mail Adresiniz
              </label>
            </div>
            <div className="relative z-0 w-full group">
              <input
                type="text"
                name="phone"
                id="phone"
                value={formData.phone}
                onChange={handleFormChange}
                className="block py-2 px-0 w-full text-sm text-gray-900 bg-transparent border-b-2 border-gray-400 appearance-none focus:outline-none focus:ring-0 focus:border-gray-600 peer"
                placeholder=" "
                required
              />
              <label
                htmlFor="phone"
                className="peer-focus:font-medium absolute text-sm text-gray-600 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
              >
                Telefon Numaranız
              </label>
            </div>
            <div className="relative z-0 w-full group">
              <textarea
                name="message"
                id="message"
                value={formData.message}
                onChange={handleFormChange}
                rows="4"
                className="block py-2 px-0 w-full text-sm text-gray-900 bg-transparent border-b-2 border-gray-400 appearance-none focus:outline-none focus:ring-0 focus:border-gray-600 peer"
                placeholder=" "
                required
              />
              <label
                htmlFor="message"
                className="peer-focus:font-medium absolute text-sm text-gray-600 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
              >
                Mesajınız
              </label>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2 mt-5  border-2 border-[#1e73bd] text-[#1e73bd] font-semibold hover:bg-[#1e73bd] hover:text-white  transition duration-500 disabled:opacity-50"
            >
              {submitting ? 'Gönderiliyor...' : 'Gönder'}
            </button>
          </form>
        </div>
      </div>
      <div className="w-full h-[300px] md:h-[400px] lg:h-[500px] mt-4">
        <iframe
          title="harita"
          src={`https://www.google.com/maps?q=${contactInfo.mapLatitude}, ${contactInfo.mapLongitude}&z=14&output=embed`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;
