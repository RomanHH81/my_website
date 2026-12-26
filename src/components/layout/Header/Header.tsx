'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo/Logo';
import { useTheme } from '../ThemeWrapper';
import styles from './Header.module.scss';

const navLinks = [
  { anchor: 'portfolio', label: 'Projekte' },
  { anchor: 'automation', label: 'Abläufe' },
  { anchor: 'services', label: 'Leistungen' },
  { anchor: 'about',    label: 'Über mich' },
  { anchor: 'contact',  label: 'Kontakt' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { appearance, toggleTheme } = useTheme();

  // Open menu: focus its first link, close on Escape and return focus to the button.
  useEffect(() => {
    if (!isOpen) return;
    listRef.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setIsOpen(false);
      burgerRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const handleLinkClick = () => setIsOpen(false);

  const getHref = (anchor: string) =>
    isHome ? `#${anchor}` : `/#${anchor}`;

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Hauptnavigation">
        <Link href="/" className={styles.logoLink} aria-label="Primaflow – zur Startseite" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Logo />
        </Link>

        <div className={styles.navRight}>
          <ul
            ref={listRef}
            className={`${styles.navList} ${isOpen ? styles.open : ''}`}
            id="nav-menu"
            role="list"
          >
            {navLinks.map(({ anchor, label }) => (
              <li key={anchor}>
                <a
                  href={getHref(anchor)}
                  className={styles.navLink}
                  onClick={handleLinkClick}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={toggleTheme}
            className={styles.themeToggle}
            aria-label={appearance === 'dark' ? 'Hellmodus aktivieren' : 'Dunkelmodus aktivieren'}
          >
            {appearance === 'dark' ? 'Hell' : 'Dunkel'}
          </button>

          <a href={getHref('contact')} className={`btn btn--primary ${styles.cta}`}>
            Projekt anfragen
          </a>

          <button
            ref={burgerRef}
            className={styles.hamburger}
            aria-controls="nav-menu"
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Menü schließen' : 'Menü öffnen'}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}
