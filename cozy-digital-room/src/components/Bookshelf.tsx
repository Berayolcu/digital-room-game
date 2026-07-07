'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRoomStore } from '@/store/useRoomStore'
import { Book } from 'lucide-react'
import { getBooks } from '@/app/actions/bookActions'

export default function Bookshelf() {
  const { activeItem, setActiveItem } = useRoomStore()
  const isActive = activeItem === 'bookshelf'
  const [books, setBooks] = useState<any[]>([])

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    const res = await getBooks()
    if (res.success && res.data) {
      setBooks(res.data)
    }
  }

  const renderShelfBooks = (startIndex: number, endIndex: number) => {
    const shelfBooks = books.slice(startIndex, endIndex);
    if (shelfBooks.length === 0) return null;

    return (
      <div className="flex w-full items-end justify-start px-2">
        {shelfBooks.map((book, idx) => {
           const colors = ['#8d6363', '#4a6073', '#476f57', '#644e73', '#b38259', '#3e4854', '#8c7d75', '#984a51'];
           const heights = ['40px', '48px', '56px', '64px'];
           const widths = ['14px', '18px', '22px', '26px'];
           
           const color = colors[(startIndex + idx) % colors.length];
           const height = heights[(startIndex + idx) % heights.length];
           const width = widths[(startIndex + idx) % widths.length];
           
           const isLeaning = (startIndex + idx) % 4 === 3;
           
           return (
             <div 
               key={book.id} 
               style={{
                 width, height, backgroundColor: color,
                 marginLeft: isLeaning ? '4px' : '1px',
                 transform: isLeaning ? 'rotate(12deg)' : 'none',
                 transformOrigin: 'bottom left',
                 boxShadow: 'inset -3px 0 6px rgba(0,0,0,0.2), 2px 2px 4px rgba(0,0,0,0.3)',
                 borderRadius: '3px 3px 1px 1px',
                 borderLeft: '1px solid rgba(255,255,255,0.1)'
               }}
               className="relative overflow-hidden cursor-help transition-transform hover:-translate-y-1 shrink-0"
               title={book.title}
             >
                <div className="absolute top-1 left-0 right-0 h-[2px] bg-white/20" />
                <div className="absolute bottom-1 left-0 right-0 h-[2px] bg-white/20" />
             </div>
           )
        })}
      </div>
    )
  }

  return (
    <div className="relative flex items-end justify-center">
      
      {/* 1. Bookshelf (Main Interactive Object) */}
      <motion.div
        layoutId="bookshelf"
        className={`relative cursor-pointer group flex flex-col items-center justify-end z-10 ${
          isActive ? 'scale-110 z-50' : ''
        }`}
        onClick={(e) => {
          e.stopPropagation()
          setActiveItem(isActive ? null : 'bookshelf')
        }}
        whileHover={!isActive ? { y: -2 } : {}}
        whileTap={!isActive ? { scale: 0.98 } : {}}
      >
        {/* Bookshelf 3D Container */}
        <div className="relative" style={{ width: '340px', height: '280px', transformStyle: 'preserve-3d' }}>
          
          {/* LEFT FACE (Depth) */}
          <div className="absolute top-0 bottom-0 left-0 bg-[#2d1b14] border-y-[14px] border-[#1f110c] shadow-[inset_-10px_0_20px_rgba(0,0,0,0.8)] origin-left"
               style={{ width: '60px', transform: 'rotateY(-90deg)' }} />

          {/* FRONT FACE (Main Bookshelf) */}
          <div 
            className="absolute inset-0 flex flex-col justify-between overflow-hidden"
            style={{
              background: 'linear-gradient(to right, #4a3328, #5c4234, #4a3328)',
              border: '12px solid #362218',
              borderTopWidth: '16px',
              borderBottomWidth: '14px',
              boxShadow: 'inset 0 15px 30px rgba(0,0,0,0.7), 8px 10px 20px rgba(0,0,0,0.4)',
              borderRadius: '4px',
              transform: 'translateZ(60px)'
            }}
          >
          {/* Wood grain overlay */}
          <div className="absolute inset-0 opacity-15 pointer-events-none z-0" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(0,0,0,0.1) 4px, rgba(0,0,0,0.1) 8px)'
          }} />

          {/* Vertical Middle Divider */}
          <div className="absolute top-0 bottom-0 left-1/2 w-[10px] -translate-x-1/2 bg-[#362218] z-20 shadow-[0_0_15px_rgba(0,0,0,0.8)] border-x border-[#2d1b14]" />
          
          {/* Shelves */}
          {[0, 1, 2].map((shelfIdx) => (
            <div key={shelfIdx} 
              className="flex-1 border-b-[8px] border-[#362218] flex relative z-10"
              style={{ boxShadow: '0 8px 10px -5px rgba(0,0,0,0.6)' }}
            >
              {/* Left Compartment */}
              <div className="w-1/2 h-full flex items-end pb-[1px] relative overflow-hidden">
                {renderShelfBooks(shelfIdx * 10, shelfIdx * 10 + 5)}
              </div>
              {/* Right Compartment */}
              <div className="w-1/2 h-full flex items-end pb-[1px] relative overflow-hidden pl-3">
                {renderShelfBooks(shelfIdx * 10 + 5, (shelfIdx + 1) * 10)}
              </div>
            </div>
          ))}
          </div>
        </div>
        
        {/* Label */}
        <div className="absolute -bottom-10 flex items-center gap-2 text-amber-100/90 font-semibold tracking-widest text-[10px] bg-black/80 px-4 py-1.5 rounded-full backdrop-blur-md shadow-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-y-1">
          <Book size={12} className="text-amber-400" />
          <span>KÜTÜPHANE</span>
        </div>
      </motion.div>

    </div>
  )
}
