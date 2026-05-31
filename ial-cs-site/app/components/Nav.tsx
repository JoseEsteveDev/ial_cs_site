'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/syllabus', label: 'Syllabus' },
  { href: '/free-resources', label: 'Free Resources' },
  { href: '/courses', label: 'Courses' },
  { href: '/for-teachers', label: 'For Teachers' },
  { href: '/blog', label: 'Blog' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'var(--white)', borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        maxWidth: 1100, marginInline: 'auto', padding: '0.85rem 1.5rem',
      }}>
        <Link href="/" style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: '1.2rem', fontWeight: 400, color: 'var(--text)',
          textDecoration: 'none', letterSpacing: '-0.01em',
        }}>
          IAL<span style={{ color: 'var(--accent)' }}>·</span>CS
        </Link>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: '1.75rem', listStyle: 'none', alignItems: 'center' }}
          className="nav-desktop">
          {links.map(l => (
            <li key={l.href}>
              <Link href={l.href} style={{
                color: pathname === l.href ? 'var(--accent)' : 'var(--text-muted)',
                textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500,
                transition: 'color 150ms',
              }}>{l.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/free-resources" style={{
              background: 'var(--accent)', color: 'var(--white)',
              padding: '0.5rem 1.1rem', borderRadius: 6,
              fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none',
              transition: 'background 150ms',
            }}>Get Free Resources</Link>
          </li>
        </ul>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} className="nav-toggle" style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: '1.5rem', color: 'var(--text)', display: 'none',
        }} aria-label="Toggle menu">
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          borderTop: '1px solid var(--border)', background: 'var(--white)',
          padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem',
        }} className="nav-mobile">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              color: 'var(--text-muted)', textDecoration: 'none',
              fontSize: '1rem', fontWeight: 500,
            }}>{l.label}</Link>
          ))}
          <Link href="/free-resources" onClick={() => setOpen(false)} style={{
            background: 'var(--accent)', color: 'var(--white)',
            padding: '0.65rem 1.2rem', borderRadius: 6,
            fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none',
            textAlign: 'center', marginTop: '0.5rem',
          }}>Get Free Resources</Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
