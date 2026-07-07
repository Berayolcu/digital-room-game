'use client'

import { useRoomStore } from '@/store/useRoomStore'
import { motion, AnimatePresence } from 'framer-motion'
import { Cloud, Moon, Sun, ArrowLeft } from 'lucide-react'

import BookOverlay from './overlays/BookOverlay'
import VinylOverlay from './overlays/VinylOverlay'
import MovieOverlay from './overlays/MovieOverlay'

import Bookshelf from './Bookshelf'
import VinylPlayer from './VinylPlayer'
import RetroTV from './RetroTV'
import RoomWindow from './RoomWindow'
import FloorLamp from './FloorLamp'
import LilyPot from './LilyPot'
import Armchair from './Armchair'
import CenterPlant from './CenterPlant'
import TallPlant from './TallPlant'

export default function MainRoom() {
  const { activeItem, setActiveItem, roomWeather, setRoomWeather, isLampOn } = useRoomStore()

  // Softer, pastel aesthetic color palette
  const wallColor   = roomWeather === 'day'   ? '#f4d1db' : roomWeather === 'rainy' ? '#c8b6c0' : '#4a3f4e'
  const wallColorDk = roomWeather === 'day'   ? '#ebbcc9' : roomWeather === 'rainy' ? '#b4a1ac' : '#372d3a'

  return (
    <div
      className="relative w-full h-screen overflow-x-auto overflow-y-hidden select-none"
      style={{ background: '#1a0f1e', fontFamily: "'Outfit', sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap');`}</style>

      {/* Weather Toggle */}
      <div className="fixed top-4 right-4 z-[200] flex items-center gap-0.5 bg-black/20 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 shadow-lg">
        {([
          { mode:'day'   as const, icon:<Sun   size={16}/>, cls:'bg-amber-100 text-amber-500 shadow-sm' },
          { mode:'night' as const, icon:<Moon  size={16}/>, cls:'bg-indigo-100 text-indigo-500 shadow-sm' },
          { mode:'rainy' as const, icon:<Cloud size={16}/>, cls:'bg-slate-200 text-slate-500 shadow-sm' },
        ]).map(({mode,icon,cls})=>(
          <button key={mode} onClick={()=>setRoomWeather(mode)}
            className={`p-2.5 rounded-xl transition-all duration-300 ${roomWeather===mode ? cls : 'text-white/50 hover:text-white hover:bg-white/10'}`}>
            {icon}
          </button>
        ))}
      </div>

      {/* Back button */}
      <AnimatePresence>
        {activeItem && (
          <motion.button
            initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}}
            onClick={()=>setActiveItem(null)}
            className="fixed top-5 left-5 z-[200] flex items-center gap-2 px-5 py-2.5 bg-black/40 hover:bg-black/60 text-white rounded-full border border-white/20 backdrop-blur-md text-xs font-bold tracking-widest uppercase group transition-all shadow-lg"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform"/>
            Geri Dön
          </motion.button>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════
          PANORAMIC CANVAS
      ══════════════════════════════════════ */}
      <div className="relative h-full" style={{ minWidth:'3000px', perspective: '1500px' }}>
        <motion.div
          animate={{ filter: activeItem ? 'blur(8px) brightness(0.6)' : 'none' }}
          transition={{ duration:0.4 }}
          className="absolute inset-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* ══ CEILING strip ══ */}
          <div className="absolute top-0 left-0 right-0 z-10" style={{ height:'4%', background:`linear-gradient(to bottom,${wallColorDk},${wallColor})` }} />

          {/* ══ WALL ══ */}
          <motion.div
            animate={{ backgroundColor: wallColor }}
            transition={{ duration:1.4 }}
            className="absolute left-0 right-0 z-10"
            style={{ top:'4%', height:'56%' }}
          >
            {/* Wallpaper elegant pattern */}
            <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply" style={{
              backgroundImage:`repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.02) 10px, rgba(0,0,0,0.02) 20px)`
            }} />
            
            {/* Soft Ceiling shadow */}
            <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none" style={{ background:'linear-gradient(to bottom,rgba(0,0,0,0.15),transparent)' }} />
            
            {/* Thick Baseboard */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none border-t border-[#f0e0d0]/50" style={{ height:'20px', background:'linear-gradient(to bottom,#ffffff,#e8d8c8)', boxShadow:'0 -2px 10px rgba(0,0,0,0.05), inset 0 -4px 6px rgba(0,0,0,0.05)' }} />

            {/* ── Fairy Lights (Refined) ── */}
            <div className="absolute pointer-events-none z-30" style={{top:'10px',left:0,right:0,height:'55px'}}>
              <svg width="100%" height="55" className="absolute top-0 left-0 opacity-40">
                <path
                  d={Array.from({length:35},(_,i)=>{
                    const x1=(i/35)*100, x2=((i+1)/35)*100, mx=(x1+x2)/2
                    return `M ${x1}% 10 Q ${mx}% 22 ${x2}% 10`
                  }).join(' ')}
                  stroke="#5c4b41" strokeWidth="1" fill="none"
                />
              </svg>
              {Array.from({length:36},(_,i)=>{
                const palette=['#ffb3c6','#ffd166','#a8e6cf','#c7b8ea','#b8e0ff','#ffe0ba']
                const col=palette[i%palette.length]
                const x=(i/35)*100
                return (
                  <motion.div key={i}
                    animate={{opacity:[0.6, 1, 0.6]}}
                    transition={{duration:2+Math.random()*2,repeat:Infinity,ease:'easeInOut'}}
                    style={{position:'absolute',left:`${x}%`,top:'14px',transform:'translateX(-50%)'}}
                  >
                    <div style={{width:'4px',height:'5px',background:'#5c4b41',borderRadius:'2px 2px 0 0',margin:'0 auto'}}/>
                    <div style={{width:'10px',height:'12px',background:`radial-gradient(circle at 30% 30%,white,${col})`,borderRadius:'50%',boxShadow:`0 0 10px 3px ${col}88`}}/>
                  </motion.div>
                )
              })}
            </div>

            {/* Lamp warm glow on wall */}
            {isLampOn && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}
                className="absolute bottom-0 pointer-events-none"
                style={{left:'2750px',width:'600px',height:'500px',background:'radial-gradient(ellipse at 50% 100%,rgba(255,210,120,0.3) 0%,rgba(255,180,80,0.05) 50%,transparent 70%)',transform:'translateX(-50%)', mixBlendMode: 'overlay'}}
              />
            )}
          </motion.div>

          {/* ══ FLOOR ══ */}
          <div className="absolute left-0 right-0 z-10" style={{top:'60%',height:'40%',background:'#dcc5b0',overflow:'hidden'}}>
            {/* Floor shadow from wall */}
            <div className="absolute top-0 left-0 right-0 h-16 pointer-events-none" style={{background:'linear-gradient(to bottom,rgba(0,0,0,0.1),transparent)',zIndex:2}}/>
            
            {/* Elegant Wood Planks */}
            <div className="absolute inset-0" style={{backgroundImage:'repeating-linear-gradient(90deg,transparent 0,transparent 119px,rgba(0,0,0,0.04) 120px)'}}/>
            <div className="absolute inset-0" style={{backgroundImage:'repeating-linear-gradient(0deg,transparent 0,transparent 31px,rgba(0,0,0,0.02) 32px)'}}/>
            <div className="absolute inset-0 pointer-events-none" style={{background:'linear-gradient(to bottom,transparent,rgba(0,0,0,0.2))'}}/>
          </div>

          {/* ══════════════════════════════════════════
              FURNITURE
          ══════════════════════════════════════════ */}
          {/* We use bottom: 40% so they all sit exactly on the floor line. */}
          {/* We add a drop-shadow container for each item so they cast a soft shadow on the wall/floor */}

          <div className="absolute z-20 drop-shadow-2xl" style={{bottom:'50%',left:'80px', transform: 'rotateY(10deg) translateZ(100px)'}}>
            <RoomWindow weather={roomWeather} />
          </div>

          <div className="absolute z-20 drop-shadow-[0_15px_15px_rgba(0,0,0,0.25)]" style={{bottom:'40%',left:'440px', transform: 'scale(1.3) rotateY(15deg) translateZ(120px)', transformOrigin: 'bottom left', transformStyle: 'preserve-3d'}}>
            <Bookshelf/>
          </div>

          <div className="absolute z-30 drop-shadow-[0_10px_8px_rgba(0,0,0,0.2)]" style={{bottom:'40%',left:'920px', transform: 'rotateY(0deg) translateZ(20px)', transformStyle: 'preserve-3d'}}>
            <LilyPot/>
          </div>

          <div className="absolute z-30 drop-shadow-[0_15px_20px_rgba(0,0,0,0.25)]" style={{bottom:'40%',left:'1040px', transform: 'rotateY(-5deg) translateZ(50px)', transformStyle: 'preserve-3d'}}>
            <Armchair/>
          </div>

          <div className="absolute z-30 drop-shadow-[0_10px_15px_rgba(0,0,0,0.2)]" style={{bottom:'40%',left:'1280px', transform: 'rotateY(-10deg) translateZ(40px)', transformStyle: 'preserve-3d'}}>
            <CenterPlant/>
          </div>

          <div className="absolute z-30 drop-shadow-[0_15px_15px_rgba(0,0,0,0.25)]" style={{bottom:'40%',left:'1540px', transform: 'rotateY(-15deg) translateZ(80px)', transformStyle: 'preserve-3d'}}>
            <VinylPlayer/>
          </div>

          <div className="absolute z-20 drop-shadow-[0_10px_15px_rgba(0,0,0,0.2)]" style={{bottom:'40%',left:'2000px', transform: 'rotateY(-18deg) translateZ(100px)', transformStyle: 'preserve-3d'}}>
            <TallPlant/>
          </div>

          <div className="absolute z-30 drop-shadow-[0_15px_15px_rgba(0,0,0,0.3)]" style={{bottom:'40%',left:'2300px', transform: 'rotateY(-20deg) translateZ(120px)', transformStyle: 'preserve-3d'}}>
            <RetroTV/>
          </div>

          <div className="absolute z-20 drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)]" style={{bottom:'40%',left:'2750px', transform: 'rotateY(-25deg) translateZ(160px)', transformStyle: 'preserve-3d'}}>
            <FloorLamp/>
          </div>

        </motion.div>

        {/* ── Overlays ── */}
        <AnimatePresence>
          {activeItem==='bookshelf' && <div className="fixed inset-0 z-[300]"><BookOverlay/></div>}
          {activeItem==='vinyl'     && <div className="fixed inset-0 z-[300]"><VinylOverlay/></div>}
          {activeItem==='tv'        && <div className="fixed inset-0 z-[300]"><MovieOverlay/></div>}
        </AnimatePresence>
      </div>
    </div>
  )
}
