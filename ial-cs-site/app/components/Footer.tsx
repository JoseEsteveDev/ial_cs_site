import Link from 'next/link';

const footerLinks = {
  Students: [
    { href: '/syllabus', label: 'Syllabus Guide' },
    { href: '/free-resources', label: 'Free Downloads' },
    { href: '/courses', label: 'Revision Courses' },
    { href: '/blog', label: 'Exam Tips' },
  ],
  Teachers: [
    { href: '/for-teachers', label: 'Teacher Hub' },
    { href: '/for-teachers#sow', label: 'Scheme of Work' },
    { href: '/for-teachers#toolkit', label: 'Marking Toolkit' },
    { href: '/for-teachers#cpd', label: 'CPD Resources' },
  ],
  Site: [
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms' },
  ],
};

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      background: 'var(--bg-card)',
      padding: '4rem 1.5rem 2rem',
      marginTop: '6rem',
    }}>
      <div style={{ maxWidth: 1100, marginInline: 'auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: '1.4rem', marginBottom: '0.75rem',
            }}>
              IAL<span style={{ color: 'var(--accent)' }}>·</span>CS
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Resources for Edexcel IAL Computer Science — new 2026 syllabus.
            </p>
          </div>

          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <div style={{
                fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em',
                textTransform: 'uppercase', color: 'var(--text-muted)',
                marginBottom: '0.75rem',
              }}>{group}</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {items.map(item => (
                  <li key={item.href}>
                    <Link href={item.href} style={{
                      color: 'var(--text-muted)', textDecoration: 'none',
                      fontSize: '0.9rem', transition: 'color 150ms',
                    }}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
        }}>
          <span>© {new Date().getFullYear()} IAL CS Edexcel. Not affiliated with Pearson/Edexcel.</span>
          <span>Built for students and teachers worldwide.</span>
        </div>
      </div>
    </footer>
  );
}
