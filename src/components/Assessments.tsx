import { ArrowRight } from 'lucide-react'

const assessments = [
  { emoji: '🧠', title: 'General Development', desc: 'Comprehensive milestone screening for overall growth and development.', color: 'hsl(12,80%,92%)', text: 'hsl(12,76%,45%)' },
  { emoji: '👁️', title: 'Sensory & Behavior', desc: 'Identify sensory sensitivities and behavioral patterns early.', color: 'hsl(168,50%,92%)', text: 'hsl(168,45%,35%)' },
  { emoji: '🎒', title: 'School Readiness', desc: 'Evaluate cognitive and social skills for kindergarten preparation.', color: 'hsl(280,65%,93%)', text: 'hsl(280,60%,45%)' },
  { emoji: '🎨', title: 'Drawing Analysis', desc: 'Assess fine motor skills and creativity through drawing tasks.', color: 'hsl(12,80%,92%)', text: 'hsl(12,76%,45%)' },
  { emoji: '💬', title: 'Speech Assessment', desc: 'Screen for speech delays and articulation challenges.', color: 'hsl(168,50%,92%)', text: 'hsl(168,45%,35%)' },
  { emoji: '📖', title: 'Language Development', desc: 'Track vocabulary growth and comprehension milestones.', color: 'hsl(280,65%,93%)', text: 'hsl(280,60%,45%)' },
  { emoji: '⏱️', title: 'Attention & Focus', desc: 'Measure concentration span and task persistence levels.', color: 'hsl(12,80%,92%)', text: 'hsl(12,76%,45%)' },
  { emoji: '🎯', title: 'Impulse Control', desc: 'Evaluate self-regulation and emotional control behaviors.', color: 'hsl(168,50%,92%)', text: 'hsl(168,45%,35%)' },
]

export default function Assessments() {
  return (
    <section id="assessments" className="py-24 px-6 lg:px-10" style={{ background: 'hsl(40,33%,98%)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: 'hsl(168,50%,92%)', color: 'hsl(168,45%,35%)' }}>
            🔬 Expert-Designed
          </div>
          <h2 className="text-4xl lg:text-5xl font-black mb-4 tracking-tight"
            style={{ color: 'hsl(20,14%,15%)' }}>
            8 expert-designed assessments
            <br />
            <span style={{ color: 'hsl(12,76%,61%)' }}>at your fingertips</span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: 'hsl(20,10%,45%)' }}>
            Science-backed evaluations designed by child development specialists to give you clear, actionable insights.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {assessments.map(a => (
            <div
              key={a.title}
              className="group p-6 rounded-2xl bg-white border transition-all duration-200 cursor-pointer hover:-translate-y-1"
              style={{ borderColor: 'hsl(40,20%,88%)', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
                style={{ background: a.color }}>
                {a.emoji}
              </div>
              <h3 className="font-bold text-base mb-2" style={{ color: 'hsl(20,14%,15%)' }}>
                {a.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'hsl(20,10%,50%)' }}>
                {a.desc}
              </p>
              <div className="mt-4 flex items-center gap-1 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: a.text }}>
                Learn more <ArrowRight size={12} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all hover:-translate-y-0.5"
            style={{ background: 'hsl(12,76%,61%)', boxShadow: '0 4px 20px rgba(230,100,60,0.35)' }}
          >
            Take Your First Free Assessment
            <ArrowRight size={16} />
          </a>
          <p className="text-sm mt-3" style={{ color: 'hsl(20,10%,55%)' }}>
            No credit card required · Results in 5 minutes
          </p>
        </div>
      </div>
    </section>
  )
}
