import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import logo from '../assets/images/logo.png'

/* ── Custom SVG brand icons (lucide-react v1 removed all brand icons) ── */
const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)
const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)
const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#222" />
  </svg>
)
const ChevronDown = ({ open }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    style={{ transition: 'transform 0.3s', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

/* ── Accordion for mobile ── */
const AccordionSection = ({ title, items }) => {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderBottom: '1px solid #2e2e2e' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'none', border: 'none', color: '#fff', fontWeight: 600, fontSize: 15,
          padding: '18px 20px', cursor: 'pointer', textAlign: 'left',
        }}
      >
        {title}
        <ChevronDown open={open} />
      </button>
      <div style={{
        overflow: 'hidden',
        maxHeight: open ? 400 : 0,
        transition: 'max-height 0.35s ease',
      }}>
        <ul style={{ listStyle: 'none', padding: '0 20px 16px', margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {items.map(([to, label]) => (
            <li key={to}>
              <Link to={to} style={{ color: '#aaa', textDecoration: 'none', fontSize: 14 }}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ── Nav data ── */
const mainMenu = [['/', 'Home'],['/shop','Shop All'],['/about','About'],['/contact','Contact'],['/returns','Return Policy'],['/privacy','Privacy Policy']]
const appleProducts = [['/iphones','iPhones'],['/mac','Mac'],['/ipad','iPad'],['/apple-watch','Apple Watch'],['/airpods','AirPods'],['/apple-accessories','Apple Accessories']]
const topCollection = [['/apple','Apple'],['/android','Android'],['/sounds','Sounds'],['/gaming','Gaming'],['/dyson','Dyson'],['/gadgets','Gadgets']]

const socialIcons = [
  { Icon: FacebookIcon, href: '#' },
  { Icon: XIcon, href: '#' },
  { Icon: InstagramIcon, href: '#' },
  { Icon: YoutubeIcon, href: '#' },
]

/* ════════════════════════════════ FOOTER ════════════════════════════════ */
const Footer = () => {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) {
      return toast.error("Please enter an email");
    }
    
    // Check basic email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return toast.error("Please enter a valid email");
    }

    try {
      setIsLoading(true);
      const backendUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const response = await axios.post(`${backendUrl}/subscribers`, { email });
      
      toast.success("Thanks for subscribing");
      setEmail(""); // clear input
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("An error occurred. Please try again later.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {/* ── Responsive styles injected once ── */}
      <style>{`
        .footer-root { background: rgb(31, 31, 31); color: #aaa; font-family: Inter, system-ui, sans-serif; }
        .footer-desktop { display: none; }
        .footer-mobile  { display: block; }
        @media (min-width: 768px) {
          .footer-desktop { display: grid; }
          .footer-mobile  { display: none; }
        }
      `}</style>

      <footer className="footer-root">

        {/* ══════════ MOBILE LAYOUT ══════════ */}
        <div className="footer-mobile">
          {/* Accordion sections */}
          <div style={{ margin: '0 16px', borderTop: '1px solid #2e2e2e', borderRadius: 10, overflow: 'hidden', marginTop: 20 }}>
            <AccordionSection title="Main Menu"      items={mainMenu} />
            <AccordionSection title="Apple Product"  items={appleProducts} />
            <AccordionSection title="Top Collection" items={topCollection} />
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: '#2e2e2e', margin: '24px 0' }} />

          {/* Logo + email + socials */}
          <div style={{ padding: '0 20px 32px' }}>
            <Link to="/">
              <img src={logo} alt="ONEI" style={{ height: 56, marginBottom: 24 }} />
            </Link>

            {/* Email */}
            <form onSubmit={handleSubscribe} style={{ display: 'flex', background: '#2a2a2a', borderRadius: 10, overflow: 'hidden', border: '1px solid #333', marginBottom: 28 }}>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email"
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#ccc', fontSize: 14, padding: '13px 16px' }}
                disabled={isLoading}
              />
              <button disabled={isLoading} type="submit" style={{ background: '#fff', border: 'none', cursor: isLoading ? 'not-allowed' : 'pointer', width: 40, height: 40, borderRadius: 8, margin: 5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </form>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: 20 }}>
              {socialIcons.map(({ Icon, href }, i) => (
                <a key={i} href={href} style={{ color: '#aaa', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36 }}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div style={{ borderTop: '1px solid #2e2e2e', padding: '16px 20px', fontSize: 13, color: '#555' }}>
            © {new Date().getFullYear()} ONEi. <span style={{ borderBottom: '1px solid #555' }}>All Rights Reserved</span>
          </div>
        </div>

        {/* ══════════ DESKTOP LAYOUT ══════════ */}
        <div
          className="footer-desktop"
          style={{ maxWidth: 1280, margin: '0 auto', padding: '56px 48px 40px', gridTemplateColumns: '280px 1fr 1fr 1fr', gap: 48 }}
        >
          {/* Brand */}
          <div>
            <Link to="/"><img src={logo} alt="ONEI" style={{ height: 60, display: 'block', marginBottom: 24 }} /></Link>
            <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 260, margin: '0 0 24px' }}>
              The next generation of online shopping. Premium products, exceptional service worldwide.
            </p>
            <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
              <form onSubmit={handleSubscribe} style={{ display: 'flex', background: '#2a2a2a', borderRadius: 10, overflow: 'hidden', border: '1px solid #333', width: '100%' }}>
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#ccc', fontSize: 13, padding: '10px 14px' }}
                  disabled={isLoading}
                />
                <button type="submit" disabled={isLoading} style={{ background: '#fff', border: 'none', cursor: isLoading ? 'not-allowed' : 'pointer', width: 36, height: 36, borderRadius: 7, margin: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </form>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {socialIcons.map(({ Icon, href }, i) => (
                <a key={i} href={href}
                  style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid #444', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa', textDecoration: 'none', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#fff'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#444'; e.currentTarget.style.color = '#aaa' }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Main Menu */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 15, margin: '0 0 20px' }}>Main Menu</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {mainMenu.map(([to, label]) => (
                <li key={to}><Link to={to} style={{ color: '#aaa', textDecoration: 'none', fontSize: 14 }}
                  onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#aaa'}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Apple Product */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 15, margin: '0 0 20px' }}>Apple Product</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {appleProducts.map(([to, label]) => (
                <li key={to}><Link to={to} style={{ color: '#aaa', textDecoration: 'none', fontSize: 14 }}
                  onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#aaa'}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Top Collection */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 15, margin: '0 0 20px' }}>Top Collection</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {topCollection.map(([to, label]) => (
                <li key={to}><Link to={to} style={{ color: '#aaa', textDecoration: 'none', fontSize: 14 }}
                  onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#aaa'}>{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Desktop Copyright */}
        <div className="footer-desktop" style={{ maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
          <div style={{ borderTop: '1px solid #2e2e2e', padding: '18px 0', fontSize: 13, color: '#555' }}>
            © {new Date().getFullYear()} ONEI. All Rights Reserved
          </div>
        </div>

      </footer>
    </>
  )
}

export default Footer
