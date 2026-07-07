'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRoomStore } from '@/store/useRoomStore'
import { Music } from 'lucide-react'
import { getMusicPlates } from '@/app/actions/musicActions'

export default function VinylPlayer() {
  const { activeItem, setActiveItem } = useRoomStore()
  const isActive = activeItem === 'vinyl'
  const [recentPlates, setRecentPlates] = useState<any[]>([])

  useEffect(() => {
    fetchRecentPlates()
  }, [])

  const fetchRecentPlates = async () => {
    const res = await getMusicPlates()
    if (res.success && res.data) {
      setRecentPlates(res.data.slice(0, 3)) // Get top 3 for the wall
    }
  }

  // Predefined realistic angles and positions for wall vinyls
  const wallPositions = [
    { top: '-160px', left: '20px', rotate: '-12deg' },
    { top: '-190px', left: '120px', rotate: '8deg' },
    { top: '-150px', left: '220px', rotate: '-5deg' },
  ]

  return (
    <div className="relative flex flex-col items-center justify-end z-10 w-[340px] h-96">
      
      {/* Wall Vinyls removed as per user request */}

      {/* 1. Retro Console Cabinet & Vinyl Player */}
      <motion.div
        layoutId="vinyl"
        className={`relative cursor-pointer group flex flex-col items-center justify-end z-20 ${
          isActive ? 'scale-110 z-50' : ''
        }`}
        onClick={(e) => {
          e.stopPropagation()
          setActiveItem(isActive ? null : 'vinyl')
        }}
        whileHover={!isActive ? { y: -2 } : {}}
        whileTap={!isActive ? { scale: 0.98 } : {}}
      >
        {/* Vinyl Player 3D Container */}
        <div className="relative flex flex-col items-center" style={{ transformStyle: 'preserve-3d' }}>
          
          {/* RIGHT FACE (Depth for Cabinet) */}
          <div className="absolute bottom-0 right-0 h-[140px] bg-[#4e3629] border-y-[10px] border-[#3e2723] shadow-[inset_10px_0_20px_rgba(0,0,0,0.6)] origin-right"
               style={{ width: '80px', transform: 'rotateY(90deg)' }} />

          {/* RIGHT FACE (Depth for Deck) */}
          <div className="absolute top-0 right-[30px] h-[110px] bg-[#1a1a1a] border-b-[8px] border-[#111] shadow-[inset_10px_0_20px_rgba(0,0,0,0.8)] origin-right"
               style={{ width: '80px', transform: 'rotateY(90deg)' }} />

          {/* FRONT FACES */}
          <div className="relative flex flex-col items-center" style={{ transform: 'translateZ(80px)' }}>
            {/* Top: The Vinyl Player Deck */}
            <div className="relative w-[280px] h-[110px] bg-[#2a2a2a] rounded-t-lg shadow-xl flex flex-col p-4 overflow-hidden border-b-[8px] border-[#1f1f1f] z-20">
              <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1)_0%,transparent_100%)]" />
              
              <div className="flex-1 flex items-center justify-center relative pl-4 mt-2 z-10">
                {/* Platter Base */}
                <div className="w-[86px] h-[86px] bg-[#1f1f1f] rounded-full shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)] flex items-center justify-center border-4 border-[#141414]">
                  {/* Record */}
                  <motion.div 
                    animate={{ rotate: isActive ? 360 : 0 }}
                    transition={{ repeat: isActive ? Infinity : 0, duration: 3, ease: "linear" }}
                    className="w-[74px] h-[74px] bg-[#0d0d0d] rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.5)] flex items-center justify-center relative"
                  >
                    <div className="absolute inset-1 rounded-full border border-white/10" />
                    <div className="absolute inset-[10px] rounded-full border border-white/10" />
                    <div className="absolute inset-[18px] rounded-full border border-white/10" />
                    
                    <div className="w-[28px] h-[28px] bg-[#e67e22] rounded-full flex items-center justify-center shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]">
                      <div className="w-[6px] h-[6px] bg-[#1a1a1a] rounded-full" />
                    </div>
                  </motion.div>
                </div>
                
                {/* Tonearm */}
                <motion.div 
                  className="absolute right-8 top-1 origin-top-right w-[4px] h-[60px] bg-gradient-to-r from-[#d1d5db] to-[#9ca3af] rounded-full shadow-lg"
                  animate={{ rotate: isActive ? 28 : 0 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                >
                  <div className="absolute -top-[10px] -right-[8px] w-[20px] h-[20px] bg-[#6b7280] rounded-full shadow-md border-[4px] border-[#4b5563]" />
                  <div className="absolute bottom-0 -left-[6px] w-[16px] h-[22px] bg-[#374151] rounded-sm shadow-md" />
                </motion.div>
              </div>
              
              {/* Deck Controls */}
              <div className="absolute bottom-4 right-6 flex items-center justify-end gap-3 z-10">
                <div className={`w-[8px] h-[8px] rounded-full transition-shadow duration-300 ${isActive ? 'bg-[#ef4444] shadow-[0_0_8px_#ef4444]' : 'bg-[#7f1d1d] shadow-inner'}`} />
                <div className="w-[16px] h-[16px] bg-gradient-to-b from-[#9ca3af] to-[#6b7280] rounded-full shadow-md border-b-[3px] border-[#4b5563]" />
                <div className="w-[16px] h-[16px] bg-gradient-to-b from-[#9ca3af] to-[#6b7280] rounded-full shadow-md border-b-[3px] border-[#4b5563]" />
              </div>
            </div>

            {/* Bottom: Console Cabinet Body */}
            <div className="relative w-[340px] h-[140px] bg-gradient-to-b from-[#6b4c3a] to-[#4e3629] border-x-[18px] border-t-[10px] border-[#3e2723] rounded-b-[4px] shadow-[0_25px_30px_rgba(0,0,0,0.5)] flex items-center justify-between px-6 overflow-hidden z-10">
              {/* Wood grain overlay */}
              <div className="absolute inset-0 opacity-15 pointer-events-none" style={{
                backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)'
              }} />
              
              {/* Left Speaker */}
              <div className="w-[120px] h-[90px] bg-[#2a1c14] border-[8px] border-[#3e2723] rounded-[4px] relative shadow-[inset_0_10px_20px_rgba(0,0,0,0.9)] overflow-hidden">
                  <div className="absolute inset-0" style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(0,0,0,0.8) 4px, rgba(0,0,0,0.8) 6px)'
                  }} />
              </div>
              
              {/* Right Speaker */}
              <div className="w-[120px] h-[90px] bg-[#2a1c14] border-[8px] border-[#3e2723] rounded-[4px] relative shadow-[inset_0_10px_20px_rgba(0,0,0,0.9)] overflow-hidden">
                  <div className="absolute inset-0" style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(0,0,0,0.8) 4px, rgba(0,0,0,0.8) 6px)'
                  }} />
              </div>
            </div>

            {/* Wooden Legs */}
            <div className="absolute -bottom-[32px] left-[30px] w-[14px] h-[36px] bg-gradient-to-r from-[#3e2723] to-[#2d1b18] rounded-b-sm shadow-xl rotate-[15deg] origin-top z-0" />
            <div className="absolute -bottom-[32px] right-[30px] w-[14px] h-[36px] bg-gradient-to-l from-[#3e2723] to-[#2d1b18] rounded-b-sm shadow-xl -rotate-[15deg] origin-top z-0" />
          </div>
        </div>

        {/* Label Popup */}
        <div className="absolute -bottom-[50px] flex items-center gap-2 text-amber-100/90 font-semibold tracking-widest text-[10px] bg-black/80 px-4 py-1.5 rounded-full backdrop-blur-md shadow-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-y-1 z-30">
          <Music size={12} className="text-amber-400" />
          <span>PLAK ÇALAR</span>
        </div>
      </motion.div>
    </div>
  )
}
