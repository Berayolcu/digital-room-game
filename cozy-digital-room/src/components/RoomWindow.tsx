import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function RoomWindow({ weather = 'night' }: { weather?: 'day' | 'night' | 'rainy' }) {
  const isDay = weather === 'day'
  const isRainy = weather === 'rainy'
  const isNight = weather === 'night'

  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="relative w-[340px] h-[480px] flex items-center justify-center pointer-events-none" style={{ transformStyle: 'preserve-3d' }}>
      {/* Outer Window Frame (Thick Wood) */}
      <div className="w-full h-full bg-gradient-to-br from-[#4a3328] to-[#2c1b14] rounded-t-full p-[18px] shadow-[0_20px_40px_rgba(0,0,0,0.6),inset_0_4px_10px_rgba(255,255,255,0.1)] border-b-[24px] border-[#362218]">
        
        {/* Inner Window Glass & Sky */}
        <div className={`w-full h-full rounded-t-full relative overflow-hidden shadow-[inset_0_10px_30px_rgba(0,0,0,0.9)] transition-colors duration-1000 ${
           isDay ? 'bg-gradient-to-b from-[#38bdf8] to-[#bae6fd]' : 
           isRainy ? 'bg-gradient-to-b from-[#64748b] to-[#94a3b8]' : 
           'bg-gradient-to-b from-[#0f172a] via-[#1e1b4b] to-[#312e81]'
        }`}>
          
          {mounted && (
            <AnimatePresence>
              {/* ══ NIGHT ELEMENTS ══ */}
            {isNight && (
              <motion.div key="night" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:1}} className="absolute inset-0">
                {/* Stars */}
                {[...Array(40)].map((_, i) => (
                   <div key={i} className="absolute bg-white rounded-full animate-pulse" style={{
                      width: Math.random() * 3 + 1 + 'px',
                      height: Math.random() * 3 + 1 + 'px',
                      top: Math.random() * 100 + '%',
                      left: Math.random() * 100 + '%',
                      animationDuration: (Math.random() * 3 + 2) + 's',
                      animationDelay: (Math.random() * 2) + 's',
                      opacity: Math.random() * 0.8 + 0.2
                   }} />
                ))}

                {/* Moon */}
                <div className="absolute top-[15%] left-[25%] w-[60px] h-[60px] bg-gradient-to-tr from-amber-100 to-amber-50 rounded-full shadow-[0_0_40px_rgba(253,230,138,0.4)]">
                   <div className="absolute top-[20%] left-[30%] w-[12px] h-[12px] bg-black/10 rounded-full" />
                   <div className="absolute top-[50%] left-[60%] w-[16px] h-[16px] bg-black/10 rounded-full" />
                   <div className="absolute top-[60%] left-[20%] w-[8px] h-[8px] bg-black/10 rounded-full" />
                </div>
              </motion.div>
            )}

            {/* ══ DAY ELEMENTS ══ */}
            {isDay && (
              <motion.div key="day" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:1}} className="absolute inset-0">
                {/* Sun */}
                <div className="absolute top-[20%] right-[20%] w-[80px] h-[80px] bg-gradient-to-tr from-yellow-300 to-yellow-100 rounded-full shadow-[0_0_60px_rgba(253,224,71,0.8)]" />
                
                {/* Fluffy Clouds */}
                <div className="absolute top-[30%] left-[10%] w-[100px] h-[40px] bg-white/80 rounded-full blur-[2px]" />
                <div className="absolute top-[25%] left-[20%] w-[60px] h-[50px] bg-white/90 rounded-full blur-[2px]" />
                <div className="absolute top-[45%] right-[10%] w-[120px] h-[30px] bg-white/70 rounded-full blur-[2px]" />
              </motion.div>
            )}

            {/* ══ RAINY ELEMENTS ══ */}
            {isRainy && (
              <motion.div key="rainy" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:1}} className="absolute inset-0">
                {/* Dark Clouds */}
                <div className="absolute top-[10%] left-[-10%] w-[150px] h-[60px] bg-slate-700/80 rounded-full blur-[4px]" />
                <div className="absolute top-[5%] right-[-10%] w-[200px] h-[80px] bg-slate-800/90 rounded-full blur-[4px]" />
                <div className="absolute top-[20%] left-[30%] w-[120px] h-[50px] bg-slate-600/70 rounded-full blur-[4px]" />
                
                {/* Raindrops on Glass */}
                {[...Array(60)].map((_, i) => (
                   <div key={i} className="absolute bg-sky-200/40 rounded-full" style={{
                      width: '2px',
                      height: Math.random() * 15 + 10 + 'px',
                      top: Math.random() * 100 + '%',
                      left: Math.random() * 100 + '%',
                      transform: 'rotate(15deg)',
                      opacity: Math.random() * 0.5 + 0.2
                   }} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          )}
          {/* Window Pane Separators (Grids) */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[12px] bg-gradient-to-r from-[#4a3328] to-[#362218] shadow-[0_0_15px_rgba(0,0,0,0.8)] z-10" />
          <div className="absolute top-[60%] left-0 right-0 h-[12px] bg-gradient-to-b from-[#4a3328] to-[#362218] shadow-[0_0_15px_rgba(0,0,0,0.8)] z-10" />

          {/* Glass Reflection */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 pointer-events-none z-20" />
        </div>
      </div>
    </div>
  )
}
