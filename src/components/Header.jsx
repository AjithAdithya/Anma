import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import '../styles/Header.css'
import { categories } from '../data/products'
import logo from '../assets/logo.png'
import logo2 from '../assets/logo3.png'

const navLinks = [
  { label: 'Home',      href: '#home',      route: '/'          },
  { label: 'Products',  href: '#catalogue', route: '/'          },
  { label: 'Workshop',  href: null,         route: '/workshop'  },
  { label: 'Reviews',   href: '#reviews',   route: '/'          },
  { label: 'About',     href: '#about',     route: '/'          },
  { label: 'Contact',   href: '#contact',   route: '/'          },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled]   = useState(false)
  const navigate  = useNavigate()
  const location  = useLocation()
  const [dropOpen, setDropOpen] = useState(false) // the Products drop-down
  const headerRef = useRef(null)

  // Close the drop-down when clicking elsewhere or pressing Escape
  useEffect(() => {
    if (!dropOpen) return
    const onClick = (e) => { if (!headerRef.current?.contains(e.target)) setDropOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setDropOpen(false) }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [dropOpen])

  const openCategory = (e, cat) => {
    e.preventDefault()
    setDropOpen(false)
    setMenuOpen(false)
    const fromElsewhere = location.pathname !== '/'
    if (fromElsewhere) navigate('/')
    setTimeout(
      () => window.dispatchEvent(new CustomEvent('anma-open-category', { detail: cat })),
      fromElsewhere ? 250 : 0
    )
  }

  const categoryLinks = categories.map((cat) => (
    <a
      key={cat}
      className="header__drop-item"
      href={`/?category=${encodeURIComponent(cat)}`}
      onClick={(e) => openCategory(e, cat)}
    >
      {cat === 'All' ? 'All Products' : cat}
    </a>
  ))

  const productsToggle = (key) => (
    <button
      key={key}
      type="button"
      className="header__nav-link header__drop-toggle"
      aria-expanded={dropOpen}
      onClick={() => setDropOpen((v) => !v)}
    >
      Products <span aria-hidden="true">{dropOpen ? '▴' : '▾'}</span>
    </button>
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, link) => {
    e.preventDefault()
    setDropOpen(false)
    setMenuOpen(false)

    // Workshop — always navigate to its own route
    if (!link.href) {
      navigate(link.route)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    // Hash link — if already on home, just scroll; otherwise go home first then scroll
    if (location.pathname === '/') {
      const target = document.querySelector(link.href)
      if (target) target.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
      setTimeout(() => {
        const target = document.querySelector(link.href)
        if (target) target.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      navigate('/')
    }
  }

  return (
    <header ref={headerRef} className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="header__inner">
        {/* Logo */}
        <a className="header__logo" href="/" onClick={handleLogoClick}>
          <img src={logo2} alt="ANMA Crochet wordmark" className="header__logo-wordmark" />
          <span className="header__tagline">Dream it, We will Crochet it!</span>
        </a>

        {/* Desktop Nav */}
        <nav className="header__nav" aria-label="Main navigation">
          {navLinks.map((link) => link.label === 'Products' ? productsToggle(link.label) : (
            <a
              key={link.label}
              className={`header__nav-link${location.pathname === link.route && link.route === '/workshop' ? ' active' : ''}`}
              href={link.href || link.route}
              onClick={(e) => handleNavClick(e, link)}
            >
              {link.label}
            </a>
          ))}
          <a
            className="header__nav-link header__nav-cta"
            href="#catalogue"
            onClick={(e) => handleNavClick(e, { href: '#catalogue', route: '/' })}
          >
            Shop Now ✨
          </a>
        </nav>

        {/* Hamburger */}
        <button
          className="header__hamburger"
          aria-label="Toggle menu"
          onClick={() => { setDropOpen(false); setMenuOpen((v) => !v) }}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Products drop-down (desktop): categories side by side */}
      {dropOpen && !menuOpen && (
        <div className="header__dropdown">{categoryLinks}</div>
      )}

      {/* Mobile Nav */}
      <nav className={`header__mobile-nav${menuOpen ? ' open' : ''}`} aria-label="Mobile navigation">
        {navLinks.map((link) => link.label === 'Products' ? (
          <React.Fragment key={link.label}>
            {productsToggle('toggle')}
            {dropOpen && <div className="header__drop-mobile">{categoryLinks}</div>}
          </React.Fragment>
        ) : (
          <a
            key={link.label}
            className="header__nav-link"
            href={link.href || link.route}
            onClick={(e) => handleNavClick(e, link)}
          >
            {link.label}
          </a>
        ))}
        <a
          className="header__nav-link header__nav-cta"
          href="#catalogue"
          onClick={(e) => handleNavClick(e, { href: '#catalogue', route: '/' })}
          style={{ textAlign: 'center', marginTop: '0.25rem' }}
        >
          Shop Now ✨
        </a>
      </nav>
    </header>
  )
}
