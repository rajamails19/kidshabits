import { Mic, Volume2 } from 'lucide-react'

const suggestions = [
  'Why won\'t my toddler sleep?',
  'How to handle tantrums?',
  'Signs of language delay?',
  'Best activities for 2-year-olds?',
]

export default function VoiceAssistant() {
  return (
    <section className="py-24 px-6 lg:px-10 overflow-hidden" style={{ background: 'hsl(40,33%,98%)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual */}
          <div className="flex items-center justify-center order-2 lg:order-1">
            <div className="relative">
              {/* Pulse rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full opacity-20 animate-ping"
                  style={{ background: 'hsl(168,45%,45%)', animationDuration: '2s' }} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full opacity-25"
                  style={{ background: 'hsl(168,50%,92%)' }} />
              </div>
              {/* Center mic button */}
              <div className="relative w-32 h-32 rounded-full flex items-center justify-center shadow-2xl"
                style={{ background: 'linear-gradient(135deg, hsl(168,45%,45%), hsl(168,45%,55%))' }}>
                <Mic size={48} color="white" />
              </div>

              {/* Floating suggestion pills */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-lg px-5 py-3 text-sm font-semibold whitespace-nowrap"
                style={{ color: 'hsl(20,14%,15%)' }}>
                💬 "Why won't my toddler sleep?"
              </div>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-lg px-5 py-3 text-sm font-semibold whitespace-nowrap flex items-center gap-2"
                style={{ color: 'hsl(168,45%,35%)' }}>
                <Volume2 size={14} />
                AI is responding...
              </div>
            </div>
          </div>

          {/* Right — copy */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-5"
              style={{ background: 'hsl(168,50%,92%)', color: 'hsl(168,45%,35%)' }}>
              🎙️ Voice AI
            </div>
            <h2 className="text-4xl lg:text-5xl font-black mb-5 tracking-tight leading-tight"
              style={{ color: 'hsl(20,14%,15%)' }}>
              Ask Kudos —{' '}
              <span style={{ color: 'hsl(168,45%,45%)' }}>your always-on</span>{' '}
              parenting voice assistant
            </h2>
            <p className="text-lg mb-8" style={{ color: 'hsl(20,10%,45%)' }}>
              Just ask. Kudos gives you instant, expert-backed answers to your parenting questions — day or night, no appointment needed.
            </p>

            {/* Sample questions */}
            <div className="flex flex-wrap gap-2 mb-8">
              {suggestions.map(s => (
                <div key={s} className="px-4 py-2 rounded-full text-sm font-semibold border-2 cursor-pointer transition-colors hover:border-[hsl(168,45%,45%)]"
                  style={{ borderColor: 'hsl(168,50%,85%)', color: 'hsl(20,14%,25%)', background: 'hsl(168,50%,96%)' }}>
                  {s}
                </div>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white transition-all hover:-translate-y-0.5"
              style={{ background: 'hsl(168,45%,45%)', boxShadow: '0 4px 20px rgba(60,160,130,0.35)' }}
            >
              <Mic size={16} />
              Try Ask Kudos Free
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
