export default function LilyPot() {
  return (
    <div className="relative z-30 flex flex-col items-center pointer-events-none w-[60px] h-[100px] justify-end">
      {/* Plant Leaves */}
      <div className="absolute bottom-[20px] w-[80px] h-[80px] flex justify-center items-end">
        {/* Center Leaf */}
        <div className="absolute bottom-[10px] w-[14px] h-[60px] bg-gradient-to-t from-[#1b4332] to-[#40916c] rounded-[100%] shadow-md" />
        {/* Left Leaf 1 */}
        <div className="absolute bottom-[10px] left-[20px] w-[12px] h-[45px] bg-gradient-to-t from-[#1b4332] to-[#52b788] rounded-[100%] shadow-md -rotate-[30deg] origin-bottom" />
        {/* Left Leaf 2 */}
        <div className="absolute bottom-[10px] left-[10px] w-[10px] h-[35px] bg-gradient-to-t from-[#081c15] to-[#40916c] rounded-[100%] shadow-md -rotate-[50deg] origin-bottom" />
        {/* Right Leaf 1 */}
        <div className="absolute bottom-[10px] right-[20px] w-[12px] h-[50px] bg-gradient-to-t from-[#1b4332] to-[#52b788] rounded-[100%] shadow-md rotate-[25deg] origin-bottom" />
        {/* Right Leaf 2 */}
        <div className="absolute bottom-[10px] right-[10px] w-[10px] h-[30px] bg-gradient-to-t from-[#081c15] to-[#40916c] rounded-[100%] shadow-md rotate-[55deg] origin-bottom" />
      </div>

      {/* Pot */}
      <div className="w-[40px] h-[36px] bg-gradient-to-b from-[#e07a5f] to-[#b35a42] rounded-b-xl border-t-[4px] border-[#8e4531] shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)] z-10 flex justify-center">
         <div className="w-[30px] h-[2px] bg-black/20 mt-1 rounded-full" />
      </div>
    </div>
  )
}
