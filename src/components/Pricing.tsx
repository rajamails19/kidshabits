import { Check, ArrowRight } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    desc: 'Perfect for getting started',
    features: [
      '1 free assessment',
      'Basic development report',
      '5 activity suggestions',
      'Email support',
    ],
    cta: 'Start Free',
    ctaStyle: 'border',
    popular: false,
    color: 'white',
  },
  {
    name: 'Family',
    price: '$12',
    period: 'per month',
    desc: 'Everything your family needs',
    features: [
      'All 8 assessments unlimited',
      'Detailed development reports',
      'Unlimited personalized activities',
      'AI voice assistant access',
      'Progress tracking & milestones',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    ctaStyle: 'primary',
    popular: true,
    color: 'hsl(12,76%,61%)',
  },
  {
    name: 'Premium',
    price: '$29',
    period: 'per month',
    desc: 'Expert access included',
    features: [
      'Everything in Family',
      '2 expert video consultations/mo',
      'Specialist report reviews',
      'School readiness certificate',
      'Dedicated support manager',
    ],
    cta: 'Get Premium',
    ctaStyle: 'teal',
    popular: false,
    color: 'hsl(168,45%,45%)',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 lg:px-10" style={{ background: 'hsl(40,20%,94%)' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4"
            style={{ background: 'hsl(12,80%,92%)', color: 'hsl(12,76%,45%)' }}>
            💳 Pricing
          </div>
          <h2 className="text-4xl lg:text-5xl font-black mb-4 tracking-tight"
            style={{ color: 'hsl(20,14%,15%)' }}>
            Start free, grow{' '}
            <span style={{ color: 'hsl(12,76%,61%)' }}>with your needs</span>
          </h2>
          <p className="text-lg" style={{ color: 'hsl(20,10%,45%)' }}>
            No commitments. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map(plan => (
            <div
              key={plan.name}
              className={`relative p-8 rounded-3xl flex flex-col transition-all duration-200 ${plan.popular ? 'scale-105 shadow-2xl' : 'hover:-translate-y-1 hover:shadow-lg'}`}
              style={{
                background: plan.popular ? 'hsl(20,14%,13%)' : 'white',
                boxShadow: plan.popular ? '0 20px 60px rgba(0,0,0,0.2)' : '0 4px 24px rgba(0,0,0,0.07)',
                border: plan.popular ? 'none' : '2px solid hsl(40,20%,88%)',
              }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-black text-white"
                  style={{ background: 'hsl(12,76%,61%)' }}>
                  ✨ Most Popular
                </div>
              )}

              <div>
                <h3 className="font-black text-lg mb-1" style={{ color: plan.popular ? 'white' : 'hsl(20,14%,15%)' }}>
                  {plan.name}
                </h3>
                <p className="text-sm mb-5" style={{ color: plan.popular ? 'rgba(255,255,255,0.6)' : 'hsl(20,10%,50%)' }}>
                  {plan.desc}
                </p>
                <div className="flex items-end gap-1 mb-6">
                  <span className="text-5xl font-black" style={{ color: plan.popular ? 'white' : 'hsl(20,14%,15%)' }}>
                    {plan.price}
                  </span>
                  <span className="text-sm mb-2 font-semibold" style={{ color: plan.popular ? 'rgba(255,255,255,0.6)' : 'hsl(20,10%,50%)' }}>
                    /{plan.period}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map(f => (
                  <div key={f} className="flex items-start gap-3">
                    <Check size={16} style={{ color: plan.popular ? 'hsl(12,76%,61%)' : 'hsl(168,45%,45%)', flexShrink: 0, marginTop: 2 }} />
                    <span className="text-sm font-semibold" style={{ color: plan.popular ? 'rgba(255,255,255,0.85)' : 'hsl(20,14%,25%)' }}>
                      {f}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#"
                className="w-full py-3.5 rounded-full font-bold text-center flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 text-sm"
                style={
                  plan.ctaStyle === 'primary'
                    ? { background: 'hsl(12,76%,61%)', color: 'white', boxShadow: '0 4px 14px rgba(230,100,60,0.4)' }
                    : plan.ctaStyle === 'teal'
                    ? { background: 'hsl(168,45%,45%)', color: 'white', boxShadow: '0 4px 14px rgba(60,160,130,0.35)' }
                    : { background: 'transparent', color: 'hsl(20,14%,15%)', border: '2px solid hsl(40,20%,88%)' }
                }
              >
                {plan.cta}
                <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
