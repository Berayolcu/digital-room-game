'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRoomStore } from '@/store/useRoomStore'
import { Tv, Play } from 'lucide-react'
import { getMovieDVDs } from '@/app/actions/movieActions'

export default function RetroTV() {
  const { activeItem, setActiveItem, isLampOn, roomWeather } = useRoomStore()
  const isActive = activeItem === 'tv'
  const [showStatic, setShowStatic] = useState(false)
  const [movies, setMovies] = useState<any[]>([])

  useEffect(() => {
    fetchMovies()
  }, [])

  const fetchMovies = async () => {
    const res = await getMovieDVDs()
    if (res.success && res.data) {
      setMovies(res.data)
    }
  }

  useEffect(() => {
    if (isActive) {
      setShowStatic(true)
      const timer = setTimeout(() => setShowStatic(false), 800)
      return () => clearTimeout(timer)
    }
  }, [isActive])

  const screenReflectionClass = isLampOn 
    ? 'bg-gradient-to-tr from-amber-500/10 to-white/5' 
    : (roomWeather === 'day' ? 'bg-gradient-to-tr from-sky-500/10 to-white/10' : 'bg-gradient-to-tr from-white/5 to-transparent')

  const renderVHSStacks = () => {
    if (movies.length === 0) return null;
    
    const stacks = [];
    for (let i = 0; i < movies.length; i += 5) {
      stacks.push(movies.slice(i, i + 5));
    }

    return (
      <div className="flex gap-4 items-end ml-6">
        {stacks.map((stack, stackIndex) => (
          <div key={stackIndex} className="flex flex-col-reverse items-center justify-start pb-[2px]">
             {stack.map((movie, index) => {
                const colors = ['#2c3e50', '#8e44ad', '#2980b9', '#27ae60', '#c0392b', '#16a085'];
                const color = colors[(stackIndex + index) % colors.length];
                return (
                  <div key={movie.id} 
                    style={{ backgroundColor: color, boxShadow: '0 -1px 2px rgba(0,0,0,0.5)' }}
                    className="w-[70px] h-[14px] border-y border-white/10 rounded-sm flex items-center px-2 mt-[1px]"
                  >
                     <div className="w-full h-[3px] bg-white/20 rounded-full" />
                  </div>
                )
             })}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="relative flex flex-col items-center justify-end z-10 w-[380px] h-[400px]">
      
      {/* 2. TV Lowboard / Stand */}
      <div className="absolute bottom-[30px] w-full h-[120px] bg-gradient-to-b from-[#5c4234] to-[#3a241a] border-x-[14px] border-t-[10px] border-[#362218] rounded-t-sm shadow-[0_25px_30px_rgba(0,0,0,0.6)] flex items-end justify-between z-10 overflow-hidden">
         <div className="absolute inset-0 opacity-15 pointer-events-none" style={{
           backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)'
         }} />
         
         {/* Stand interior shading */}
         <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/20 pointer-events-none" />
         
         {/* VHS Stacks */}
         <div className="relative z-10 flex w-full justify-start items-end h-full pt-4">
            {renderVHSStacks()}
            
            {movies.length === 0 && (
               <div className="text-white/30 font-mono text-[10px] uppercase tracking-widest mb-4 ml-6 font-bold">
                 ARŞİV BOŞ
               </div>
            )}
         </div>

         {/* VCR Player */}
         <div className="absolute right-6 bottom-3 w-[140px] h-[36px] bg-[#222] rounded-sm border-[2px] border-[#111] shadow-[0_5px_10px_rgba(0,0,0,0.6)] flex items-center justify-start px-3 gap-3 z-10">
            <div className="w-[60px] h-[6px] bg-black rounded-full shadow-inner border border-white/5" />
            <div className="w-[4px] h-[4px] rounded-full bg-red-500 shadow-[0_0_6px_red]" />
            <div className="text-[9px] font-mono text-emerald-400 ml-auto leading-none drop-shadow-[0_0_2px_#34d399]">12:00</div>
         </div>
      </div>
      
      {/* Wooden Legs */}
      <div className="absolute bottom-0 left-[30px] w-[16px] h-[40px] bg-gradient-to-r from-[#362218] to-[#1f110c] rounded-b-sm shadow-xl rotate-[12deg] origin-top" />
      <div className="absolute bottom-0 right-[30px] w-[16px] h-[40px] bg-gradient-to-l from-[#362218] to-[#1f110c] rounded-b-sm shadow-xl -rotate-[12deg] origin-top" />

      {/* 1. Retro TV Unit */}
      <motion.div
        layoutId="tv"
        className={`relative cursor-pointer group flex flex-col items-center justify-end z-20 mb-[140px] ${
          isActive ? 'scale-110 z-50' : ''
        }`}
        onClick={(e) => {
          e.stopPropagation()
          setActiveItem(isActive ? null : 'tv')
        }}
        whileHover={!isActive ? { y: -2 } : {}}
        whileTap={!isActive ? { scale: 0.98 } : {}}
      >
        {/* TV 3D Container */}
        <div className="relative" style={{ width: '300px', height: '240px', transformStyle: 'preserve-3d' }}>
          
          {/* RIGHT FACE (Depth) */}
          <div className="absolute top-0 bottom-0 right-0 bg-[#8a8178] border-y-[14px] border-[#5e5750] shadow-[inset_10px_0_20px_rgba(0,0,0,0.6)] origin-right"
               style={{ width: '100px', transform: 'rotateY(90deg)' }} />

          {/* FRONT FACE (TV Body) */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#d5d0ca] to-[#a39c94] rounded-[2rem] shadow-[0_20px_25px_rgba(0,0,0,0.4),inset_0_4px_8px_rgba(255,255,255,0.8)] border-b-[14px] border-[#8a8178] p-[16px] flex relative overflow-hidden z-20"
               style={{ transform: 'translateZ(100px)' }}>
          
          {/* Antenna */}
          <div className="absolute -top-[70px] left-1/2 -translate-x-1/2 w-0 h-0 z-0">
            <div className="absolute bottom-[4px] left-[4px] w-[6px] h-[80px] bg-gradient-to-r from-[#9ca3af] to-[#d1d5db] rotate-[35deg] origin-bottom shadow-md rounded-t-full" />
            <div className="absolute bottom-[4px] right-[4px] w-[6px] h-[65px] bg-gradient-to-l from-[#9ca3af] to-[#d1d5db] -rotate-12 origin-bottom shadow-md rounded-t-full" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[36px] h-[16px] bg-[#6b7280] rounded-t-lg border-2 border-[#4b5563] shadow-md" />
          </div>

          {/* Screen Area */}
          <div className="flex-1 bg-[#262626] rounded-2xl p-2 shadow-[inset_0_5px_15px_rgba(0,0,0,0.9)] border-[4px] border-[#404040] relative overflow-hidden z-10">
            <div className="w-full h-full bg-[#0a0a0a] rounded-xl shadow-inner relative overflow-hidden flex items-center justify-center border-[2px] border-black">
              
              {/* Screen Content */}
              <motion.div 
                className="absolute inset-0 w-full h-full z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {showStatic ? (
                  <div className="w-full h-full opacity-60 flex flex-wrap overflow-hidden" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")', backgroundSize: '100px' }} />
                ) : (
                  <div className="w-full h-full bg-[#164e63] flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.3)_51%)] bg-[length:100%_4px] pointer-events-none" />
                    <Play size={40} className="text-[#67e8f9] drop-shadow-[0_0_8px_#22d3ee]" />
                  </div>
                )}
              </motion.div>

              {/* CRT Glass Reflection */}
              <div className={`absolute inset-0 ${screenReflectionClass} rounded-xl pointer-events-none z-20 transition-colors duration-700`} />
              <div className="absolute -top-10 -right-10 w-[140px] h-[140px] bg-white/10 rounded-full blur-2xl pointer-events-none z-20" />
              
              {/* CRT inner shadow */}
              <div className="absolute inset-0 shadow-[inset_0_0_25px_rgba(0,0,0,1)] pointer-events-none z-20" />
            </div>
          </div>

          {/* Side Panel / Dials */}
          <div className="w-[60px] ml-4 flex flex-col items-center justify-between py-2 z-10">
            {/* Speaker Grill */}
            <div className="w-full h-[90px] flex flex-col gap-2 px-[6px] bg-[#b1aaa2] rounded-md py-2 shadow-[inset_0_2px_5px_rgba(0,0,0,0.2)]">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-full h-[2px] bg-[#6e6761] rounded-full mix-blend-multiply opacity-80" />
              ))}
            </div>
            
            {/* Knobs */}
            <div className="flex flex-col gap-4 mt-3">
              <div className="w-[44px] h-[44px] rounded-full bg-gradient-to-br from-[#e5e5e5] to-[#a3a3a3] border-b-[4px] border-[#737373] shadow-lg flex items-center justify-center">
                <div className="w-[6px] h-[20px] bg-[#525252] rounded-full shadow-inner" />
              </div>
              <div className="w-[44px] h-[44px] rounded-full bg-gradient-to-br from-[#e5e5e5] to-[#a3a3a3] border-b-[4px] border-[#737373] shadow-lg flex items-center justify-center rotate-45">
                <div className="w-[6px] h-[20px] bg-[#525252] rounded-full shadow-inner" />
              </div>
            </div>
            
            {/* Power Button */}
            <div className={`w-[16px] h-[16px] rounded-full mt-4 shadow-inner ${isActive ? 'bg-[#22c55e] shadow-[0_0_12px_#22c55e]' : 'bg-[#7f1d1d] border border-[#450a0a]'}`} />
          </div>
        </div>
        </div>

        {/* Label */}
        <div className="absolute -bottom-10 flex items-center gap-2 text-cyan-100/90 font-semibold tracking-widest text-[10px] bg-black/80 px-4 py-1.5 rounded-full backdrop-blur-md shadow-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-y-1 z-30">
          <Tv size={12} className="text-cyan-400" />
          <span>TELEVİZYON</span>
        </div>
      </motion.div>
    </div>
  )
}
