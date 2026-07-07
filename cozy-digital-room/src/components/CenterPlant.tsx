export default function CenterPlant() {
  return (
    <div className="relative z-20 flex flex-col items-center pointer-events-none w-[120px] h-[180px] justify-end">
      {/* Tall Plant Leaves */}
      <div className="absolute bottom-[30px] w-[140px] h-[160px] flex justify-center items-end z-10">
        <div className="absolute bottom-[10px] w-[20px] h-[130px] bg-gradient-to-t from-[#2d6a4f] to-[#52b788] rounded-[100%] shadow-md rotate-[5deg] origin-bottom" />
        <div className="absolute bottom-[10px] left-[30px] w-[18px] h-[110px] bg-gradient-to-t from-[#1b4332] to-[#40916c] rounded-[100%] shadow-md -rotate-[15deg] origin-bottom" />
        <div className="absolute bottom-[10px] left-[15px] w-[14px] h-[80px] bg-gradient-to-t from-[#081c15] to-[#2d6a4f] rounded-[100%] shadow-md -rotate-[35deg] origin-bottom" />
        
        <div className="absolute bottom-[10px] right-[30px] w-[18px] h-[100px] bg-gradient-to-t from-[#1b4332] to-[#40916c] rounded-[100%] shadow-md rotate-[25deg] origin-bottom" />
        <div className="absolute bottom-[10px] right-[15px] w-[14px] h-[60px] bg-gradient-to-t from-[#081c15] to-[#2d6a4f] rounded-[100%] shadow-md rotate-[45deg] origin-bottom" />
      </div>

      {/* Large Pot */}
      <div className="w-[80px] h-[60px] bg-gradient-to-b from-[#b35a42] to-[#8e4531] rounded-b-3xl border-t-[8px] border-[#753422] shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)] z-20 flex justify-center overflow-hidden">
         <div className="w-[60px] h-[4px] bg-black/20 mt-2 rounded-full" />
         {/* Subtle texture */}
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')] mix-blend-overlay" />
      </div>
    </div>
  )
}
