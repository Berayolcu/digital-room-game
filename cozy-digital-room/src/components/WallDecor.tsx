export default function WallDecor() {
  return (
    <div className="relative pointer-events-none w-[400px] h-[200px] flex justify-between items-center group">
      {/* Painting 1 - Abstract Warm */}
      <div className="w-[120px] h-[160px] bg-[#e5e5e5] rounded-sm border-[6px] border-[#3e2723] shadow-[0_15px_20px_rgba(0,0,0,0.3)] relative overflow-hidden flex flex-col">
         {/* Canvas Art */}
         <div className="absolute inset-0 bg-gradient-to-br from-[#e07a5f] via-[#f4a261] to-[#2a9d8f] opacity-90" />
         <div className="absolute top-[20%] left-[30%] w-[40px] h-[40px] bg-[#e9c46a] rounded-full mix-blend-overlay" />
         <div className="absolute bottom-[20%] right-[10%] w-[60px] h-[80px] bg-[#264653] rounded-[100%] rotate-45 mix-blend-multiply opacity-50" />
         
         {/* Glass reflection */}
         <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 skew-x-[-20deg]" />
      </div>

      {/* Painting 2 - Small minimalist */}
      <div className="w-[90px] h-[110px] bg-[#fdfbf7] rounded-sm border-[4px] border-[#e8d8c8] shadow-[0_10px_15px_rgba(0,0,0,0.2)] relative overflow-hidden mb-10 flex justify-center items-center">
         <div className="w-[60%] h-[60%] border-[2px] border-[#2c3e50] rounded-full flex justify-center items-center">
            <div className="w-[50%] h-[50%] bg-[#e74c3c] rounded-full" />
         </div>
         <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 skew-x-[-20deg]" />
      </div>

      {/* Floating Shelf with a small cactus */}
      <div className="w-[130px] h-[8px] bg-[#5c4234] rounded-sm shadow-[0_15px_15px_rgba(0,0,0,0.3)] absolute bottom-0 right-0 border-b-[3px] border-[#3e2723]">
         {/* Small Cactus on shelf */}
         <div className="absolute bottom-[8px] left-[20px] w-[20px] h-[25px] bg-gradient-to-b from-[#e07a5f] to-[#b35a42] rounded-b-md shadow-md">
            <div className="absolute bottom-[25px] left-[5px] w-[10px] h-[20px] bg-gradient-to-t from-[#2d6a4f] to-[#52b788] rounded-t-full" />
            <div className="absolute bottom-[30px] left-[-2px] w-[8px] h-[15px] bg-gradient-to-t from-[#1b4332] to-[#40916c] rounded-t-full -rotate-45" />
         </div>
      </div>
    </div>
  )
}
