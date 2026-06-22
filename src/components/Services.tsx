import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const services = [
  { title: 'Ceramic Coating', desc: 'Multi-year 9H ceramic protection that locks in gloss and repels dirt, UV, and grime.', icon: '💎' },
  { title: 'Paint Correction', desc: 'Multi-stage polishing that removes swirls, scratches, and oxidation to reveal true paint depth.', icon: '✨' },
  { title: 'Exterior Detailing', desc: 'Hand wash, clay bar decontamination, and sealant for a deep, mirror-like shine.', icon: '🚗' },
  { title: 'Interior Deep Cleaning', desc: 'Steam extraction, leather conditioning, and odor elimination — inside out, top to bottom.', icon: '🧼' },
  { title: 'Engine Bay Detailing', desc: 'Careful degreasing and dressing that makes your engine bay look as good as it runs.', icon: '⚙️' },
  { title: 'Headlight Restoration', desc: 'Remove yellowing and haze to restore clarity, brightness, and curb appeal.', icon: '💡' },
  { title: 'Scratch Removal', desc: 'Targeted polishing and touch-up correction that erases light scratches and scuffs.', icon: '🔍' },
  { title: 'Paint Protection Film', desc: 'Self-healing film on high-impact areas to guard against rock chips and road debris.', icon: '🛡' },
  { title: 'Maintenance Washes', desc: 'Scheduled wash plans that keep your ceramic coating performing at its best year-round.', icon: '🔁' },
  // { title: 'Fleet Detailing', desc: 'Volume detailing programs for dealerships, rental fleets, and corporate vehicles.', icon: '🚐' },
]

export default function Services() {
  return (
    <section
      id="services"
      className="section-padding"
      style={{ background: '#080A0C' }}
    >
      <div className="mx-auto" style={{ maxWidth: '1200px' }}>
        <FadeUp>
          <p className="text-xs font-bold uppercase mb-5" style={{ letterSpacing: '3px', color: '#FF7A00' }}>
            What We Detail
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2
            className="font-black leading-none mb-12 lg:mb-16"
            style={{ fontSize: 'clamp(32px,5vw,60px)', letterSpacing: '-1.5px', maxWidth: '500px' }}
          >
            Every Vehicle. <span className="gradient-text">One Standard.</span>
          </h2>
        </FadeUp>

        {/* 1 col mobile → 2 col sm → 3 col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <FadeUp key={s.title} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -6 }}
                className="rounded-2xl cursor-pointer h-full"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  padding: '32px',
                  transition: 'background 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,122,0,0.07)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.025)'
                }}
              >
                <div className="text-4xl mb-5">{s.icon}</div>
                <h3 className="font-bold mb-2.5" style={{ fontSize: '18px', letterSpacing: '-0.3px' }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,237,232,0.5)' }}>
                  {s.desc}
                </p>
                <div className="mt-6 text-sm font-bold" style={{ color: '#FF7A00' }}>
                  Learn more →
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
