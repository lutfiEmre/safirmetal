
function ProductCardCompnent({ title, subtitle,src }) {
    return (
        <div className="group cursor-pointer max-w-sm mx-auto bg-[#fafafa] rounded-2xl shadow-lg p-6 text-center transition-all duration-500 relative ">
            <div className="absolute z-0 inset-x-0 bottom-0 bg-[#1e73be] rounded-2xl h-0 group-hover:h-full transition-all duration-700 ease-in-out"></div>

            {/* Hover efektinin arka planını eklemek için */}
            <div className="absolute inset-0  top-64 bg-[#d9dae7] w-40 h-32  opacity-10 group-hover:opacity-30 group-hover:skew-x-12 group-hover:rotate-12 transition-all duration-500"></div>
            <div className="absolute inset-0  top-24 left-[224px] bg-[#d9dae7] w-40 h-32  opacity-10 group-hover:opacity-30 group-hover:skew-x-12 group-hover:rotate-12 transition-all duration-500"></div>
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
                src={src}
                alt="worker"
            />
            <h2 className="text-2xl font-bold mt-4 relative z-10 group-hover:text-white">{title}</h2>
            <p className="text-[#6d6d6d] font-md mt-2 text-md mb-4 relative z-10 group-hover:text-white">
                {subtitle}
            </p>
        </div>
    );
}

export default ProductCardCompnent;