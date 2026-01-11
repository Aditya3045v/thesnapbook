"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // If we are on the home page, we start with "darkNav" (white text for dark hero)
  // Otherwise, we default to standard nav (black text for light pages)
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      <nav
        className={`
            ${styles.nav} 
            ${scrolled ? styles.scrolled : ''} 
            ${isHomePage && !scrolled ? styles.darkNav : ''}
        `}
      >
        <Link href="/" className={styles.logo}>
          <span className={styles.circle}></span>
          TheSnapbook
        </Link>

        <div className={styles.desktopMenu}>
          <div className={styles.links}>
            <Link href="/">Home</Link>
            <Link href="/work">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/label">Label</Link>
          </div>
          <Link href="/contact" className={styles.cta}>
            Get in touch
          </Link>
        </div>

        <button className={styles.menuButton} onClick={toggleMenu}>
          {/* Bars use currentColor so they adapt to white/black automatically */}
          <span className={styles.bar} style={{ transform: menuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none', backgroundColor: menuOpen ? 'black' : 'currentColor' }}></span>
          <span className={styles.bar} style={{ opacity: menuOpen ? 0 : 1 }}></span>
          <span className={styles.bar} style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px, -6px)' : 'none', backgroundColor: menuOpen ? 'black' : 'currentColor' }}></span>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
        <Link href="/" onClick={toggleMenu}>Home</Link>
        <Link href="/work" onClick={toggleMenu}>Work</Link>
        <Link href="/about" onClick={toggleMenu}>About</Link>
        <Link href="/label" onClick={toggleMenu}>Label</Link>
        <Link href="/contact" onClick={toggleMenu}>Get in touch</Link>
      </div>
    </>
  );
}
