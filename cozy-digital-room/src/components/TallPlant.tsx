import { motion } from 'framer-motion'

export default function TallPlant() {
  return (
    <div className="relative z-20 flex flex-col items-center pointer-events-auto w-[160px] h-[350px] justify-end group">
      {/* Tall Plant Leaves (Ficus style) */}
      <div className="absolute bottom-[50px] w-[160px] h-[300px] flex justify-center items-end z-10">
        {/* Main Trunk */}
        <div className="absolute bottom-0 w-[10px] h-[240px] bg-gradient-to-r from-[#3e2723] via-[#5d4037] to-[#3e2723] rounded-full shadow-[2px_0_5px_rgba(0,0,0,0.3)] flex justify-center">
            {/* Trunk texture lines */}
            <div className="w-[1px] h-full bg-black/20" />
            <div className="w-[1px] h-full bg-[#8d6e63]/30 ml-1" />
        </div>
        
        {/* Branches and Leaves */}
        
        {/* Branch 1 - Bottom Left */}
        <motion.div animate={{ rotate: [-2, 0, -2] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute bottom-[70px] left-[45px] origin-bottom-right">
            <div className="w-[30px] h-[4px] bg-[#4e342e] rotate-[30deg] rounded-full" />
            <div className="absolute -top-[30px] -left-[25px] w-[55px] h-[75px] bg-gradient-to-tr from-[#1b4332] via-[#2d6a4f] to-[#40916c] rounded-t-full rounded-bl-full shadow-[0_5px_15px_rgba(0,0,0,0.4)] -rotate-[25deg] border border-[#52b788]/20" />
            <div className="absolute -top-[10px] -left-[40px] w-[45px] h-[60px] bg-gradient-to-tr from-[#081c15] to-[#2d6a4f] rounded-t-full rounded-bl-full shadow-md -rotate-[45deg]" />
        </motion.div>

        {/* Branch 2 - Bottom Right */}
        <motion.div animate={{ rotate: [2, 0, 2] }} transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }} className="absolute bottom-[110px] right-[45px] origin-bottom-left">
            <div className="w-[35px] h-[4px] bg-[#4e342e] -rotate-[25deg] rounded-full" />
            <div className="absolute -top-[35px] -right-[30px] w-[65px] h-[85px] bg-gradient-to-tl from-[#081c15] via-[#1b4332] to-[#40916c] rounded-t-full rounded-br-full shadow-[0_5px_15px_rgba(0,0,0,0.4)] rotate-[35deg] border border-[#52b788]/20" />
            <div className="absolute -top-[5px] -right-[45px] w-[50px] h-[70px] bg-gradient-to-tl from-[#081c15] to-[#2d6a4f] rounded-t-full rounded-br-full shadow-md rotate-[55deg]" />
        </motion.div>

        {/* Branch 3 - Mid Left */}
        <motion.div animate={{ rotate: [-3, 1, -3] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }} className="absolute bottom-[160px] left-[55px] origin-bottom-right z-10">
            <div className="w-[20px] h-[4px] bg-[#4e342e] rotate-[20deg] rounded-full" />
            <div className="absolute -top-[35px] -left-[20px] w-[60px] h-[80px] bg-gradient-to-tr from-[#2d6a4f] via-[#40916c] to-[#74c69d] rounded-t-full rounded-bl-full shadow-[0_8px_20px_rgba(0,0,0,0.5)] -rotate-[15deg] border-t border-[#95d5b2]/40">
               <div className="absolute top-[10%] right-[30%] w-[20px] h-[60px] border-r-2 border-[#1b4332]/30 rounded-[100%]" />
            </div>
        </motion.div>

        {/* Branch 4 - Top Right */}
        <motion.div animate={{ rotate: [3, -1, 3] }} transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut", delay: 1.5 }} className="absolute bottom-[200px] right-[55px] origin-bottom-left z-10">
            <div className="w-[20px] h-[4px] bg-[#4e342e] -rotate-[15deg] rounded-full" />
            <div className="absolute -top-[40px] -right-[25px] w-[55px] h-[75px] bg-gradient-to-tl from-[#1b4332] via-[#2d6a4f] to-[#52b788] rounded-t-full rounded-br-full shadow-[0_8px_20px_rgba(0,0,0,0.5)] rotate-[25deg] border-t border-[#74c69d]/40">
               <div className="absolute top-[10%] left-[30%] w-[20px] h-[50px] border-l-2 border-[#081c15]/30 rounded-[100%]" />
            </div>
        </motion.div>

        {/* Top Crown */}
        <motion.div animate={{ rotate: [-2, 2, -2] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 2 }} className="absolute bottom-[230px] origin-bottom z-20 flex justify-center">
            <div className="w-[70px] h-[90px] bg-gradient-to-t from-[#081c15] via-[#2d6a4f] to-[#74c69d] rounded-[100%] shadow-[0_10px_25px_rgba(0,0,0,0.6)] border-t-2 border-[#95d5b2]/50 flex justify-center overflow-hidden">
               <div className="w-[2px] h-full bg-[#1b4332]/50" />
               <div className="absolute top-[20%] right-[20%] w-[10px] h-[40px] bg-white/10 rounded-full blur-[2px] rotate-[15deg]" />
            </div>
        </motion.div>
      </div>

      {/* Modern Tall Pot */}
      <div className="w-[85px] h-[110px] bg-gradient-to-b from-[#ffffff] via-[#e5e5e5] to-[#a3a3a3] rounded-b-[12px] border-t-[8px] border-[#f5f5f5] shadow-[0_15px_30px_rgba(0,0,0,0.5),inset_0_8px_20px_rgba(0,0,0,0.3)] z-20 flex flex-col items-center justify-start overflow-hidden relative transition-transform duration-300 group-hover:scale-105">
         {/* Highlight */}
         <div className="absolute top-0 right-3 w-[20px] h-full bg-gradient-to-l from-white/60 to-transparent skew-x-[-10deg]" />
         
         {/* Soil */}
         <div className="w-[75px] h-[8px] bg-[#2d1b13] mt-[2px] rounded-[50%] shadow-[inset_0_3px_6px_rgba(0,0,0,0.9)] z-10" />
         
         {/* Vertical lines for modern texture (Fluted design) */}
         <div className="w-full h-full flex justify-evenly opacity-50 mt-2 z-0">
            {[...Array(6)].map((_,i) => (
              <div key={i} className="w-[3px] h-full bg-gradient-to-r from-transparent via-white to-black/10 shadow-[1px_0_2px_rgba(0,0,0,0.1)]" />
            ))}
         </div>
      </div>
    </div>
  )
}
