import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeUp from './FadeUp'

const testimonials = [
  {
    name: 'Connor Reyes',
    role: 'Owner, 2023 Porsche 911',
    text: "My 911 has never looked better — GlossGuard's ceramic coating brought back a depth in the paint I didn't think was possible. Water just sheets right off. Worth every penny.",
  },
  {
    name: 'Michelle & Dave Tran',
    role: 'Owners, Range Rover Sport',
    text: "We brought in our SUV for an interior recovery after years of kids and a dog. It looks brand new. The team was meticulous and the before-and-after photos blew us away.",
  },
  {
    name: 'Omar Haddad',
    role: 'Fleet Manager, Apex Rentals',
    text: 'GlossGuard handles detailing for our entire rental fleet. Consistent quality, fast turnaround, and our cars always look rental-ready. Could not ask for a better partner.',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section
      className="section-padding"
      style={{ background: 'rgba(255,255,255,0.01)' }}
    >
      <div className="mx-auto" style={{ maxWidth: '900px' }}>
        <FadeUp>
          <p
            className="text-xs font-bold uppercase mb-5 text-center"
            style={{ letterSpacing: '3px', color: '#FF7A00' }}
          >
            Testimonials
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2
            className="font-black leading-none mb-16 text-center"
            style={{ fontSize: 'clamp(36px,5vw,60px)', letterSpacing: '-1.5px' }}
          >
            Drivers Who <span className="gradient-text">Trust Us</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div
            className="glass rounded-3xl text-center"
            style={{ padding: '60px' }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <p
                  className="leading-relaxed italic mb-9"
                  style={{
                    fontSize: '22px',
                    color: 'rgba(240,237,232,0.85)',
                    fontFamily: 'Georgia, serif',
                    fontWeight: 400,
                  }}
                >
                  "{testimonials[active].text}"
                </p>
                <div className="font-bold" style={{ fontSize: '15px' }}>
                  {testimonials[active].name}
                </div>
                <div className="font-semibold mt-1" style={{ fontSize: '13px', color: '#FF7A00' }}>
                  {testimonials[active].role}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-2.5 mt-10">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="rounded border-none cursor-pointer transition-all duration-300"
                  style={{
                    width: i === active ? '32px' : '8px',
                    height: '8px',
                    background: i === active ? '#FF7A00' : 'rgba(255,255,255,0.2)',
                    padding: 0,
                  }}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
