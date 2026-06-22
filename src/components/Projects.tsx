import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeUp from './FadeUp'

interface Project {
  title: string; cat: string; tag: string; year: string; desc: string; img: string;
}

const projects: Project[] = [
  {
    title: 'The Onyx Package',
    cat: 'Ceramic Coating',
    tag: 'Ceramic Coating',
    year: '2025',
    desc: 'Full-body 9H ceramic coating on a 2024 Porsche 911, including wheels, calipers, and glass for 5-year hydrophobic protection.',
    img: 'https://images.unsplash.com/photo-1708805282706-f44730b7e527?w=800&q=80',
  },
  {
    title: 'Swirl-Free Restoration',
    cat: 'Paint Correction',
    tag: 'Paint Correction',
    year: '2025',
    desc: 'Three-stage paint correction removing years of swirl marks and oxidation, finished with a high-gloss ceramic sealant.',
    img: 'https://images.unsplash.com/photo-1620584898989-d39f7f9ed1b7?w=800&q=80',
  },
  {
    title: 'Midnight M4 Detail',
    cat: 'Ceramic Coating',
    tag: 'Luxury Detail',
    year: '2024',
    desc: 'Full exterior decontamination, paint correction, and ceramic coating on a BMW M4 CS finished in Sapphire Black.',
    img: 'https://images.unsplash.com/photo-1528597469186-bddab681a37f?w=800&q=80',
  },
  {
    title: 'Highland SUV Refresh',
    cat: 'Interior',
    tag: 'SUV Detail',
    year: '2024',
    desc: 'Complete interior deep clean and exterior detail on a family SUV, including leather conditioning and odor elimination.',
    img: 'https://images.unsplash.com/photo-1711512302274-8aafe96481bb?w=800&q=80',
  },
  {
    title: 'Cabin Recovery Project',
    cat: 'Interior',
    tag: 'Interior Detail',
    year: '2024',
    desc: 'Full interior recovery from heavy wear — steam extraction, leather restoration, and headliner cleaning.',
    img: 'https://images.unsplash.com/photo-1652454449601-e83b62eabe94?w=800&q=80',
  },
  {
    title: 'Concours Show Prep',
    cat: 'Paint Correction',
    tag: 'Show Prep',
    year: '2023',
    desc: 'Concours-level show car preparation: paint correction, trim restoration, and a flawless ceramic finish before judging.',
    img: 'https://images.unsplash.com/photo-1711513503808-53380d724182?w=800&q=80',
  },
]

const filters = ['All', 'Ceramic Coating', 'Paint Correction', 'Interior']

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.cat === activeFilter)

  return (
    <section id="projects" className="sp">
      <div className="mx-auto" style={{ maxWidth: '1300px' }}>
        <FadeUp>
          <p className="text-xs font-bold uppercase mb-5" style={{ letterSpacing: '3px', color: '#FF7A00' }}>
            Featured Work
          </p>
        </FadeUp>

        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-6 mb-8">
          <FadeUp>
            <h2 className="font-black leading-none" style={{ fontSize: 'clamp(28px,5vw,58px)', letterSpacing: '-1.5px', maxWidth: '500px' }}>
              Detail Work That Defines <span className="gradient-text">Showrooms</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <button
              className="font-semibold rounded-md cursor-pointer transition-all duration-200 self-start sm:self-auto text-sm whitespace-nowrap"
              style={{ background: 'transparent', color: '#F0EDE8', border: '1px solid rgba(240,237,232,0.25)', padding: '12px 24px' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FF7A00'; e.currentTarget.style.color = '#FF7A00' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(240,237,232,0.25)'; e.currentTarget.style.color = '#F0EDE8' }}
            >
              View All →
            </button>
          </FadeUp>
        </div>

        {/* Filter pills */}
        <FadeUp delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="text-xs font-bold uppercase rounded-full cursor-pointer transition-all duration-200"
                style={{
                  padding: '7px 18px',
                  letterSpacing: '1px',
                  background: activeFilter === f ? '#FF7A00' : 'rgba(255,255,255,0.06)',
                  color: activeFilter === f ? '#0F1115' : 'rgba(240,237,232,0.6)',
                  border: activeFilter === f ? '1px solid #FF7A00' : '1px solid rgba(255,255,255,0.1)',
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Grid — 1 col mobile, 2 col sm, 3 col lg */}
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <motion.div
                  whileHover={{ y: -5 }}
                  className="rounded-2xl overflow-hidden cursor-pointer h-full"
                  style={{ border: '1px solid rgba(255,255,255,0.07)', background: '#111318' }}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ height: '220px' }}>
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,10,15,0.65) 0%, transparent 55%)' }} />
                    {/* Tags */}
                    <div className="absolute top-3 right-3 flex gap-2 flex-wrap justify-end">
                      <span
                        className="inline-block text-xs font-bold uppercase rounded-full"
                        style={{ padding: '4px 11px', background: 'rgba(255,122,0,0.18)', color: '#FF7A00', border: '1px solid rgba(255,122,0,0.3)', letterSpacing: '0.8px' }}
                      >
                        {p.tag}
                      </span>
                    </div>
                  </div>
                  {/* Info */}
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold" style={{ fontSize: '16px', letterSpacing: '-0.3px' }}>{p.title}</h3>
                      <span className="text-xs font-semibold ml-3 flex-shrink-0" style={{ color: 'rgba(240,237,232,0.35)' }}>{p.year}</span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,237,232,0.5)' }}>{p.desc}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </div>
    </section>
  )
}
