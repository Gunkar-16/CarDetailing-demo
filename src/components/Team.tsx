import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const team = [
  {
    name: 'Marcus Fielding',
    role: 'Founder & Master Detailer',
    exp: '18 yrs',
    img: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&q=80',
    bio: 'Started detailing cars out of his garage at 19. Built GlossGuard into Edmonton\'s most trusted ceramic coating studio.',
  },
  {
    name: 'Priya Nair',
    role: 'Head of Ceramic Coatings',
    exp: '11 yrs',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    bio: 'IDA-certified ceramic coating specialist who has protected over 1,800 vehicles, from daily drivers to exotics.',
  },
  {
    name: 'Tyler Johansson',
    role: 'Lead Paint Correction Tech',
    exp: '14 yrs',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: 'A perfectionist with a polisher. Tyler has corrected paint on everything from classic muscle cars to brand-new exotics.',
  },
  {
    name: 'Fatima Al-Rashid',
    role: 'Client Relations',
    exp: '9 yrs',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    bio: 'Your point of contact from booking to pickup. Fatima makes sure every detail — and every question — is covered.',
  },
]

export default function Team() {
  return (
    <section
      id="team"
      className="section-padding"
      style={{ background: '#080A0C' }}
    >
      <div className="mx-auto" style={{ maxWidth: '1100px' }}>
        <FadeUp>
          <p className="text-xs font-bold uppercase mb-5" style={{ letterSpacing: '3px', color: '#FF7A00' }}>
            Our People
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2
            className="font-black leading-none mb-14"
            style={{ fontSize: 'clamp(32px,5vw,60px)', letterSpacing: '-1.5px' }}
          >
            The Hands Behind <span className="gradient-text">the Shine</span>
          </h2>
        </FadeUp>

        {/* 1 col mobile → 2 col sm → 4 col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member, i) => (
            <FadeUp key={member.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="rounded-2xl overflow-hidden cursor-pointer group"
                style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.025)' }}
              >
                {/* Photo */}
                <div className="relative overflow-hidden" style={{ height: '220px' }}>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    style={{ objectPosition: '0 20%' }}

                  />
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(to top, rgba(8,10,12,0.7) 0%, transparent 50%)', opacity: 0.6 }}
                  />
                  {/* Hover overlay with bio */}
                  <motion.div
                    className="absolute inset-0 flex items-end p-4"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    style={{ background: 'rgba(8,10,12,0.85)' }}
                  >
                    <p className="text-xs leading-relaxed" style={{ color: 'rgba(240,237,232,0.8)' }}>
                      {member.bio}
                    </p>
                  </motion.div>
                </div>

                {/* Info */}
                <div style={{ padding: '20px 22px 22px' }}>
                  <div className="font-bold mb-1" style={{ fontSize: '15px', letterSpacing: '-0.2px' }}>{member.name}</div>
                  <div className="font-semibold" style={{ fontSize: '12px', color: '#FF7A00' }}>
                    {member.role}
                  </div>
                  <div
                    className="text-xs font-medium mt-2"
                    style={{ color: 'rgba(240,237,232,0.35)' }}
                  >
                    {member.exp} experience
                  </div>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}