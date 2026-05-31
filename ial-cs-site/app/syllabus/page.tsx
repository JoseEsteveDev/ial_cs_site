import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Syllabus Guide' };

const units = [
  {
    code: 'Unit 1', title: 'Computational Thinking and Problem Solving',
    topics: ['Problem solving and decomposition', 'Algorithms and flowcharts', 'Data types and structures', 'Programming concepts', 'Boolean logic'],
    href: '/syllabus/unit-1',
  },
  {
    code: 'Unit 2', title: 'Computer Systems',
    topics: ['Hardware and software', 'Memory and storage', 'Operating systems', 'Networks and communication', 'Security and ethics'],
    href: '/syllabus/unit-2',
  },
  {
    code: 'Unit 3', title: 'Algorithms, Data Structures and Applications',
    topics: ['Searching and sorting', 'Complexity and Big-O', 'Trees and graphs', 'Databases', 'Functional programming'],
    href: '/syllabus/unit-3',
  },
  {
    code: 'Unit 4', title: 'Programming Project (NEA)',
    topics: ['Project analysis', 'Design documentation', 'Implementation and testing', 'Evaluation', 'Mark scheme breakdown'],
    href: '/syllabus/unit-4',
  },
];

export default function SyllabusPage() {
  return (
    <div style={{ maxWidth: 900, marginInline: 'auto', padding: '4rem 1.5rem' }}>
      <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)' }}>
        2026 Specification
      </span>
      <h1 style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>Syllabus Guide</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '56ch', marginBottom: '3rem' }}>
        Every unit and topic from the new Edexcel IAL Computer Science specification, starting September 2026.
        Use this alongside the free Topic Checklist to track your progress.
      </p>

      <Link href="/free-resources/topic-checklist" style={{
        display: 'inline-block', background: 'var(--accent-light)', color: 'var(--accent)',
        padding: '0.65rem 1.2rem', borderRadius: 6, fontWeight: 600,
        textDecoration: 'none', fontSize: '0.9rem', marginBottom: '3rem',
      }}>↓ Download Printable Topic Checklist (Free)</Link>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {units.map((u, i) => (
          <div key={u.code} style={{
            background: 'var(--white)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '1.75rem',
          }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <span style={{
                background: 'var(--bg-dark)', color: 'var(--white)',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem', padding: '0.3rem 0.65rem',
                borderRadius: 4, flexShrink: 0, marginTop: '0.3rem',
              }}>U{i + 1}</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>{u.title}</h3>
                <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', listStyle: 'none' }}>
                  {u.topics.map(t => (
                    <li key={t} style={{
                      background: 'var(--bg-card)', border: '1px solid var(--border)',
                      borderRadius: 4, padding: '0.3rem 0.75rem', fontSize: '0.85rem',
                    }}>{t}</li>
                  ))}
                </ul>
                <Link href={u.href} style={{ display: 'inline-block', marginTop: '1.25rem', fontSize: '0.9rem', fontWeight: 600 }}>
                  View full unit →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
