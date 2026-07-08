import { motion } from 'framer-motion'

export default function LilyPot() {
  return (
    <div className="relative z-30 flex flex-col items-center pointer-events-auto w-[70px] h-[110px] justify-end group">
      {/* Plant Leaves */}
      <div className="absolute bottom-[25px] w-[80px] h-[80px] flex justify-center items-end z-10">
        
        {/* Back Leaves */}
        <motion.div animate={{ rotate: [-40, -35, -40] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }} className="absolute bottom-[5px] left-[15px] w-[14px] h-[45px] bg-gradient-to-t from-[#1b4332] to-[#40916c] rounded-[100%] shadow-sm origin-bottom" />
        <motion.div animate={{ rotate: [45, 40, 45] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }} className="absolute bottom-[5px] right-[15px] w-[14px] h-[50px] bg-gradient-to-t from-[#081c15] to-[#2d6a4f] rounded-[100%] shadow-sm origin-bottom" />

        {/* Center Leaf */}
        <motion.div animate={{ rotate: [-2, 2, -2] }} transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }} className="absolute bottom-[10px] w-[18px] h-[65px] bg-gradient-to-t from-[#1b4332] via-[#40916c] to-[#74c69d] rounded-[100%] shadow-[0_4px_8px_rgba(0,0,0,0.3)] z-20 origin-bottom border-t border-white/20">
           <div className="w-[2px] h-[80%] mx-auto bg-[#95d5b2]/30 mt-[10%]" />
        </motion.div>
        
        {/* Mid Left Leaf */}
        <motion.div animate={{ rotate: [-25, -20, -25] }} transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut", delay: 0.2 }} className="absolute bottom-[10px] left-[22px] w-[16px] h-[55px] bg-gradient-to-t from-[#1b4332] to-[#52b788] rounded-[100%] shadow-md origin-bottom z-10">
           <div className="w-[1px] h-[70%] mx-auto bg-[#95d5b2]/40 mt-[15%]" />
        </motion.div>
        
        {/* Mid Right Leaf */}
        <motion.div animate={{ rotate: [20, 15, 20] }} transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut", delay: 1.2 }} className="absolute bottom-[10px] right-[22px] w-[15px] h-[60px] bg-gradient-to-t from-[#1b4332] to-[#52b788] rounded-[100%] shadow-md origin-bottom z-10">
           <div className="w-[1px] h-[70%] mx-auto bg-[#95d5b2]/40 mt-[15%]" />
        </motion.div>
        
        {/* Front Drooping Leaves */}
        <motion.div animate={{ rotate: [-60, -55, -60] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.8 }} className="absolute bottom-[12px] left-[10px] w-[12px] h-[40px] bg-gradient-to-t from-[#081c15] to-[#40916c] rounded-[100%] shadow-lg origin-bottom z-30" />
        <motion.div animate={{ rotate: [65, 60, 65] }} transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut", delay: 1.5 }} className="absolute bottom-[12px] right-[10px] w-[12px] h-[35px] bg-gradient-to-t from-[#081c15] to-[#40916c] rounded-[100%] shadow-lg origin-bottom z-30" />
      </div>

      {/* Pot */}
      <div className="w-[45px] h-[40px] bg-gradient-to-b from-[#e07a5f] via-[#d06950] to-[#9a3f28] rounded-b-xl border-t-[5px] border-[#7d3a27] shadow-[0_8px_12px_rgba(0,0,0,0.4),inset_0_3px_8px_rgba(0,0,0,0.6)] z-20 flex justify-center relative transition-transform duration-300 group-hover:scale-105">
         <div className="absolute top-0 w-full h-[1px] bg-white/20" />
         <div className="w-[35px] h-[4px] bg-[#361910] mt-1 rounded-full shadow-inner" />
         <div className="absolute top-0 right-1 w-[8px] h-full bg-gradient-to-l from-white/10 to-transparent skew-x-[-10deg]" />
      </div>
    </div>
  )
}
