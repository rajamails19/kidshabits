export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="py-16 px-6 lg:px-10 border-t" style={{ background: 'hsl(20,14%,11%)', borderColor: 'hsl(20,14%,18%)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <span className="font-black text-3xl"
                style={{
                  background: 'linear-gradient(135deg, hsl(280,60%,70%) 0%, hsl(12,76%,61%) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                kudos
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Supporting child development from 0 to 6 years with science-backed tools and expert guidance.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">Product</h4>
            <ul className="flex flex-col gap-2.5">
              {['Development Tests', 'Activities', 'AI Assistant', 'Expert Consultations', 'Pricing'].map(l => (
                <li key={l}>
                  <a href="#" className="text-sm transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}>{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">Resources</h4>
            <ul className="flex flex-col gap-2.5">
              {['Blog', 'Development Guides', 'Milestone Charts', 'Research', 'Help Center'].map(l => (
                <li key={l}>
                  <a href="#" className="text-sm transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}>{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {['About Us', 'Our Experts', 'Privacy Policy', 'Terms of Service', 'Contact'].map(l => (
                <li key={l}>
                  <a href="#" className="text-sm transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}>{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'hsl(20,14%,20%)' }}>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            © {year} KUDOS. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['GDPR', 'KVKK', 'SOC2'].map(badge => (
              <span key={badge} className="text-xs px-3 py-1 rounded-full border font-bold"
                style={{ borderColor: 'hsl(20,14%,25%)', color: 'rgba(255,255,255,0.4)' }}>
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
