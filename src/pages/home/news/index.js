import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import MoreButton from "../../../components/button";
import "../../../index.css"

import { Tag, User } from "lucide-react";
import { useDispatch } from "react-redux";
import { selectProduct } from "../../../store";
import { news } from "../../News";
import { FiBriefcase, FiMail, FiPhone } from "react-icons/fi";

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function News() {

  const navigate = useNavigate()
  const dispatch = useDispatch();
  const [contactInfo, setContactInfo] = useState({
    address: 'Halyolu caddesi ,Mayıs sokak Dumankaya Lobi sitesi C1-C2 Blok No:2',
    city: 'Tuzla/İstanbul',
    phone1: '+90 532 463 45 76',
    phone2: '+90 530 594 68 76',
    email: 'safirsertmetal@gmail.com'
  });

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const fetchContactInfo = async () => {
    try {
      const response = await axios.get(`${API_URL}/contact`);
      setContactInfo(response.data);
    } catch (error) {
      console.error('İletişim bilgileri yüklenemedi:', error);
    }
  };

  const handleProductClick = (product) => {
    dispatch(selectProduct(product));
    navigate(`/projects/${product.id}`);
  };
  return (
    <div className="relative custom-gradient  w-full h-auto py-12 flex items-center justify-center text-white">

      <div className="relative">

        <div className=" px-2 text-center">
          
          <h2 className="text-4xl font-bold text-gray-800 mb-6">İletişim Bilgilerimiz</h2>

          <div className="w-[100%] mt-24 bg-white  shadow-lg mx-auto flex flex-col md:flex-row ">
            <div className="relative w-full flex justify-center items-center md:w-2/3 pt-12">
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
            <div className="relative w-full md:w-1/3 bg-white p-4 hidden md:block">
              <img className="w-30 h-30" src={`${process.env.PUBLIC_URL}/img/img/iletisim1.png`}></img>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
