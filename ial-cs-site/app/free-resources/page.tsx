import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Free Resources' };

const resources = [
  {
    title: 'New Spec Topic Checklist',
    tag: 'PDF', color: 'var(--accent)',
    desc: 'Every unit and topic code from the 2026 IAL CS specification, formatted for printing. Track what you\'ve covered, what needs revision, and what you haven\'t started.',
    href: '/free-resources/topic-checklist',
    audience: 'Students & Teachers',
  },
  {
    title: 'Programming Project Starter Kit',
    tag: 'PDF + .docx', color: 'var(--accent)',
    desc: 'A complete structure guide for the NEA programming project, including example documentation sections, analysis prompts, and a self-assessment checklist against the mark scheme.',
    href: '/free-resources/project-starter-kit',
    audience: 'Students',
  },
  {
    title: 'Algorithm Complexity Cheat Sheet',
    tag: 'PDF', color: 'var(--accent)',
    desc: 'A visual reference for Big-O notation — from O(1) to O(n!). Includes a complexity comparison chart, common algorithm classifications, and worked examples.',
    href: '/free-resources/algorithm-cheat-sheet',
    audience: 'Students',
  },
  {
    title: 'Scheme of Work — Unit 1 Sample (6 weeks)',
    tag: 'PDF + .xlsx', color: '#15803d',
    desc: 'A full 6-week scheme of work for Unit 1, with lesson objectives, resource links, differentiation notes, and formative assessment prompts. Based on the 2026 specification.',
    href: '/free-resources/scheme-of-work-sample',
    audience: 'Teachers',
  },
  {
    title: 'Edexcel IAL vs A-level Spec Comparison',
    tag: 'PDF', color: '#15803d',
    desc: 'A side-by-side table comparing the IAL and domestic A-level Computer Science specifications from Edexcel — useful for teachers transitioning resources or for students comparing qualifications.',
    href: '/free-resources/spec-comparison',
    audience: 'Teachers & Students',
  },
];

export default function FreeResourcesPage() {
  return (
    <div style={{ maxWidth: 900, marginInline: 'auto', padding: '4rem 1.5rem' }}>
      <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)' }}>
        No cost, no catch
      </span>
      <h1 style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>Free Resources</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '56ch', marginBottom: '3.5rem' }}>
        Five downloads to get you started with the new IAL CS spec — available immediately.
        Enter your email to receive them in your inbox, or download directly below.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {resources.map((r, i) => (
          <div key={r.title} style={{
            background: 'var(--white)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '1.75rem',
            display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap',
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: r.color + '22', color: r.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'DM Serif Display', serif", fontSize: '1.1rem',
              flexShrink: 0, marginTop: '0.1rem',
            }}>{i + 1}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1.15rem' }}>{r.title}</h3>
                <span style={{
                  fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.06em',
                  textTransform: 'uppercase', background: r.color + '18', color: r.color,
                  padding: '0.2rem 0.55rem', borderRadius: 4,
                }}>{r.tag}</span>
                <span style={{
                  fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)',
                  background: 'var(--bg-card)', padding: '0.2rem 0.55rem', borderRadius: 4,
                }}>{r.audience}</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem', lineHeight: 1.65 }}>{r.desc}</p>
              <Link href={r.href} style={{
                display: 'inline-block',
                background: r.color, color: 'var(--white)',
                padding: '0.55rem 1.1rem', borderRadius: 5,
                fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none',
              }}>Download Free →</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
