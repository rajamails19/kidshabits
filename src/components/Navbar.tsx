import { useState, useEffect } from 'react'
import { Menu, X, Globe } from 'lucide-react'

const navLinks = [
  { label: 'Development Tests', href: '#assessments' },
  { label: 'Development Activities', href: '#activities' },
  { label: 'How It Works?', href: '#how-it-works' },
  { label: 'Blog', href: '#blog' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-3 px-4 lg:px-8 transition-all duration-300">
      <div
        className="max-w-6xl mx-auto h-14 flex items-center justify-between px-5 lg:px-8 rounded-2xl transition-all duration-300"
        style={scrolled ? {
          background: 'rgba(255,255,255,0.97)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
          border: '1px solid hsl(40,20%,92%)',
        } : {
          background: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
          border: '1px solid rgba(255,255,255,0.8)',
        }}
      >
        {/* Logo */}
        <a href="#" className="flex items-center shrink-0">
          <span className="font-black text-3xl tracking-tight"
            style={{
              background: 'linear-gradient(135deg, hsl(280,60%,58%) 0%, hsl(12,76%,61%) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontFamily: "'Nunito', sans-serif",
              letterSpacing: '-0.5px',
            }}>
            kudos
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-full text-sm font-semibold transition-colors hover:bg-black/5"
              style={{ color: 'hsl(20,10%,35%)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold border border-black/10 hover:border-[hsl(12,76%,61%)] transition-colors bg-white/50"
            style={{ color: 'hsl(20,10%,40%)' }}>
            <Globe size={14} />
            EN
          </button>
          <a
            href="#"
            className="px-5 py-2.5 rounded-full text-sm font-bold text-white transition-all hover:-translate-y-0.5"
            style={{
              background: 'hsl(12,76%,61%)',
              boxShadow: '0 4px 14px rgba(230,100,60,0.35)',
            }}
          >
            Get Started
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mt-2 mx-4 bg-white rounded-2xl shadow-xl border border-[hsl(40,20%,88%)] px-5 py-4 flex flex-col gap-2">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 px-4 rounded-xl font-semibold text-sm hover:bg-[hsl(40,20%,94%)] transition-colors"
              style={{ color: 'hsl(20,14%,15%)' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#"
            className="mt-2 py-3 text-center rounded-full font-bold text-white text-sm"
            style={{ background: 'hsl(12,76%,61%)' }}
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  )
}
