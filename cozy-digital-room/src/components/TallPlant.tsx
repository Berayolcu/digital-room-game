export default function TallPlant() {
  return (
    <div className="relative z-20 flex flex-col items-center pointer-events-none w-[160px] h-[340px] justify-end">
      {/* Tall Plant Leaves (Ficus style) */}
      <div className="absolute bottom-[40px] w-[160px] h-[300px] flex justify-center items-end z-10">
        {/* Main Trunk */}
        <div className="absolute bottom-0 w-[8px] h-[220px] bg-gradient-to-t from-[#4a3328] to-[#5c4234] rounded-full shadow-inner" />
        
        {/* Leaves */}
        <div className="absolute bottom-[200px] left-[60px] w-[50px] h-[70px] bg-gradient-to-tr from-[#1b4332] to-[#40916c] rounded-t-full rounded-bl-full shadow-md -rotate-[15deg] origin-bottom" />
        <div className="absolute bottom-[160px] right-[60px] w-[60px] h-[80px] bg-gradient-to-tl from-[#081c15] to-[#2d6a4f] rounded-t-full rounded-br-full shadow-md rotate-[25deg] origin-bottom" />
        <div className="absolute bottom-[120px] left-[55px] w-[55px] h-[75px] bg-gradient-to-tr from-[#2d6a4f] to-[#52b788] rounded-t-full rounded-bl-full shadow-md -rotate-[35deg] origin-bottom" />
        <div className="absolute bottom-[80px] right-[55px] w-[65px] h-[85px] bg-gradient-to-tl from-[#1b4332] to-[#40916c] rounded-t-full rounded-br-full shadow-md rotate-[45deg] origin-bottom" />
        <div className="absolute bottom-[220px] w-[50px] h-[80px] bg-gradient-to-t from-[#081c15] to-[#52b788] rounded-[100%] shadow-md rotate-[5deg] origin-bottom" />
      </div>

      {/* Modern Tall Pot */}
      <div className="w-[80px] h-[100px] bg-gradient-to-b from-[#f0f0f0] to-[#d4d4d4] rounded-b-[10px] border-t-[8px] border-[#e5e5e5] shadow-[inset_0_5px_15px_rgba(0,0,0,0.2)] z-20 flex flex-col items-center justify-start overflow-hidden">
         {/* Soil */}
         <div className="w-full h-[6px] bg-[#3a241a] shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)]" />
         {/* Vertical lines for modern texture */}
         <div className="w-full h-full flex justify-evenly opacity-30 mt-1">
            {[...Array(5)].map((_,i) => (
              <div key={i} className="w-[2px] h-full bg-white shadow-[1px_0_2px_rgba(0,0,0,0.1)]" />
            ))}
         </div>
      </div>
    </div>
  )
}
