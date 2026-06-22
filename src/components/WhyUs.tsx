import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const features = [
  { icon: '🛡', title: 'Certified Ceramic Installers', desc: 'IDA-certified technicians trained on premium ceramic coating systems, applied to manufacturer spec.' },
  { icon: '💎', title: 'Premium-Grade Products', desc: 'Professional 9H ceramic coatings, Italian microfiber, and pH-balanced chemicals — never big-box products.' },
  { icon: '🔍', title: 'Paint Protection Expertise', desc: 'From PPF to multi-stage correction, every recommendation is matched to your paint and budget.' },
  { icon: '⭐', title: 'Attention To Detail', desc: 'Every panel, seam, and crevice gets the same meticulous care — no shortcuts, no rushed jobs.' },
  { icon: '🏎', title: 'Luxury Vehicle Experience', desc: 'Trusted with Porsches, Ferraris, and daily drivers alike. Every vehicle gets showroom-level treatment.' },
  { icon: '✅', title: 'Satisfaction Guarantee', desc: "If you're not thrilled with the finish, we'll make it right — no questions asked." },
]

export default function WhyUs() {
  return (
    <section className="sp" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="mx-auto" style={{ maxWidth: '1200px' }}>
        <FadeUp><p className="text-xs font-bold uppercase mb-5" style={{ letterSpacing: '3px', color: '#FF7A00' }}>Why GlossGuard</p></FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="font-black leading-none mb-12 lg:mb-16" style={{ fontSize: 'clamp(32px,5vw,58px)', letterSpacing: '-1.5px', maxWidth: '560px' }}>
            The Shine Others <span className="gradient-text">Try to Match</span>
          </h2>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -4, borderColor: 'rgba(255,122,0,0.3)', background: 'rgba(255,255,255,0.05)' }}
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', padding: '32px', transition: 'all 0.3s' }}
              >
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold mb-2.5" style={{ fontSize: '16px' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,237,232,0.55)' }}>{f.desc}</p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
