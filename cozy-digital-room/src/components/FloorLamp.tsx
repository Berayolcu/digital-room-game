'use client'

import { useRoomStore } from '@/store/useRoomStore'

export default function FloorLamp() {
  const { isLampOn, setLampOn } = useRoomStore()

  return (
    <div className="relative flex flex-col items-center justify-end z-20 w-[80px] h-[320px]">
      {/* Light Ray */}
      {isLampOn && (
        <div className="absolute top-[40px] left-[40px] w-[600px] h-[600px] bg-gradient-to-br from-amber-300/30 via-amber-500/10 to-transparent blur-[80px] rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 mix-blend-screen" />
      )}
      
      {/* Lamp Head (Clickable) */}
      <div 
        onClick={(e) => {
           e.stopPropagation();
           setLampOn(!isLampOn)
        }}
        className="relative w-[70px] h-[50px] bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] rounded-t-full rounded-b-md shadow-2xl z-20 cursor-pointer hover:brightness-125 transition-all flex items-end justify-center pb-2 group border-b-[4px] border-black/50"
      >
        {/* Bulb */}
        <div className={`w-[36px] h-[16px] rounded-b-full transition-colors duration-300 ${isLampOn ? 'bg-[#ffed4a] shadow-[0_15px_40px_rgba(255,237,74,1)]' : 'bg-[#4a4a4a] shadow-inner'}`} />
        
        {/* Click hint */}
        <div className="absolute -top-[36px] text-[10px] text-white/80 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black/80 px-2 py-1 rounded-md shadow-lg border border-white/10 pointer-events-none">
          Işığı {isLampOn ? 'Kapat' : 'Aç'}
        </div>
      </div>

      {/* Lamp Stand */}
      <div className="w-[6px] h-[260px] bg-gradient-to-r from-[#1a1a1a] via-[#3a3a3a] to-[#0a0a0a] shadow-inner z-10 border-x border-white/5" />
      
      {/* Base */}
      <div className="w-[70px] h-[12px] bg-gradient-to-b from-[#2a2a2a] to-[#111] rounded-t-full shadow-xl z-10 border-b-[3px] border-black" />
    </div>
  )
}
