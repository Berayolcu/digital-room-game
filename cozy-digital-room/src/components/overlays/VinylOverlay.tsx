'use client'

import { useState, useEffect, useTransition } from 'react'
import { motion } from 'framer-motion'
import { Music, Play, ExternalLink, Plus, Loader2, Trash2 } from 'lucide-react'
import { createMusicPlate, deleteMusicPlate, getMusicPlates } from '@/app/actions/musicActions'

export default function VinylOverlay() {
  const [plates, setPlates] = useState<any[]>([])
  const [activeTrack, setActiveTrack] = useState<string | null>(null)
  const [isPendingAdd, startTransitionAdd] = useTransition()
  const [errorAdd, setErrorAdd] = useState<string | null>(null)

  useEffect(() => {
    fetchPlates()
  }, [])

  const fetchPlates = async () => {
    const res = await getMusicPlates()
    if (res.success && res.data) {
      setPlates(res.data)
    }
  }

  const handleAddPlate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorAdd(null)
    const form = e.currentTarget
    const formData = new FormData(form)
    
    const spotifyTrackId = formData.get('spotifyTrackId') as string
    const trackName = formData.get('trackName') as string
    const artistName = formData.get('artistName') as string
    
    // Fallback cover if not provided by user directly
    const albumCoverUrl = 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=400&h=400'

    startTransitionAdd(async () => {
      const res = await createMusicPlate(trackName, artistName, spotifyTrackId, albumCoverUrl)
      if (res.success) {
        form.reset()
        await fetchPlates()
      } else {
        setErrorAdd(res.error)
      }
    })
  }

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const res = await deleteMusicPlate(id)
    if (res.success) {
      if (activeTrack === id) setActiveTrack(null)
      fetchPlates()
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.95 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="absolute inset-4 md:inset-10 lg:inset-20 bg-neutral-900/95 border border-orange-900/50 rounded-3xl shadow-2xl backdrop-blur-md overflow-hidden flex flex-col md:flex-row z-50"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Left: Vinyl Player Visualizer */}
      <div className="w-full md:w-1/2 bg-neutral-950 p-8 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-orange-900/20 to-transparent pointer-events-none" />
        
        <div className="w-80 h-80 md:w-[450px] md:h-[450px] bg-stone-800 rounded-2xl shadow-2xl p-6 relative flex items-center justify-center border-b-[12px] border-stone-900 z-10">
           {/* Platter and Vinyl */}
           <div className="w-64 h-64 md:w-[350px] md:h-[350px] bg-stone-700 rounded-full shadow-inner flex items-center justify-center border-8 border-stone-900">
            <motion.div 
              animate={{ rotate: activeTrack ? 360 : 0 }}
              transition={{ repeat: activeTrack ? Infinity : 0, duration: 2, ease: "linear" }}
              className="w-[92%] h-[92%] bg-black rounded-full shadow-lg flex items-center justify-center relative"
            >
              {/* Grooves */}
              <div className="absolute inset-3 rounded-full border border-stone-800/60" />
              <div className="absolute inset-8 rounded-full border border-stone-800/60" />
              <div className="absolute inset-14 rounded-full border border-stone-800/60" />
              <div className="absolute inset-20 rounded-full border border-stone-800/60" />
              
              {/* Center Label */}
              <div className="w-28 h-28 md:w-32 md:h-32 bg-orange-600 rounded-full flex items-center justify-center shadow-inner relative overflow-hidden">
                <div className="absolute w-full h-1/2 bg-orange-700 top-0" />
                <div className="w-4 h-4 bg-stone-900 rounded-full z-10 border-2 border-orange-400" />
              </div>
            </motion.div>
          </div>

          {/* Tonearm */}
          <motion.div 
            className="absolute right-6 top-10 origin-top-right w-3 h-56 md:h-64 bg-zinc-300 rounded-full shadow-2xl"
            animate={{ rotate: activeTrack ? 22 : 0 }}
            transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          >
            <div className="absolute -top-4 -right-4 w-10 h-10 bg-zinc-400 rounded-full shadow-md border-4 border-zinc-500 flex items-center justify-center">
               <div className="w-2 h-2 bg-zinc-800 rounded-full" />
            </div>
            <div className="absolute bottom-0 -left-3 w-8 h-14 bg-zinc-800 rounded-sm shadow-xl flex items-end p-1">
               <div className="w-full h-2 bg-zinc-600 rounded-sm" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right: Track List & Form */}
      <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col bg-neutral-900 overflow-y-auto border-l border-orange-900/30">
        <h2 className="text-3xl font-black text-orange-500 mb-10 flex items-center gap-3 tracking-wide">
          <Music size={32} /> Plaklar
        </h2>

        {/* Tracks List */}
        <div className="space-y-4 mb-10 flex-1">
          {plates.length === 0 ? <p className="text-neutral-500 text-sm">Henüz plak eklenmedi.</p> : plates.map(track => (
            <div 
              key={track.id} 
              className={`p-5 rounded-2xl flex items-center justify-between border-2 transition-all ${activeTrack === track.id ? 'bg-orange-950/40 border-orange-600 shadow-[0_0_20px_rgba(234,88,12,0.15)]' : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'}`}
            >
              <div className="flex items-center gap-5">
                <button 
                  onClick={() => setActiveTrack(activeTrack === track.id ? null : track.id)}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${activeTrack === track.id ? 'bg-orange-600 text-white shadow-[0_0_15px_rgba(234,88,12,0.6)] scale-105' : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'}`}
                >
                  <Play size={24} className={activeTrack === track.id ? "animate-pulse ml-1" : "ml-1"} />
                </button>
                <div>
                  <div className="font-bold text-lg text-neutral-200 mb-1">{track.trackName}</div>
                  <div className="text-sm font-medium text-neutral-500 uppercase tracking-widest">{track.artistName}</div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button 
                  onClick={() => window.open(`https://open.spotify.com/track/${track.spotifyTrackId}`, '_blank')}
                  className="p-3 text-neutral-500 hover:text-green-500 hover:bg-green-500/10 rounded-full transition-colors flex items-center gap-2 text-sm font-bold"
                  title="Spotify'da Aç"
                >
                  <ExternalLink size={20} />
                </button>
                <button 
                  onClick={(e) => handleDelete(track.id, e)}
                  className="p-3 text-neutral-500 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-colors"
                  title="Plağı Sil"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Form */}
        <form className="p-6 bg-neutral-950 rounded-2xl border border-neutral-800 shadow-inner" onSubmit={handleAddPlate}>
          <h3 className="text-xs font-bold text-neutral-500 mb-5 uppercase tracking-widest">Koleksiyona Ekle</h3>
          <input type="text" name="trackName" required placeholder="Şarkı Adı" className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-5 py-4 text-sm text-neutral-200 mb-4 focus:border-orange-700 outline-none transition-colors" />
          <div className="flex gap-4 mb-3">
            <input type="text" name="artistName" required placeholder="Sanatçı" className="w-1/2 bg-neutral-900 border border-neutral-800 rounded-xl px-5 py-4 text-sm text-neutral-200 focus:border-orange-700 outline-none transition-colors" />
            <input type="text" name="spotifyTrackId" required placeholder="Spotify Track ID" className="w-1/2 bg-neutral-900 border border-neutral-800 rounded-xl px-5 py-4 text-sm text-neutral-200 focus:border-orange-700 outline-none transition-colors" />
          </div>
          {errorAdd && <p className="text-red-500 text-xs mb-3">{errorAdd}</p>}
          <button disabled={isPendingAdd} className="w-full bg-orange-600 hover:bg-orange-500 text-white rounded-xl py-3 text-sm font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-900/50 disabled:opacity-50">
            {isPendingAdd ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />} 
            {isPendingAdd ? 'Ekleniyor...' : 'Plak Ekle'}
          </button>
        </form>
      </div>
    </motion.div>
  )
}
