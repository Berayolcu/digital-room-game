export default function Rug() {
  return (
    <div className="relative pointer-events-none w-[600px] h-[160px] flex justify-center items-center group">
      {/* 
        To make a rug look like it's lying flat on the floor in 3D space,
        we use rotateX to lay it flat, and apply a texture.
      */}
      <div 
        className="w-[100%] h-[100%] bg-gradient-to-tr from-[#9e6958] via-[#c88d7a] to-[#d69f8e] rounded-[100px] shadow-[0_20px_25px_rgba(0,0,0,0.4),inset_0_5px_15px_rgba(255,255,255,0.2)] flex justify-center items-center overflow-hidden border-[4px] border-[#8a5647]/50"
        style={{ transform: 'rotateX(70deg)' }}
      >
        {/* Persian rug style geometric pattern - center diamond */}
        <div className="absolute w-[40%] h-[60%] border-[2px] border-white/20 rotate-45 flex justify-center items-center">
            <div className="w-[70%] h-[70%] border-[2px] border-[#5e382d]/30 rotate-45" />
        </div>

        {/* Rug texture overlay */}
        <div className="absolute inset-0 mix-blend-overlay opacity-50 bg-[url('https://www.transparenttextures.com/patterns/fabric-plaid.png')]" />
        
        {/* Fringes (püsküller) on the left and right */}
        <div className="absolute left-0 top-0 bottom-0 w-[10px] bg-[repeating-linear-gradient(0deg,transparent,transparent_4px,#e8d8c8_4px,#e8d8c8_8px)] opacity-60" />
        <div className="absolute right-0 top-0 bottom-0 w-[10px] bg-[repeating-linear-gradient(0deg,transparent,transparent_4px,#e8d8c8_4px,#e8d8c8_8px)] opacity-60" />
      </div>
    </div>
  )
}
