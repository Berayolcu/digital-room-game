'use client'

import { useState, useEffect, useTransition } from 'react'
import { motion } from 'framer-motion'
import { Plus, BookOpen, PenLine, Loader2 } from 'lucide-react'
import { createBook, createBookNote, getBooks } from '@/app/actions/bookActions'

export default function BookOverlay() {
  const [books, setBooks] = useState<any[]>([])
  const [activeBookId, setActiveBookId] = useState<string | null>(null)
  
  const [isPendingBook, startTransitionBook] = useTransition()
  const [isPendingNote, startTransitionNote] = useTransition()
  
  const [errorBook, setErrorBook] = useState<string | null>(null)
  const [errorNote, setErrorNote] = useState<string | null>(null)

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    const res = await getBooks()
    if (res.success && res.data) {
      setBooks(res.data)
      if (res.data.length > 0 && !activeBookId) {
        setActiveBookId(res.data[0].id)
      }
    }
  }

  const handleAddBook = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorBook(null)
    const form = e.currentTarget
    const formData = new FormData(form)

    startTransitionBook(async () => {
      const res = await createBook(formData)
      if (res.success) {
        form.reset()
        await fetchBooks()
        if (res.data) setActiveBookId(res.data.id)
      } else {
        setErrorBook(res.error)
      }
    })
  }

  const handleAddNote = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!activeBookId) return
    setErrorNote(null)
    const form = e.currentTarget
    const formData = new FormData(form)
    
    const pageNumberStr = formData.get('pageNumber') as string
    const pageNumber = pageNumberStr ? Number(pageNumberStr) : null
    const noteContent = formData.get('noteContent') as string

    startTransitionNote(async () => {
      const res = await createBookNote(activeBookId, pageNumber, noteContent)
      if (res.success) {
        form.reset()
        await fetchBooks() // Refresh to get the new note
      } else {
        setErrorNote(res.error)
      }
    })
  }

  const activeBook = books.find(b => b.id === activeBookId)

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="absolute inset-4 md:inset-10 lg:inset-20 bg-neutral-900/95 border border-amber-900/50 rounded-3xl shadow-2xl backdrop-blur-md overflow-hidden flex flex-col md:flex-row z-50"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Left Panel: List & Form */}
      <div className="w-full md:w-1/3 bg-neutral-950/80 border-r border-amber-900/30 p-8 flex flex-col overflow-y-auto">
        <h2 className="text-3xl font-serif text-amber-500 mb-8 flex items-center gap-3">
          <BookOpen size={28} /> Kütüphane
        </h2>

        {/* Add Form */}
        <form className="mb-8 p-5 bg-neutral-900/80 rounded-2xl border border-neutral-800 shadow-inner" onSubmit={handleAddBook}>
          <h3 className="text-xs font-bold text-neutral-500 mb-4 uppercase tracking-widest">Yeni Kitap Ekle</h3>
          <input type="text" name="title" required placeholder="Kitap Adı" className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-neutral-200 mb-3 focus:border-amber-700 outline-none transition-colors" />
          <input type="text" name="author" required placeholder="Yazar" className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-neutral-200 mb-4 focus:border-amber-700 outline-none transition-colors" />
          {errorBook && <p className="text-red-500 text-xs mb-3">{errorBook}</p>}
          <button disabled={isPendingBook} className="w-full bg-amber-900/60 hover:bg-amber-800 text-amber-50 py-3 rounded-xl text-sm font-bold tracking-wide transition-all flex items-center justify-center gap-2 border border-amber-700/50 disabled:opacity-50">
            {isPendingBook ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />}
            {isPendingBook ? 'Ekleniyor...' : 'Rafa Ekle'}
          </button>
        </form>

        {/* List */}
        <div className="flex-1 space-y-3">
          {books.length === 0 ? <p className="text-neutral-500 text-sm">Henüz kitap eklenmedi.</p> : books.map(book => (
            <div 
              key={book.id} 
              onClick={() => setActiveBookId(book.id)}
              className={`p-4 rounded-xl cursor-pointer transition-all border ${activeBookId === book.id ? 'bg-amber-900/30 border-amber-700/50 shadow-[0_0_15px_rgba(180,83,9,0.2)]' : 'bg-neutral-900/50 border-neutral-800 hover:border-neutral-700'}`}
            >
              <div className="font-serif text-lg text-amber-50">{book.title}</div>
              <div className="text-sm text-neutral-400 mt-1">{book.author}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel: Open Book & Notes */}
      <div className="flex-1 p-6 md:p-12 flex items-center justify-center relative overflow-hidden bg-stone-900">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-amber-900/20 to-transparent pointer-events-none" />

        {activeBook ? (
          <div className="w-full max-w-3xl aspect-[4/3] bg-[#f4ecd8] rounded-md shadow-2xl flex text-stone-800 font-serif relative z-10 before:absolute before:inset-y-0 before:left-1/2 before:w-[2px] before:bg-stone-400/50 before:-ml-[1px] before:shadow-[-2px_0_5px_rgba(0,0,0,0.1)]">
            
            {/* Left Page (Details) */}
            <div className="w-1/2 p-10 md:p-14 border-r border-black/5 flex flex-col justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-3 text-stone-900 leading-tight">{activeBook.title}</h1>
                <h2 className="text-xl text-stone-600 mb-8 italic">{activeBook.author}</h2>
              </div>
              
              <div className="mt-auto">
                <form className="flex flex-col gap-3" onSubmit={handleAddNote}>
                  <label className="text-xs font-bold text-stone-500 uppercase tracking-widest border-b border-stone-300 pb-2 mb-2">Not Ekle</label>
                  <input type="number" name="pageNumber" placeholder="Sayfa" className="bg-transparent border-b border-stone-400 px-2 py-2 outline-none text-sm w-24 focus:border-stone-800 transition-colors placeholder:text-stone-400" />
                  <textarea name="noteContent" required placeholder="Düşüncelerin..." className="bg-transparent border-b border-stone-400 px-2 py-2 outline-none text-sm resize-none h-24 focus:border-stone-800 transition-colors placeholder:text-stone-400" />
                  {errorNote && <p className="text-red-500 text-xs">{errorNote}</p>}
                  <button disabled={isPendingNote} className="self-end mt-2 text-xs border-2 border-stone-800 text-stone-800 px-4 py-2 rounded font-bold hover:bg-stone-800 hover:text-[#f4ecd8] transition-all flex items-center gap-2 disabled:opacity-50">
                    {isPendingNote ? <Loader2 size={14} className="animate-spin" /> : <PenLine size={14} />} 
                    {isPendingNote ? 'Kaydediliyor...' : 'Not Düş'}
                  </button>
                </form>
              </div>
            </div>

            {/* Right Page (Notes) */}
            <div className="w-1/2 p-10 md:p-14 overflow-y-auto relative">
              <div className="absolute top-0 bottom-0 left-8 w-[1px] bg-red-800/20" /> {/* Margin line */}
              <h3 className="text-xs font-bold text-stone-500 mb-6 uppercase tracking-widest border-b border-stone-300 pb-2 pl-4">Notlar</h3>
              
              <div className="space-y-8 pl-4">
                {activeBook.notes?.map((note: any) => (
                  <div key={note.id} className="relative group">
                    <div className="absolute -left-12 top-1 w-6 text-right text-xs font-bold text-amber-700/80">
                      s.{note.pageNumber || '-'}
                    </div>
                    <span className="text-base leading-loose text-stone-700 font-medium">{note.noteContent}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ) : (
          <div className="text-amber-500/50 font-serif italic text-2xl">Okumak için bir kitap seçin</div>
        )}
      </div>
    </motion.div>
  )
}
