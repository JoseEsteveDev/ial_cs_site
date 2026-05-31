import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'For Teachers' };

const products = [
  {
    id: 'sow',
    title: 'Full Scheme of Work Bundle',
    price: '£79 teacher licence',
    desc: 'A complete, editable scheme of work for all IAL CS units — 2026 specification. Each week includes lesson objectives, suggested activities, differentiation notes, homework tasks, and formative assessment prompts.',
    includes: ['All 4 units fully mapped', 'Editable .docx and .xlsx formats', 'Differentiation for mixed-ability groups', 'Homework and starter task suggestions', 'Linked to spec point codes'],
  },
  {
    id: 'toolkit',
    title: 'Marking & Moderation Toolkit',
    price: '£99 school licence',
    desc: 'Everything you need for internal standardisation of the NEA programming project. Includes annotated exemplars at all grade bands, a moderation recording form, and CPD slides for briefing other staff.',
    includes: ['Grade A, B, C, D annotated exemplars', 'Internal standardisation recording forms', 'CPD presentation slides (editable)', 'Examiner guidance interpretation notes', 'Parent/student FAQ template'],
  },
  {
    id: 'cpd',
    title: 'CPD Resource Pack',
    price: '£49 school licence',
    desc: 'A self-contained CPD package for CS teachers new to IAL or the 2026 specification. Includes a recorded overview session, spec walkthrough, and department planning tools.',
    includes: ['2-hour recorded CPD session', 'Spec walkthrough with commentary', 'Department action plan template', 'New spec FAQ document', 'Email support for 30 days'],
  },
];

export default function ForTeachersPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ padding: '5rem 1.5rem 4rem', borderBottom: '1px solid var(--border)', background: 'var(--bg-dark)', color: 'var(--white)' }}>
        <div style={{ maxWidth: 960, marginInline: 'auto' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#93c5fd' }}>
            Teacher Hub
          </span>
          <h1 style={{ color: 'var(--white)', marginTop: '0.5rem', marginBottom: '1rem' }}>
            Reclaim your evenings.
          </h1>
          <p style={{ color: '#9ca3af', fontSize: '1.1rem', maxWidth: '52ch', marginBottom: '2rem', lineHeight: 1.65 }}>
            Ready-to-use materials for IAL Computer Science teachers — schemes of work, lesson plans, moderation tools, and CPD resources. Built for the 2026 specification.
          </p>
          <Link href="/free-resources/scheme-of-work-sample" style={{
            display: 'inline-block',
            background: 'var(--accent)', color: 'var(--white)',
            padding: '0.85rem 1.75rem', borderRadius: 6,
            fontWeight: 600, textDecoration: 'none',
          }}>Download Free Unit 1 SoW Sample →</Link>
        </div>
      </section>

      {/* Products */}
      <section style={{ padding: '5rem 1.5rem', maxWidth: 960, marginInline: 'auto' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)' }}>
          Teacher Materials
        </span>
        <h2 style={{ marginTop: '0.5rem', marginBottom: '3rem' }}>What&apos;s available</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {products.map(p => (
            <div key={p.id} id={p.id} style={{
              background: 'var(--white)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '2rem',
            }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{p.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '60ch', marginBottom: '1.25rem', lineHeight: 1.65 }}>{p.desc}</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.75rem' }}>
                {p.includes.map(item => (
                  <li key={item} style={{ fontSize: '0.875rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ color: '#15803d', fontWeight: 700 }}>✓</span> {item}
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.4rem', color: 'var(--accent)' }}>{p.price}</span>
                <Link href={`#${p.id}`} style={{
                  marginLeft: 'auto',
                  background: '#15803d', color: 'var(--white)',
                  padding: '0.65rem 1.3rem', borderRadius: 6,
                  fontWeight: 600, textDecoration: 'none', fontSize: '0.875rem',
                }}>Purchase →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pain point callout */}
      <section style={{ padding: '4rem 1.5rem', background: 'var(--bg-card)' }}>
        <div style={{ maxWidth: 700, marginInline: 'auto', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem' }}>Not sure where to start?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Download the free Unit 1 Scheme of Work sample and see if it fits your school&apos;s approach before committing to the full bundle.
          </p>
          <Link href="/free-resources/scheme-of-work-sample" style={{
            display: 'inline-block',
            background: 'var(--accent)', color: 'var(--white)',
            padding: '0.8rem 1.6rem', borderRadius: 6,
            fontWeight: 600, textDecoration: 'none',
          }}>Get the Free Sample</Link>
        </div>
      </section>
    </>
  );
}
