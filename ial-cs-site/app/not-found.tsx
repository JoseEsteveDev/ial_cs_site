import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ maxWidth: 600, marginInline: 'auto', padding: '8rem 1.5rem', textAlign: 'center' }}>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '5rem', fontWeight: 500,
        color: 'var(--border)', marginBottom: '1rem', lineHeight: 1,
      }}>404</div>
      <h1 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>Page not found.</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
        This page doesn&apos;t exist or has moved.
      </p>
      <Link href="/" style={{
        background: 'var(--accent)', color: 'var(--white)',
        padding: '0.8rem 1.6rem', borderRadius: 6,
        fontWeight: 600, textDecoration: 'none',
      }}>Back to home →</Link>
    </div>
  );
}
