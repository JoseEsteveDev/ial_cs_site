import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Courses' };

const courses = [
  {
    title: 'Complete Revision Course',
    studentPrice: '£49', schoolPrice: '£149 school licence',
    badge: 'Most popular',
    desc: 'Full video lesson coverage for all IAL CS units — aligned to the 2026 specification. Includes concise notes and practice questions after each lesson.',
    includes: ['40+ video lessons across all units', 'Downloadable notes for every topic', 'End-of-unit practice questions', 'Spec-alignment labels on every lesson', 'Lifetime access'],
    href: '/courses/revision-course',
  },
  {
    title: 'Programming Project Masterclass',
    studentPrice: '£29', schoolPrice: '£89 school licence',
    badge: 'NEA support',
    desc: 'A step-by-step video guide through the entire NEA programming project, with real annotated exemplars at every grade band and a mark scheme walkthrough.',
    includes: ['Full project walkthrough video series', 'Grade A, B, C exemplar projects', 'Documentation templates', 'Mark scheme annotation session', 'Q&A recording with examiner'],
    href: '/courses/programming-project-masterclass',
  },
  {
    title: 'Practice Paper Pack',
    studentPrice: '£19', schoolPrice: '£59 school licence',
    badge: 'Exam practice',
    desc: '6 original practice papers written in Edexcel style for the 2026 spec, each with a full mark scheme and examiner commentary on common mistakes.',
    includes: ['6 full-length practice papers', 'Mark schemes for all questions', 'Examiner commentary notes', 'Topic-indexed question bank', 'Difficulty-coded questions'],
    href: '/courses/practice-papers',
  },
];

export default function CoursesPage() {
  return (
    <div style={{ maxWidth: 960, marginInline: 'auto', padding: '4rem 1.5rem' }}>
      <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)' }}>
        Student Courses
      </span>
      <h1 style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>Revision Courses</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '56ch', marginBottom: '3.5rem' }}>
        Structured learning for the new IAL CS spec. Built by experienced examiners and teachers.
        School licences cover your whole cohort.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {courses.map(c => (
          <div key={c.title} style={{
            background: 'var(--white)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '2rem', position: 'relative',
          }}>
            {c.badge && (
              <span style={{
                position: 'absolute', top: '1.25rem', right: '1.25rem',
                background: 'var(--accent)', color: 'var(--white)',
                fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.06em',
                textTransform: 'uppercase', padding: '0.25rem 0.65rem', borderRadius: 4,
              }}>{c.badge}</span>
            )}
            <h2 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{c.title}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '60ch', marginBottom: '1.5rem' }}>{c.desc}</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.75rem' }}>
              {c.includes.map(item => (
                <li key={item} style={{ fontSize: '0.9rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700 }}>✓</span> {item}
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div>
                <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.6rem', color: 'var(--accent)' }}>{c.studentPrice}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: '0.5rem' }}>student</span>
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', borderLeft: '1px solid var(--border)', paddingLeft: '1.5rem' }}>
                {c.schoolPrice}
              </div>
              <Link href={c.href} style={{
                marginLeft: 'auto',
                background: 'var(--accent)', color: 'var(--white)',
                padding: '0.7rem 1.4rem', borderRadius: 6,
                fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem',
              }}>Enrol now →</Link>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '3rem', padding: '1.75rem', background: 'var(--bg-card)',
        border: '1px solid var(--border)', borderRadius: 8, textAlign: 'center',
      }}>
        <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
          Are you a teacher looking for classroom materials?
        </p>
        <Link href="/for-teachers" style={{ fontWeight: 600, fontSize: '0.95rem' }}>
          Visit the Teacher Hub →
        </Link>
      </div>
    </div>
  );
}
