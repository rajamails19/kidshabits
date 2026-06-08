const chats = [
  { emoji: '😴', title: 'Sleep Routines', desc: 'Gentle guidance to build healthy sleep habits for better rest.', bg: 'hsl(168,50%,92%)', border: 'hsl(168,45%,80%)' },
  { emoji: '😤', title: 'Behavioral Regulation', desc: 'Calm strategies for tantrums and big emotions.', bg: 'hsl(12,80%,92%)', border: 'hsl(12,76%,80%)' },
  { emoji: '😰', title: 'Anxiety Management', desc: 'Age-appropriate tools to ease worries and build confidence.', bg: 'hsl(280,65%,93%)', border: 'hsl(280,60%,80%)' },
  { emoji: '🍽️', title: 'Eating Challenges', desc: 'Practical tips to navigate picky eating and mealtime stress.', bg: 'hsl(168,50%,92%)', border: 'hsl(168,45%,80%)' },
  { emoji: '👫', title: 'Social Skills', desc: 'Playful activities to help children connect and communicate.', bg: 'hsl(12,80%,92%)', border: 'hsl(12,76%,80%)' },
  { emoji: '📱', title: 'Screen Time Balance', desc: 'Evidence-based advice for healthy digital boundaries.', bg: 'hsl(280,65%,93%)', border: 'hsl(280,60%,80%)' },
]

export default function Activities() {
  return (
    <section id="activities" className="py-24 px-6 lg:px-10" style={{ background: 'hsl(40,33%,98%)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: 'hsl(12,80%,92%)', color: 'hsl(12,76%,45%)' }}>
            💬 Daily Support
          </div>
          <h2 className="text-4xl lg:text-5xl font-black mb-4 tracking-tight"
            style={{ color: 'hsl(20,14%,15%)' }}>
            Six therapeutic chats for the{' '}
            <span style={{ color: 'hsl(12,76%,61%)' }}>moments that matter</span>
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: 'hsl(20,10%,45%)' }}>
            Real-time AI guidance for the parenting challenges you face every single day.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {chats.map(c => (
            <div
              key={c.title}
              className="group p-6 rounded-2xl border-2 transition-all duration-200 cursor-pointer hover:-translate-y-1 hover:shadow-lg"
              style={{ background: c.bg, borderColor: c.border }}
            >
              <div className="text-4xl mb-4">{c.emoji}</div>
              <h3 className="font-bold text-base mb-2" style={{ color: 'hsl(20,14%,15%)' }}>
                {c.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'hsl(20,10%,45%)' }}>
                {c.desc}
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white/70 transition-opacity opacity-0 group-hover:opacity-100"
                style={{ color: 'hsl(20,14%,25%)' }}>
                Chat now →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
