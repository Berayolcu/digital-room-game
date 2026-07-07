export default function Armchair() {
  return (
    <div className="relative z-20 flex flex-col items-center pointer-events-none w-[180px] h-[200px] justify-end">
      {/* Backrest */}
      <div className="absolute bottom-[40px] left-1/2 -translate-x-1/2 w-[140px] h-[160px] bg-gradient-to-b from-[#e07a5f] to-[#b35a42] rounded-t-[3rem] border-x-[6px] border-t-[6px] border-[#8e4531] shadow-[inset_0_20px_20px_rgba(0,0,0,0.15)] overflow-hidden">
        {/* Tufted pattern simulation */}
        <div className="w-full h-full opacity-20 mix-blend-multiply" style={{
          backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.8) 2px, transparent 4px)',
          backgroundSize: '24px 24px',
          backgroundPosition: 'center'
        }} />
      </div>
      
      {/* Seat Cushion */}
      <div className="absolute bottom-[24px] left-1/2 -translate-x-1/2 w-[170px] h-[50px] bg-gradient-to-b from-[#f4a261] to-[#e76f51] rounded-2xl border-b-[6px] border-[#8e4531] shadow-[0_15px_25px_rgba(0,0,0,0.6)] z-10 overflow-hidden flex justify-evenly items-center">
        {/* Cushion seams */}
        {[...Array(6)].map((_, i) => <div key={i} className="w-[3px] h-full bg-black/10 mix-blend-multiply" />)}
      </div>

      {/* Armrests */}
      <div className="absolute bottom-[35px] left-0 w-[40px] h-[80px] bg-gradient-to-r from-[#d06b50] to-[#b05335] rounded-t-3xl rounded-b-md shadow-[5px_0_15px_rgba(0,0,0,0.4)] z-20 border-r-[3px] border-[#8e4531]/50" />
      <div className="absolute bottom-[35px] right-0 w-[40px] h-[80px] bg-gradient-to-l from-[#d06b50] to-[#b05335] rounded-t-3xl rounded-b-md shadow-[-5px_0_15px_rgba(0,0,0,0.4)] z-20 border-l-[3px] border-[#8e4531]/50" />

      {/* Wooden Legs */}
      <div className="absolute bottom-0 left-[35px] w-[14px] h-[36px] bg-gradient-to-r from-[#4a3328] to-[#2c1b14] rounded-b-sm shadow-md rotate-[18deg] origin-top border-l border-white/10" />
      <div className="absolute bottom-0 right-[35px] w-[14px] h-[36px] bg-gradient-to-l from-[#4a3328] to-[#2c1b14] rounded-b-sm shadow-md -rotate-[18deg] origin-top border-r border-white/10" />
    </div>
  )
}
