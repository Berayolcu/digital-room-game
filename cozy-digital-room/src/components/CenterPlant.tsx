import { motion } from 'framer-motion'

export default function CenterPlant() {
  return (
    <div className="relative z-20 flex flex-col items-center pointer-events-auto w-[120px] h-[180px] justify-end group">
      {/* Tall Plant Leaves */}
      <div className="absolute bottom-[30px] w-[140px] h-[160px] flex justify-center items-end z-10">
        
        {/* Back Leaves */}
        <motion.div 
          animate={{ rotate: [-20, -18, -20] }} 
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute bottom-[10px] left-[25px] w-[20px] h-[120px] bg-gradient-to-t from-[#1b4332] via-[#2d6a4f] to-[#40916c] rounded-[100%] shadow-lg origin-bottom border-l border-[#52b788]/30" 
        />
        <motion.div 
          animate={{ rotate: [30, 28, 30] }} 
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[10px] right-[25px] w-[22px] h-[110px] bg-gradient-to-t from-[#081c15] via-[#1b4332] to-[#2d6a4f] rounded-[100%] shadow-lg origin-bottom border-r border-[#40916c]/30" 
        />

        {/* Mid Leaves */}
        <motion.div 
          animate={{ rotate: [-8, -6, -8] }} 
          transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-[10px] left-[45px] w-[24px] h-[140px] bg-gradient-to-t from-[#2d6a4f] via-[#40916c] to-[#52b788] rounded-[100%] shadow-[0_4px_12px_rgba(0,0,0,0.4)] origin-bottom border-l-2 border-[#74c69d]/40" 
        />
        <motion.div 
          animate={{ rotate: [12, 14, 12] }} 
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-[10px] right-[40px] w-[20px] h-[125px] bg-gradient-to-t from-[#1b4332] via-[#2d6a4f] to-[#52b788] rounded-[100%] shadow-[0_4px_12px_rgba(0,0,0,0.4)] origin-bottom border-r-2 border-[#74c69d]/40" 
        />

        {/* Front Leaves */}
        <motion.div 
          animate={{ rotate: [2, 0, 2] }} 
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[10px] w-[26px] h-[150px] bg-gradient-to-t from-[#081c15] via-[#2d6a4f] to-[#74c69d] rounded-[100%] shadow-[0_8px_16px_rgba(0,0,0,0.5)] origin-bottom z-10 flex justify-center overflow-hidden" 
        >
           {/* Center stripe typical of snake plants */}
           <div className="w-[4px] h-full bg-[#95d5b2]/40 blur-[1px]" />
        </motion.div>
        
        <motion.div 
          animate={{ rotate: [45, 43, 45] }} 
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="absolute bottom-[10px] right-[10px] w-[16px] h-[80px] bg-gradient-to-t from-[#081c15] to-[#2d6a4f] rounded-[100%] shadow-md origin-bottom border-t border-[#52b788]/50" 
        />
        <motion.div 
          animate={{ rotate: [-35, -33, -35] }} 
          transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut", delay: 0.3 }}
          className="absolute bottom-[10px] left-[15px] w-[18px] h-[70px] bg-gradient-to-t from-[#081c15] to-[#40916c] rounded-[100%] shadow-md origin-bottom border-t border-[#52b788]/50" 
        />
      </div>

      {/* Large Pot */}
      <div className="w-[85px] h-[65px] bg-gradient-to-b from-[#b35a42] via-[#8e4531] to-[#5c2a1c] rounded-b-[2rem] border-t-[8px] border-[#753422] shadow-[0_10px_20px_rgba(0,0,0,0.5),inset_0_4px_12px_rgba(0,0,0,0.7)] z-20 flex justify-center overflow-hidden relative transition-transform duration-300 group-hover:scale-105">
         {/* Pot lip highlight */}
         <div className="absolute top-0 w-full h-[2px] bg-white/20" />
         {/* Dirt */}
         <div className="w-[70px] h-[6px] bg-[#2c1610] mt-1 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.9)]" />
         {/* Subtle texture */}
         <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')] mix-blend-overlay" />
         {/* Light reflection */}
         <div className="absolute top-0 right-2 w-[15px] h-full bg-gradient-to-l from-white/10 to-transparent skew-x-[-15deg]" />
      </div>
    </div>
  )
}
