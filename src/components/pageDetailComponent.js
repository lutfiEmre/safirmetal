
function PageDetailCompnent({title,link,subtitle, onClick}) {
    return (
        <div className="relative w-full md:mt-0 mt-44 h-[400px] flex items-center pl-[10%] text-white">
        <img
          src={`${process.env.PUBLIC_URL}/img/img/11.jpg`}
          alt="Hakkımızda Banner"
          className="absolute top-0 left-0 w-full h-full object-cover brightness-75"
        />
        <div className="relative">
          <h1 className="md:text-5xl text-3xl font-bold w-auto">{title}</h1>
          <div className="space-x-2 flex items-center mt-2 text-lg font-semibold">
            <p onClick={onClick} className="cursor-pointer">{link}</p>
            <i className="fa-solid fa-chevron-right"></i>
            <span className="text-[#1e73be]">{subtitle}</span>
          </div>
        </div>
      </div>
    );
  }
  
  export default PageDetailCompnent;