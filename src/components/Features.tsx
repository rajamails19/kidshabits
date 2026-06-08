import { CheckCircle2 } from 'lucide-react'

const features = [
  {
    emoji: '🧩',
    title: 'Personalized Activities',
    desc: 'Age-matched motor, cognitive, and social activities tailored to your child\'s unique development profile.',
    color: 'hsl(12,80%,92%)',
    iconBg: 'hsl(12,76%,61%)',
  },
  {
    emoji: '🤖',
    title: 'AI Assistant Support',
    desc: 'Voice-activated parenting guidance for sleep routines, behavioral regulation, and anxiety management.',
    color: 'hsl(168,50%,92%)',
    iconBg: 'hsl(168,45%,45%)',
  },
  {
    emoji: '👩‍⚕️',
    title: 'Expert Consultations',
    desc: 'Book video sessions with verified child development specialists whenever you need professional guidance.',
    color: 'hsl(280,65%,93%)',
    iconBg: 'hsl(280,60%,65%)',
  },
  {
    emoji: '🔒',
    title: 'Privacy First',
    desc: 'GDPR compliant with encrypted storage. Your family\'s data is fully protected and under your control.',
    color: 'hsl(12,80%,92%)',
    iconBg: 'hsl(12,76%,61%)',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 lg:px-10" style={{ background: 'hsl(40,20%,94%)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-5"
              style={{ background: 'hsl(280,65%,93%)', color: 'hsl(280,60%,45%)' }}>
              ✨ Why KUDOS
            </div>
            <h2 className="text-4xl lg:text-5xl font-black mb-5 tracking-tight leading-tight"
              style={{ color: 'hsl(20,14%,15%)' }}>
              Help your child{' '}
              <span style={{ color: 'hsl(280,60%,65%)' }}>discover</span>{' '}
              their potential
            </h2>
            <p className="text-lg mb-8" style={{ color: 'hsl(20,10%,45%)' }}>
              We combine the latest developmental science with technology to create a support system that grows with your child.
            </p>
            <div className="flex flex-col gap-3">
              {[
                'Science-backed by leading child psychologists',
                'Personalized for your child\'s unique pace',
                'Available 24/7 — always there when you need it',
                'Supports 0–6 year developmental window',
              ].map(pt => (
                <div key={pt} className="flex items-center gap-3">
                  <CheckCircle2 size={18} style={{ color: 'hsl(12,76%,61%)', flexShrink: 0 }} />
                  <span className="text-sm font-semibold" style={{ color: 'hsl(20,14%,20%)' }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — feature cards */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 ${i === 1 ? 'mt-6' : ''}`}
                style={{
                  background: f.color,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-3"
                  style={{ background: f.iconBg }}>
                  <span>{f.emoji}</span>
                </div>
                <h3 className="font-bold text-sm mb-1.5" style={{ color: 'hsl(20,14%,15%)' }}>
                  {f.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'hsl(20,10%,45%)' }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
