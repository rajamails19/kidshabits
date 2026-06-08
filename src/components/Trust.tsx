import { Shield, Lock, Award, Heart } from 'lucide-react'

const pillars = [
  { icon: <Shield size={22} />, title: 'GDPR Compliant', desc: 'Full EU data protection compliance with transparent data handling.', color: 'hsl(168,50%,92%)', iconColor: 'hsl(168,45%,45%)' },
  { icon: <Lock size={22} />, title: 'End-to-End Encrypted', desc: 'Your family\'s data is encrypted at rest and in transit.', color: 'hsl(12,80%,92%)', iconColor: 'hsl(12,76%,61%)' },
  { icon: <Award size={22} />, title: 'Expert Reviewed', desc: 'All content reviewed by certified child development specialists.', color: 'hsl(280,65%,93%)', iconColor: 'hsl(280,60%,65%)' },
  { icon: <Heart size={22} />, title: 'Family First', desc: 'We never sell your data. Ever. Your trust is our product.', color: 'hsl(168,50%,92%)', iconColor: 'hsl(168,45%,45%)' },
]

export default function Trust() {
  return (
    <section className="py-20 px-6 lg:px-10" style={{ background: 'hsl(40,20%,94%)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-black mb-3 tracking-tight" style={{ color: 'hsl(20,14%,15%)' }}>
            Built with the care your{' '}
            <span style={{ color: 'hsl(168,45%,45%)' }}>family deserves</span>
          </h2>
          <p className="text-base" style={{ color: 'hsl(20,10%,50%)' }}>
            We take privacy as seriously as you take your child's development.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map(p => (
            <div key={p.title} className="p-6 rounded-2xl bg-white border flex flex-col gap-3"
              style={{ borderColor: 'hsl(40,20%,88%)', boxShadow: '0 4px 16px rgba(0,0,0,0.05)' }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: p.color, color: p.iconColor }}>
                {p.icon}
              </div>
              <h3 className="font-bold text-sm" style={{ color: 'hsl(20,14%,15%)' }}>{p.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'hsl(20,10%,50%)' }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
