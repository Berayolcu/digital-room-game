'use client'

import { useState, useEffect, useTransition } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Tv, Star, Plus, Loader2 } from 'lucide-react'
import { createMovieDVD, getMovieDVDs } from '@/app/actions/movieActions'

export default function MovieOverlay() {
  const [movies, setMovies] = useState<any[]>([])
  const [activeMovieId, setActiveMovieId] = useState<string | null>(null)
  
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchMovies()
  }, [])

  const fetchMovies = async () => {
    const res = await getMovieDVDs()
    if (res.success && res.data) {
      setMovies(res.data)
      if (res.data.length > 0 && !activeMovieId) {
        setActiveMovieId(res.data[0].id)
      }
    }
  }

  const handleAddMovie = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    const form = e.currentTarget
    const formData = new FormData(form)
    
    const title = formData.get('title') as string
    const tmdbMovieId = formData.get('tmdbMovieId') as string
    const userRating = Number(formData.get('userRating'))
    const userReview = formData.get('userReview') as string
    
    const coverUrl = 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=400&h=600' // mock cover

    startTransition(async () => {
      const res = await createMovieDVD(title, tmdbMovieId, coverUrl, userRating, userReview)
      if (res.success) {
        form.reset()
        await fetchMovies()
        if (res.data) setActiveMovieId(res.data.id)
      } else {
        setError(res.error)
      }
    })
  }

  const activeMovie = movies.find(m => m.id === activeMovieId)

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="absolute inset-4 md:inset-10 lg:inset-20 bg-neutral-900/95 border border-cyan-900/50 rounded-3xl shadow-2xl backdrop-blur-md overflow-hidden flex flex-col md:flex-row z-50"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Left: VHS/DVD Shelf */}
      <div className="w-full md:w-1/3 p-8 flex flex-col border-r border-cyan-900/30 overflow-y-auto bg-neutral-950/50">
        <h2 className="text-3xl font-black text-cyan-500 mb-8 flex items-center gap-3 tracking-widest uppercase">
          <Tv size={28} /> Video Arşivi
        </h2>

        {/* Add Movie Form */}
        <form className="mb-10 p-5 bg-neutral-900 rounded-2xl border border-cyan-900/30 shadow-inner" onSubmit={handleAddMovie}>
          <h3 className="text-xs font-bold text-cyan-700 mb-4 uppercase tracking-widest">Yeni Kaset Ekle</h3>
          <input type="text" name="title" required placeholder="Film Adı" className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-neutral-200 mb-3 focus:border-cyan-700 outline-none transition-colors font-mono" />
          <input type="text" name="tmdbMovieId" required placeholder="TMDB ID" className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-neutral-200 mb-3 focus:border-cyan-700 outline-none transition-colors font-mono" />
          <div className="flex gap-2 mb-3">
             <input type="number" name="userRating" min="1" max="5" placeholder="Puan (1-5)" className="w-1/3 bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-neutral-200 focus:border-cyan-700 outline-none transition-colors font-mono" />
             <input type="text" name="userReview" placeholder="İnceleme (Kısa)" className="w-2/3 bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-neutral-200 focus:border-cyan-700 outline-none transition-colors font-mono" />
          </div>
          {error && <p className="text-red-500 text-xs mb-3">{error}</p>}
          <button disabled={isPending} className="w-full bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-800 py-3 rounded-xl text-sm font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
            {isPending ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />}
            {isPending ? 'Kaydediliyor...' : 'Arşive Kaydet'}
          </button>
        </form>

        {/* Tape List */}
        <div className="flex-1 space-y-4">
          {movies.length === 0 ? <p className="text-neutral-500 text-sm font-mono">Arşiv boş.</p> : movies.map(movie => (
            <div 
              key={movie.id} 
              onClick={() => setActiveMovieId(movie.id)}
              className={`relative cursor-pointer group p-4 rounded-lg bg-stone-900 border-2 transition-all overflow-hidden ${activeMovieId === movie.id ? 'border-cyan-600 shadow-[0_0_15px_rgba(8,145,178,0.4)]' : 'border-stone-800 hover:border-stone-600'}`}
            >
              {/* VHS Spine Tape texture */}
              <div className="absolute left-0 top-0 bottom-0 w-3 bg-black/60 border-r border-white/10 flex flex-col justify-between py-2 items-center">
                 <div className="w-1 h-1 bg-white/20 rounded-full" />
                 <div className="w-1 h-1 bg-white/20 rounded-full" />
              </div>
              <div className="pl-6 font-mono font-bold text-stone-300 group-hover:text-cyan-400 transition-colors text-lg flex flex-col">
                {movie.title} 
                <span className="text-stone-500 text-xs mt-1 tracking-widest">
                  {new Date(movie.createdAt).getFullYear()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Retro TV Display */}
      <div className="w-full md:w-2/3 bg-neutral-950 p-6 md:p-12 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-cyan-900/10 to-transparent pointer-events-none" />

        <div className="w-full max-w-2xl aspect-[4/3] md:aspect-video bg-stone-400 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-b-[12px] border-stone-500 p-5 flex relative z-10">
          {/* Screen Container */}
          <div className="flex-1 bg-black rounded-2xl p-2 shadow-inner border-8 border-stone-600 relative overflow-hidden flex">
            {/* CRT Effects Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 mix-blend-overlay z-30 pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.3)_51%)] bg-[length:100%_4px] z-30 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/30 to-transparent z-30 pointer-events-none" />
            
            {/* Content Area */}
            <AnimatePresence mode="wait">
              {activeMovie ? (
                <motion.div 
                  key={activeMovie.id}
                  initial={{ opacity: 0, filter: "blur(10px) brightness(2)" }}
                  animate={{ opacity: 1, filter: "blur(0px) brightness(1)" }}
                  exit={{ opacity: 0, filter: "blur(10px) brightness(0)" }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full flex bg-stone-900 z-20"
                >
                  <div className="w-1/3 h-full overflow-hidden relative border-r-2 border-cyan-900/50">
                    <div className="absolute inset-0 bg-cyan-500/20 mix-blend-color z-10" />
                    <img src={activeMovie.coverUrl} alt={activeMovie.title} className="w-full h-full object-cover grayscale contrast-125" />
                  </div>
                  
                  <div className="w-2/3 p-6 md:p-8 flex flex-col justify-center text-cyan-50 font-mono relative overflow-hidden">
                    <h1 className="text-4xl md:text-5xl font-black mb-2 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] leading-tight">{activeMovie.title}</h1>
                    <h2 className="text-cyan-400 mb-8 text-xl tracking-widest">{new Date(activeMovie.createdAt).getFullYear()}</h2>
                    
                    <div className="flex gap-2 mb-8">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={24} className={i < (activeMovie.userRating || 0) ? "fill-cyan-400 text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]" : "text-stone-700"} />
                      ))}
                    </div>

                    {activeMovie.userReview && (
                      <p className="text-base md:text-lg leading-relaxed text-cyan-100/90 uppercase tracking-widest border-l-4 border-cyan-800 pl-5">
                        {activeMovie.userReview}
                      </p>
                    )}
                  </div>
                </motion.div>
              ) : (
                 <div className="w-full h-full flex items-center justify-center text-cyan-800/50 font-mono text-xl z-20">Kaset Bekleniyor...</div>
              )}
            </AnimatePresence>
          </div>

          {/* TV Physical Dials */}
          <div className="w-16 md:w-20 ml-5 flex flex-col items-center justify-between py-6">
            {/* Grill */}
            <div className="w-full flex flex-col gap-3 px-2">
              {[...Array(6)].map((_, i) => <div key={i} className="w-full h-1.5 bg-stone-600 rounded-full shadow-inner" />)}
            </div>
            {/* Knobs */}
            <div className="space-y-6">
              <div className="w-12 h-12 rounded-full bg-stone-300 border-b-4 border-stone-500 shadow-md flex items-center justify-center">
                 <div className="w-2 h-4 bg-stone-600 rounded-sm" />
              </div>
              <div className="w-12 h-12 rounded-full bg-stone-300 border-b-4 border-stone-500 shadow-md flex items-center justify-center rotate-45">
                 <div className="w-2 h-4 bg-stone-600 rounded-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
