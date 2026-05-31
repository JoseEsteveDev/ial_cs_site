import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Blog & Exam Tips' };

const posts = [
  {
    title: 'What\'s actually new in the 2026 IAL CS spec?',
    date: 'May 2026', tag: 'Spec Guide',
    excerpt: 'A plain-English breakdown of every change between the old IAL specification and the new one starting September 2026.',
    href: '#',
  },
  {
    title: 'How to structure your NEA programming project documentation',
    date: 'April 2026', tag: 'NEA Help',
    excerpt: 'The documentation sections that examiners look for, with annotated examples from high-scoring projects.',
    href: '#',
  },
  {
    title: 'Big-O notation: a visual guide for IAL CS students',
    date: 'April 2026', tag: 'Theory',
    excerpt: 'Algorithm complexity explained without the maths degree. Includes a cheat sheet you can download free.',
    href: '#',
  },
  {
    title: 'Building a 6-week scheme of work from the 2026 spec',
    date: 'March 2026', tag: 'For Teachers',
    excerpt: 'How to read the specification, map it to teaching weeks, and differentiate for mixed-ability groups.',
    href: '#',
  },
  {
    title: 'Exam technique for IAL CS Unit 1: what examiners actually want',
    date: 'March 2026', tag: 'Exam Technique',
    excerpt: 'The most common mistakes in Unit 1 papers and how to avoid them — based on mark scheme analysis.',
    href: '#',
  },
];

const tagColors: Record<string, string> = {
  'Spec Guide': 'var(--accent)',
  'NEA Help': '#7c3aed',
  'Theory': '#d97706',
  'For Teachers': '#15803d',
  'Exam Technique': '#dc2626',
};

export default function BlogPage() {
  return (
    <div style={{ maxWidth: 800, marginInline: 'auto', padding: '4rem 1.5rem' }}>
      <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)' }}>
        Articles & Guides
      </span>
      <h1 style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>Blog</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '54ch', marginBottom: '3.5rem' }}>
        Practical guides on the new IAL CS spec — for students revising and teachers preparing. New posts weekly.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {posts.map((post, i) => (
          <article key={post.title} style={{
            padding: '1.75rem 0',
            borderTop: i === 0 ? '1px solid var(--border)' : undefined,
            borderBottom: '1px solid var(--border)',
          }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
              <span style={{
                fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.06em',
                textTransform: 'uppercase',
                background: (tagColors[post.tag] || 'var(--accent)') + '18',
                color: tagColors[post.tag] || 'var(--accent)',
                padding: '0.2rem 0.55rem', borderRadius: 4,
              }}>{post.tag}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{post.date}</span>
            </div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
              <Link href={post.href} style={{ color: 'var(--text)', textDecoration: 'none' }}>
                {post.title}
              </Link>
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.75rem', maxWidth: '60ch' }}>{post.excerpt}</p>
            <Link href={post.href} style={{ fontSize: '0.875rem', fontWeight: 600 }}>Read more →</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
