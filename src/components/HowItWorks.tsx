const steps = [
  {
    step: '01',
    emoji: '📋',
    title: 'Take an Assessment',
    desc: 'Complete one of our 8 expert-designed evaluations in just 5–10 minutes from any device.',
    color: 'hsl(12,76%,61%)',
    light: 'hsl(12,80%,92%)',
  },
  {
    step: '02',
    emoji: '📊',
    title: 'Get Your Report',
    desc: 'Receive a detailed, easy-to-understand report with clear insights about your child\'s development.',
    color: 'hsl(168,45%,45%)',
    light: 'hsl(168,50%,92%)',
  },
  {
    step: '03',
    emoji: '🎯',
    title: 'Follow Personalized Plan',
    desc: 'Access daily activities and AI guidance tailored specifically to your child\'s unique needs.',
    color: 'hsl(280,60%,65%)',
    light: 'hsl(280,65%,93%)',
  },
  {
    step: '04',
    emoji: '📈',
    title: 'Track Progress',
    desc: 'Watch your child grow with ongoing tracking, new milestones, and expert check-ins.',
    color: 'hsl(12,76%,61%)',
    light: 'hsl(12,80%,92%)',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 lg:px-10" style={{ background: 'hsl(40,20%,94%)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: 'hsl(168,50%,92%)', color: 'hsl(168,45%,35%)' }}>
            🗺️ Simple Process
          </div>
          <h2 className="text-4xl lg:text-5xl font-black mb-4 tracking-tight"
            style={{ color: 'hsl(20,14%,15%)' }}>
            How It Works?
          </h2>
          <p className="text-lg max-w-md mx-auto" style={{ color: 'hsl(20,10%,45%)' }}>
            From a 5-minute check-in to a complete development plan — it's that simple.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px"
            style={{ background: 'linear-gradient(90deg, hsl(12,76%,61%), hsl(168,45%,45%), hsl(280,60%,65%), hsl(12,76%,61%))' }} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(s => (
              <div key={s.step} className="flex flex-col items-center text-center">
                {/* Icon circle */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg"
                    style={{ background: s.light, border: `3px solid ${s.color}` }}>
                    {s.emoji}
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white"
                    style={{ background: s.color }}>
                    {s.step}
                  </div>
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: 'hsl(20,14%,15%)' }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'hsl(20,10%,50%)' }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
