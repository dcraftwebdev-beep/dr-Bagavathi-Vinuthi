import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import DoctorPortrait from '../DoctorPortrait/DoctorPortrait.jsx'
import { doctor, navLinks } from '../../data/site.js'
import styles from './Navbar.module.css'

// Detail pages start on a white background, every other page starts on a dark hero.
const lightTop = /^\/(services|conditions|articles)\/.+/

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const onLight = lightTop.test(pathname) && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`)

  return (
    <m.header
      className={`${styles.wrap} ${scrolled ? styles.scrolled : ''} ${onLight ? styles.light : ''}`}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className={styles.bar} aria-label="Primary">
        <Link to="/" className={styles.brand} aria-label={`${doctor.short} home`}>
          <span className={styles.avatar}>
            <DoctorPortrait crop />
          </span>
          <span className={styles.name}>{doctor.short}</span>
        </Link>

        <ul className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`${styles.link} ${isActive(link.to) ? styles.active : ''}`}
                aria-current={isActive(link.to) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Link to="/contact" className={styles.cta}>
            <span>Book Appointment</span>
            <span className={styles.ctaIcon} aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </Link>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <m.ul
            id="mobile-menu"
            className={styles.sheet}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={styles.sheetLink} aria-current={isActive(link.to) ? 'page' : undefined}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact" className={`${styles.sheetLink} ${styles.sheetCta}`}>
                Book Appointment
              </Link>
            </li>
          </m.ul>
        ) : null}
      </AnimatePresence>
    </m.header>
  )
}
