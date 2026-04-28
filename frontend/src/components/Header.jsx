import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/images/logo.png'
import api from '../lib/axios'

/* ── Custom SVG Icons ── */
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
)
const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
)
const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
)
const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
  </svg>
)
const CloseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)


const Header = () => {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [categories, setCategories] = useState([])
  const [cartCount, setCartCount] = useState(0)
  const [user, setUser] = useState(null)

  const updateAuth = () => {
    const userData = localStorage.getItem('user')
    setUser(userData ? JSON.parse(userData) : null)
  }

  const handleLogout = async () => {
    try {
      if (user) {
        await api.post('/auth/logout', { id: user.id })
      }
    } catch (err) {
      console.error("Logout error", err)
    } finally {
      localStorage.removeItem('user')
      localStorage.removeItem('token')
      localStorage.removeItem('cart') // Clear cart on logout
      updateAuth()
      window.dispatchEvent(new Event('authChange'))
      window.dispatchEvent(new Event('cartUpdated')) // Reset cart count
      navigate('/')
    }
  }

  useEffect(() => {
    updateAuth()
    window.addEventListener('authChange', updateAuth)
    return () => window.removeEventListener('authChange', updateAuth)
  }, [])

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const count = cart.reduce((acc, item) => acc + (item.quantity || 1), 0)
    setCartCount(count)
  }

  useEffect(() => {
    updateCartCount()
    window.addEventListener('cartUpdated', updateCartCount)
    return () => window.removeEventListener('cartUpdated', updateCartCount)
  }, [])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get('/products/categories')
        if (response.data.success) {
          setCategories(response.data.data)
        }
      } catch (error) {
        console.error("Failed to fetch categories: ", error)
      }
    }
    fetchCategories()
  }, [])

  // Reusable Tailwind class strings
  const navLinkClasses = "relative text-[#ccc] hover:text-[#111] no-underline text-[14px] font-medium whitespace-nowrap py-2 px-4 -mx-4 rounded-full overflow-hidden transition-colors duration-300 ease-in-out z-10 before:content-[''] before:absolute before:bottom-0 before:inset-x-0 before:h-0 before:bg-white before:transition-[height] before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] before:-z-10 before:rounded-full hover:before:h-full";
  const iconBtnClasses = "bg-transparent border-none cursor-pointer text-[#ccc] hover:text-white flex items-center justify-center p-1 transition-colors duration-200 no-underline";
  const mobileLinkClasses = "block py-[14px] text-[#ccc] hover:text-white no-underline text-base font-medium border-b border-[#2e2e2e] transition-colors duration-200";

  return (
    <>
      {/* ─── Main Header Bar ─── */}
      <header className="bg-[rgb(31,31,31)] border-b border-[#2e2e2e] sticky top-0 z-[100] font-[Inter,system-ui,sans-serif]">
        <div className="max-w-[1280px] mx-auto px-[20px] h-[56px] flex items-center justify-between gap-6">

          {/* ── Hamburger (mobile only) ── */}
          <button
            className={`md:hidden ${iconBtnClasses}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>

          {/* ── Logo ── */}
          <Link to="/" className="shrink-0 leading-none">
            <img src={logo} alt="ONEI" className="h-[36px]" />
          </Link>

          {/* ── Desktop Nav Links (center) ── */}
          <nav className="hidden md:flex flex-1 justify-center gap-[28px]">
            <Link to="/" className={navLinkClasses}>Home</Link>
            {categories.map((category) => (
              <Link key={category} to={`/category/${category.toLowerCase()}`} className={navLinkClasses}>
                {category}
              </Link>
            ))}
          </nav>

          {/* ── Desktop Action Icons ── */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-[#ccc] text-xs font-bold uppercase tracking-tight">Hi, {user.name.split(' ')[0]}</span>
                <button onClick={handleLogout} className="text-[#ccc] hover:text-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                </button>
              </div>
            ) : (
              <Link to="/login" className={iconBtnClasses} aria-label="Account"><UserIcon /></Link>
            )}
            <Link to="/cart" className={iconBtnClasses} aria-label="Cart">
              <CartIcon />
            </Link>
            {user && user.role === 'admin' && (
              <Link to="/admin/dashboard" className="ml-2 px-3 py-1 bg-white text-black text-[11px] font-bold uppercase tracking-tight rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap">
                Dashboard
              </Link>
            )}
          </div>

          {/* ── Mobile Right Icons ── */}
          <div className="flex md:hidden items-center gap-3">
            {user ? (
              <button 
                onClick={handleLogout} 
                className={iconBtnClasses} 
                aria-label="Logout"
                title="Logout"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              </button>
            ) : (
              <Link to="/login" className={iconBtnClasses} aria-label="Account">
                <UserIcon />
              </Link>
            )}
            <Link to="/cart" className={iconBtnClasses} aria-label="Cart">
              <CartIcon />
            </Link>
            {user && user.role === 'admin' && (
              <Link to="/admin/dashboard" className="ml-1 px-2.5 py-1 bg-white text-black text-[10px] font-bold uppercase tracking-tight rounded-full whitespace-nowrap">
                Admin
              </Link>
            )}
          </div>

        </div>
      </header>

      {/* ─── Mobile Drawer Menu ─── */}
      <div 
        className={`fixed top-[56px] left-0 w-full overflow-hidden bg-[rgb(31,31,31)] z-[99] transition-[height] duration-[350ms] ease-in-out font-[Inter,system-ui,sans-serif] ${menuOpen ? 'h-[100vh]' : 'h-0'}`}
      >
        <nav className="pt-2 px-6 pb-6">
          <Link
            to="/"
            className={mobileLinkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              to={`/category/${category.toLowerCase()}`}
              className={mobileLinkClasses}
              onClick={() => setMenuOpen(false)}
            >
              {category}
            </Link>
          ))}

          {/* Account link in mobile drawer */}
          {user && user.role === 'admin' && (
            <Link
              to="/admin/dashboard"
              className={mobileLinkClasses}
              onClick={() => setMenuOpen(false)}
            >
              Dashboard
            </Link>
          )}
          <Link
            to="/account"
            className={mobileLinkClasses}
            onClick={() => setMenuOpen(false)}
          >
            My Account
          </Link>
        </nav>
      </div>
    </>
  )
}

export default Header
