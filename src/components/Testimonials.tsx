const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Mom of a 3-year-old',
    avatar: '👩',
    quote: 'KUDOS helped me understand my son\'s speech delay months before his pediatrician even mentioned it. The activities are fun and he doesn\'t even realize he\'s working on skills!',
    stars: 5,
    color: 'hsl(12,80%,92%)',
  },
  {
    name: 'James & Priya K.',
    role: 'Parents of twins, age 4',
    avatar: '👨‍👩‍👧',
    quote: 'Having twins means double the worry. KUDOS gives us personalized plans for each child. The AI assistant at 2am when one won\'t sleep? Life-changing.',
    stars: 5,
    color: 'hsl(168,50%,92%)',
  },
  {
    name: 'Dr. Lisa Chen',
    role: 'Child Psychologist & Parent',
    avatar: '👩‍⚕️',
    quote: 'As a professional, I\'m impressed by the scientific rigor behind the assessments. As a parent, I\'m grateful it exists. Finally an app I can recommend to my patients.',
    stars: 5,
    color: 'hsl(280,65%,93%)',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 px-6 lg:px-10" style={{ background: 'hsl(40,33%,98%)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: 'hsl(280,65%,93%)', color: 'hsl(280,60%,45%)' }}>
            ❤️ Real Families
          </div>
          <h2 className="text-4xl lg:text-5xl font-black mb-4 tracking-tight"
            style={{ color: 'hsl(20,14%,15%)' }}>
            Real stories from the{' '}
            <span style={{ color: 'hsl(280,60%,65%)' }}>KUDOS community</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`p-7 rounded-2xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${i === 1 ? 'md:mt-6' : ''}`}
              style={{ background: t.color, borderColor: 'transparent', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} className="text-lg">⭐</span>
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'hsl(20,14%,20%)' }}>
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg shadow-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-sm" style={{ color: 'hsl(20,14%,15%)' }}>{t.name}</p>
                  <p className="text-xs" style={{ color: 'hsl(20,10%,50%)' }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-14 grid grid-cols-3 gap-6 py-10 px-10 rounded-3xl"
          style={{ background: 'linear-gradient(135deg, hsl(12,76%,61%), hsl(12,76%,70%))' }}>
          {[
            { val: '50K+', label: 'Families Supported' },
            { val: '4.9★', label: 'Average Rating' },
            { val: '98%', label: 'Recommend KUDOS' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl lg:text-4xl font-black text-white">{stat.val}</p>
              <p className="text-sm font-semibold text-white/80 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
