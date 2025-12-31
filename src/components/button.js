  import { motion } from "framer-motion";
function MoreButton({text,onClick,align, className = ''}) {
    return (
        <motion.button
        className={`border-2 border-[#1e73be] hover:bg-transparent hover:text-[#1e73be] text-[#f1f0f0] px-8 py-3 transition-all duration-300 bg-[#1e73be]  ${
            align === 'right' ? 'ml-auto block' : ''
          } ${className}`}
        initial={{ x: 0, opacity: 0 }} 
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 2 }} 
        onClick={onClick}
      >
        {text}
      </motion.button>
    );
  }
  
  export default MoreButton;