import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="py-24 px-6 lg:px-10" style={{ background: 'hsl(40,33%,98%)' }}>
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative rounded-3xl overflow-hidden py-16 px-8 lg:px-16"
          style={{ background: 'linear-gradient(135deg, hsl(20,14%,13%) 0%, hsl(20,14%,18%) 100%)' }}>
          {/* Blobs */}
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-20 blur-3xl"
            style={{ background: 'hsl(12,76%,61%)' }} />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-15 blur-3xl"
            style={{ background: 'hsl(168,45%,45%)' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 blur-3xl"
            style={{ background: 'hsl(280,60%,65%)' }} />

          <div className="relative">
            <div className="text-5xl mb-4">🌱</div>
            <h2 className="text-4xl lg:text-5xl font-black mb-4 text-white tracking-tight">
              Shape Your Child's Future
            </h2>
            <p className="text-lg mb-8 max-w-lg mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Join 50,000+ families already giving their children the best possible start in life.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="#"
                className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white text-base transition-all hover:-translate-y-0.5"
                style={{ background: 'hsl(12,76%,61%)', boxShadow: '0 4px 20px rgba(230,100,60,0.45)' }}
              >
                Start Free Today
                <ArrowRight size={16} />
              </a>
              <a
                href="#"
                className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base transition-all hover:-translate-y-0.5"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '2px solid rgba(255,255,255,0.2)' }}
              >
                Talk to an Expert
              </a>
            </div>
            <p className="text-sm mt-5" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Free forever plan · No credit card required
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
