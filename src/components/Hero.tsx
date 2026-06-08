import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    // Section starts from top:0, goes full viewport height
    // The navbar floats ON TOP of this via fixed positioning
    <section className="relative w-full overflow-hidden" style={{ minHeight: '100vh' }}>

      {/* Full-page two-panel layout — starts at top of page, behind navbar */}
      <div className="w-full flex flex-col lg:flex-row" style={{ minHeight: '100vh' }}>

        {/* ── LEFT PANEL — seamless gradient, no rounded card ── */}
        <div
          className="relative flex-1 flex flex-col px-8 lg:px-14 overflow-hidden"
          style={{
            background: 'linear-gradient(160deg, hsl(270,50%,82%) 0%, hsl(280,42%,86%) 45%, hsl(290,30%,92%) 100%)',
            paddingTop: '100px',   /* space for the floating navbar */
            paddingBottom: '60px',
            minHeight: '100vh',
          }}
        >
          {/* Decorative blobs */}
          <div className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-30 -translate-x-1/3 -translate-y-1/3 pointer-events-none"
            style={{ background: 'hsl(265,55%,70%)' }} />
          <div className="absolute bottom-0 right-0 w-56 h-56 rounded-full opacity-15 translate-x-1/4 translate-y-1/4 pointer-events-none"
            style={{ background: 'hsl(300,45%,75%)' }} />

          {/* Content — vertically centered in the space below navbar */}
          <div className="relative z-10 flex flex-col justify-center flex-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full w-fit mb-8 shadow-sm">
              <div className="w-2 h-2 rounded-full" style={{ background: 'hsl(140,60%,45%)' }} />
              <span className="text-sm font-bold" style={{ color: 'hsl(20,14%,25%)' }}>Inside KUDOS</span>
            </div>

            {/* Main heading — matching kudos.kids size & weight */}
            <h1
              className="font-black leading-[1.04] tracking-tight mb-5"
              style={{
                fontSize: 'clamp(2.8rem, 5vw, 4.5rem)',
                color: 'hsl(20,14%,8%)',
              }}
            >
              Track Your Child's
              <br />Development
              <br />
              <span style={{
                background: 'linear-gradient(120deg, hsl(275,65%,55%) 0%, hsl(340,70%,58%) 55%, hsl(12,76%,61%) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Together
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base lg:text-[1.05rem] leading-relaxed mb-8 max-w-[380px]"
              style={{ color: 'hsl(20,14%,30%)' }}>
              A Kudos Assistant powered platform supporting the development of children aged 0–6, with expert-guided activities and personalized recommendations.
            </p>

            {/* Trust badges row — like kudos.kids bottom row */}
            <div className="flex items-center gap-4 mb-8">
              {[
                { icon: '🛡️', label: 'GDPR & KVKK' },
                { icon: '❤️', label: 'Ages 0–6' },
                { icon: '🌐', label: 'TR · EN' },
              ].map(b => (
                <div key={b.label} className="flex items-center gap-1.5">
                  <span className="text-sm">{b.icon}</span>
                  <span className="text-xs font-semibold" style={{ color: 'hsl(20,14%,35%)' }}>{b.label}</span>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#assessments"
                className="flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white text-sm transition-all hover:-translate-y-0.5"
                style={{
                  background: 'hsl(12,76%,61%)',
                  boxShadow: '0 4px 18px rgba(230,100,60,0.45)',
                }}
              >
                Start Free
                <ArrowRight size={15} />
              </a>
              <a
                href="#how-it-works"
                className="flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm bg-white/60 backdrop-blur-sm border border-white/70 transition-all hover:-translate-y-0.5"
                style={{ color: 'hsl(20,14%,18%)' }}
              >
                How It Works?
              </a>
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL — baby photo fills full right half ── */}
        <div className="relative lg:w-[52%]" style={{ minHeight: '520px' }}>
          <img
            src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1000&q=90&fit=crop&crop=top&auto=format"
            alt="Happy smiling child"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Warm overlay */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom left, rgba(255,230,215,0.2) 0%, transparent 60%)' }} />

          {/* Floating card 1 — animated */}
          <div className="animate-float absolute top-24 left-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl px-5 py-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'hsl(12,80%,92%)' }}>
              <span className="text-base">✨</span>
            </div>
            <div>
              <p className="text-xs font-semibold" style={{ color: 'hsl(20,10%,55%)' }}>Development Activities</p>
              <p className="text-sm font-black" style={{ color: 'hsl(20,14%,15%)' }}>+12 today</p>
            </div>
          </div>

          {/* Floating pill 2 — animated delay */}
          <div className="animate-float-delayed absolute bottom-10 right-8 bg-white/95 backdrop-blur-md rounded-full shadow-xl px-5 py-3 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, hsl(275,65%,55%), hsl(12,76%,61%))' }}>
              <span className="text-xs">🎙️</span>
            </div>
            <span className="text-sm font-bold" style={{ color: 'hsl(20,14%,15%)' }}>Ask Kudos</span>
          </div>
        </div>
      </div>
    </section>
  )
}
