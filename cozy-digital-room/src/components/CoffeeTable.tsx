export default function CoffeeTable() {
  return (
    <div className="relative pointer-events-none w-[180px] h-[100px] flex justify-center items-end group">
      {/* 
        A cute mid-century modern coffee table.
        It has angled legs and a smooth wooden top.
      */}
      
      {/* Table Shadow on floor */}
      <div className="absolute bottom-[-10px] left-[10px] right-[10px] h-[20px] bg-black/30 blur-[6px] rounded-[100px]" />

      {/* Legs (Back) */}
      <div className="absolute left-[30px] bottom-[5px] w-[6px] h-[40px] bg-[#3e2723] rotate-[15deg] rounded-b-md" />
      <div className="absolute right-[30px] bottom-[5px] w-[6px] h-[40px] bg-[#3e2723] rotate-[-15deg] rounded-b-md" />
      
      {/* Legs (Front) - lighter for depth */}
      <div className="absolute left-[15px] bottom-[0px] w-[8px] h-[50px] bg-[#5c4234] rotate-[20deg] rounded-b-md z-20" />
      <div className="absolute right-[15px] bottom-[0px] w-[8px] h-[50px] bg-[#5c4234] rotate-[-20deg] rounded-b-md z-20" />

      {/* Table Top */}
      <div className="absolute bottom-[35px] w-full h-[25px] z-10">
         {/* Top surface */}
         <div className="absolute inset-0 bg-[#c88d7a] rounded-[100px] shadow-[inset_0_-4px_0_rgba(0,0,0,0.2)] border-[2px] border-[#8a5647]" style={{ transform: 'rotateX(60deg) translateY(-10px)' }}>
            {/* Wood grain highlight */}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.1)_30%,transparent_60%)] rounded-full" />
         </div>
      </div>
      
      {/* Items on the table */}
      <div className="absolute bottom-[55px] left-[40px] z-30">
        {/* Coffee Mug */}
        <div className="w-[18px] h-[20px] bg-[#fdfbf7] rounded-sm relative border-l-2 border-b-2 border-white/40 shadow-[-4px_4px_6px_rgba(0,0,0,0.3)]">
          <div className="absolute top-[2px] right-[-6px] w-[10px] h-[12px] border-[3px] border-[#fdfbf7] rounded-r-full" />
          <div className="absolute top-[0px] left-[2px] right-[2px] h-[4px] bg-[#3e2723] rounded-full opacity-80" />
          {/* Steam */}
          <div className="absolute top-[-15px] left-[5px] w-[4px] h-[10px] bg-white/40 rounded-full blur-[1px] animate-pulse" />
          <div className="absolute top-[-20px] left-[10px] w-[4px] h-[12px] bg-white/40 rounded-full blur-[1px] animate-pulse delay-75" />
        </div>
      </div>

      <div className="absolute bottom-[52px] right-[50px] z-30 rotate-12">
        {/* Open Book / Magazine */}
        <div className="w-[30px] h-[20px] bg-[#e8d8c8] skew-x-[20deg] rounded-sm shadow-[-2px_2px_4px_rgba(0,0,0,0.2)] flex">
           <div className="w-[50%] h-full border-r border-[#c8b6c0]/40 flex flex-col justify-center items-center gap-[2px]">
              <div className="w-[60%] h-[2px] bg-[#8a5647]/30" />
              <div className="w-[80%] h-[2px] bg-[#8a5647]/30" />
              <div className="w-[50%] h-[2px] bg-[#8a5647]/30" />
           </div>
           <div className="w-[50%] h-full flex justify-center items-center">
              <div className="w-[60%] h-[60%] bg-[#e07a5f]/40 rounded-sm" />
           </div>
        </div>
      </div>
    </div>
  )
}
