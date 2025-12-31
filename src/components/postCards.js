function PostCard({img,title,className}){
    return(
        <div className="flex items-start space-x-4 p-4 bg-[#f7f7f7]  cursor-pointer group  w-full">
      
        <div className={`relative w-[60%] h-[50%] overflow-hidden ${className}`}>
          <img
            src={img}
            alt="Sanayi Bantları"
            className={`w-full h-full object-cover transition-transform duration-300 ease-in-out` }
          />

          <div
            className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center 
transform scale-50 opacity-10 transition-all duration-300 ease-in-out 
group-hover:scale-100 group-hover:opacity-100"
          >
            <i className="fa-solid fa-link text-[#4173be] text-xl"></i>
          </div>
        </div>

        {/* İçerik */}
        <div className="flex flex-col">
          {/* Başlık */}
          <h2 className="text-md font-semibold text-[#161921] transation-all duration-300 group-hover:text-[#4173be] leading-tight">
            {title}
          </h2>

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
    );
}
export default PostCard;