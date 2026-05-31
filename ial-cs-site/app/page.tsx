'use client';
import Link from 'next/link';
import type { Metadata } from 'next';


const S = {
  section: (alt = false): React.CSSProperties => ({
    padding: '5rem 1.5rem',
    background: alt ? 'var(--bg-card)' : 'var(--bg)',
  }),
  container: (): React.CSSProperties => ({
    maxWidth: 1100, marginInline: 'auto',
  }),
  label: (): React.CSSProperties => ({
    display: 'inline-block',
    fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em',
    textTransform: 'uppercase', color: 'var(--accent)',
    marginBottom: '0.75rem',
  }),
  card: (): React.CSSProperties => ({
    background: 'var(--white)', border: '1px solid var(--border)',
    borderRadius: 8, padding: '1.75rem',
    transition: 'box-shadow 180ms',
  }),
};

const problems = {
  students: [
    { icon: '📄', title: 'No past papers for the new spec', stat: 'IAL 2026 has zero legacy past papers to practise on' },
    { icon: '🔍', title: 'Unclear depth per topic', stat: '67% of A-level CS students unsure what depth is required (Ofqual 2023)' },
    { icon: '💻', title: 'Programming project anxiety', stat: 'The NEA is 20% of the final grade with little published guidance' },
    { icon: '📐', title: 'Abstract theory with no context', stat: 'Big-O, Boolean algebra — taught without visual or applied framing' },
    { icon: '🔗', title: 'No centralised revision hub', stat: 'Students lose hours across Reddit, YouTube and unverified PDFs' },
  ],
  teachers: [
    { icon: '📋', title: 'No published scheme of work', stat: 'Teachers spend 6–10 hrs/week on planning from scratch (BCS 2024)' },
    { icon: '🗂️', title: 'Zero legacy resources for 2026', stat: '78% say resource creation is their biggest workload driver (CAS 2024)' },
    { icon: '✏️', title: 'Coursework moderation uncertainty', stat: 'Programming project mark scheme leaves wide interpretation' },
    { icon: '🧩', title: 'Mixed-ability international cohorts', stat: 'Wide variation in prior programming exposure makes differentiation hard' },
    { icon: '🏝️', title: 'Isolated solo departments', stat: 'Many IAL CS teachers are the only CS staff in their school' },
  ],
};

const freeResources = [
  { title: 'New Spec Topic Checklist', desc: 'Every unit and topic code, printable for students and teachers.', tag: 'PDF', href: '/free-resources/topic-checklist' },
  { title: 'Programming Project Starter Kit', desc: 'Structure guide and example documentation for the NEA.', tag: 'PDF + .docx', href: '/free-resources/project-starter-kit' },
  { title: 'Algorithm Complexity Cheat Sheet', desc: 'Visual Big-O reference — from O(1) to O(n!) explained clearly.', tag: 'PDF', href: '/free-resources/algorithm-cheat-sheet' },
];

const products = [
  { title: 'Complete Revision Course', price: '£49 / £149 school', desc: 'Video lessons for all units, aligned to the new 2026 spec.', tag: 'Students + Schools', href: '/courses/revision-course' },
  { title: 'Full Scheme of Work Bundle', price: '£79 teacher licence', desc: 'All units, differentiated lesson plans, starters, plenaries.', tag: 'Teachers', href: '/for-teachers/scheme-of-work-bundle' },
  { title: 'Programming Project Masterclass', price: '£29 / £89 school', desc: 'Video walkthrough and exemplars at every grade band.', tag: 'Students + Schools', href: '/courses/programming-project-masterclass' },
  { title: 'Practice Paper Pack', price: '£19 / £59 school', desc: '6 original papers in Edexcel style, with full mark schemes.', tag: 'Students + Schools', href: '/courses/practice-papers' },
  { title: 'Marking & Moderation Toolkit', price: '£99 school licence', desc: 'Annotated exemplars, standardisation forms and CPD slides.', tag: 'Teachers', href: '/for-teachers/marking-toolkit' },
];

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section style={{ padding: '6rem 1.5rem 5rem', background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1100, marginInline: 'auto' }}>
          <div style={{ ...S.label() }}>Edexcel IAL Computer Science · New 2026 Syllabus</div>
          <h1 style={{ marginBottom: '1.25rem', maxWidth: '18ch' }}>
            Everything You Need.<br />
            <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>From day one.</span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '54ch', marginBottom: '2.5rem', lineHeight: 1.65 }}>
            Clear, spec-aligned resources for IAL CS students and teachers — built around the Edexcel syllabus that starts September 2026.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/free-resources" style={{
              background: 'var(--accent)', color: 'var(--white)',
              padding: '0.85rem 1.8rem', borderRadius: 6,
              fontWeight: 600, textDecoration: 'none', fontSize: '1rem',
              transition: 'background 150ms',
            }}>Get Free Resources →</Link>
            <Link href="/courses" style={{
              background: 'transparent', color: 'var(--accent)',
              border: '2px solid var(--accent)',
              padding: '0.85rem 1.8rem', borderRadius: 6,
              fontWeight: 600, textDecoration: 'none', fontSize: '1rem',
              transition: 'all 150ms',
            }}>Browse Courses</Link>
          </div>

          {/* Stats bar */}
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '2.5rem',
            marginTop: '4rem', paddingTop: '2.5rem',
            borderTop: '1px solid var(--border)',
          }}>
            {[
              { n: '40+', label: 'International schools' },
              { n: '2026', label: 'New syllabus ready' },
              { n: '5', label: 'Free resources' },
              { n: '100%', label: 'Spec-aligned' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '2rem', color: 'var(--accent)' }}>{s.n}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEMS: STUDENTS ── */}
      <section style={S.section(true)}>
        <div style={S.container()}>
          <span style={S.label()}>For Students</span>
          <h2 style={{ marginBottom: '0.5rem' }}>Revising for IAL CS<br />shouldn&apos;t feel like guesswork.</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '52ch' }}>
            The new spec is live but the support infrastructure hasn&apos;t caught up. Here&apos;s what students are dealing with:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxWidth: 720 }}>
            {problems.students.map(p => (
              <div key={p.title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', ...S.card() }}>
                <span style={{ fontSize: '1.4rem', flexShrink: 0, marginTop: '0.15rem' }}>{p.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{p.title}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{p.stat}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEMS: TEACHERS ── */}
      <section style={S.section()}>
        <div style={S.container()}>
          <span style={S.label()}>For Teachers</span>
          <h2 style={{ marginBottom: '0.5rem' }}>You shouldn&apos;t have to build<br />everything from scratch.</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '52ch' }}>
            IAL CS teachers — often working alone — are bearing the full weight of a brand-new spec with no institutional support.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxWidth: 720 }}>
            {problems.teachers.map(p => (
              <div key={p.title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', ...S.card() }}>
                <span style={{ fontSize: '1.4rem', flexShrink: 0, marginTop: '0.15rem' }}>{p.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{p.title}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{p.stat}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FREE RESOURCES ── */}
      <section style={{ ...S.section(true) }}>
        <div style={S.container()}>
          <span style={S.label()}>Free Downloads</span>
          <h2 style={{ marginBottom: '0.5rem' }}>Start here — no cost.</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '52ch' }}>
            Useful on day one. No account needed for most. Enter your email to receive them in your inbox.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {freeResources.map(r => (
              <div key={r.title} style={S.card()}>
                <span style={{
                  display: 'inline-block', fontSize: '0.7rem', fontWeight: 700,
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  background: 'var(--accent-light)', color: 'var(--accent)',
                  padding: '0.25rem 0.6rem', borderRadius: 4, marginBottom: '0.85rem',
                }}>{r.tag}</span>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{r.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>{r.desc}</p>
                <Link href={r.href} style={{
                  display: 'inline-block',
                  background: 'var(--accent)', color: 'var(--white)',
                  padding: '0.55rem 1.1rem', borderRadius: 5,
                  fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none',
                }}>Download Free →</Link>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '1.5rem' }}>
            <Link href="/free-resources" style={{ fontSize: '0.9rem', fontWeight: 500 }}>
              See all 5 free resources →
            </Link>
          </div>
        </div>
      </section>

      {/* ── PAID PRODUCTS ── */}
      <section style={S.section()}>
        <div style={S.container()}>
          <span style={S.label()}>Courses & Materials</span>
          <h2 style={{ marginBottom: '0.5rem' }}>Go deeper.</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '52ch' }}>
            For students who want full coverage, and teachers who want to reclaim their evenings.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {products.map(p => (
              <div key={p.title} style={{ ...S.card(), display: 'flex', flexDirection: 'column' }}>
                <span style={{
                  display: 'inline-block', fontSize: '0.7rem', fontWeight: 700,
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  background: p.tag === 'Teachers' ? 'var(--green-light)' : 'var(--accent-light)',
                  color: p.tag === 'Teachers' ? 'var(--green)' : 'var(--accent)',
                  padding: '0.25rem 0.6rem', borderRadius: 4, marginBottom: '0.85rem',
                  alignSelf: 'flex-start',
                }}>{p.tag}</span>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>{p.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem', flex: 1 }}>{p.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.1rem', color: 'var(--accent)' }}>{p.price}</span>
                  <Link href={p.href} style={{
                    fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none', color: 'var(--accent)',
                  }}>Learn more →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ ...S.section(true) }}>
        <div style={S.container()}>
          <span style={S.label()}>Early Access Feedback</span>
          <h2 style={{ marginBottom: '3rem' }}>What educators are saying.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {[
              { quote: "The scheme of work sample alone saved me an entire weekend of planning. Exactly what we needed for the new spec.", name: "M. Sandoval", role: "CS Teacher", school: "International school, Dubai" },
              { quote: "I finally feel like I know what the exam actually wants from each topic. The checklist is on my wall.", name: "Priya K.", role: "Year 12 student", school: "Kuala Lumpur" },
              { quote: "Being the only CS teacher is isolating. Having ready-made resources makes a real difference to my workload and confidence.", name: "T. Mensah", role: "Head of CS", school: "International school, Accra" },
            ].map(t => (
              <div key={t.name} style={{ ...S.card(), borderLeft: '3px solid var(--accent)' }}>
                <p style={{ fontSize: '0.95rem', fontStyle: 'italic', color: 'var(--text)', marginBottom: '1.25rem', lineHeight: 1.7 }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div style={{ fontSize: '0.875rem' }}>
                  <span style={{ fontWeight: 600 }}>{t.name}</span>
                  <span style={{ color: 'var(--text-muted)' }}> · {t.role}, {t.school}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EMAIL CTA ── */}
      <section style={{ ...S.section(), background: 'var(--bg-dark)', color: 'var(--white)' }}>
        <div style={{ ...S.container(), textAlign: 'center' }}>
          <span style={{ ...S.label(), color: '#93c5fd' }}>Stay Updated</span>
          <h2 style={{ color: 'var(--white)', marginBottom: '0.75rem' }}>New resources before anyone else.</h2>
          <p style={{ color: '#9ca3af', marginBottom: '2.5rem', maxWidth: '44ch', marginInline: 'auto' }}>
            We&apos;re publishing new materials weekly as the September 2026 start date approaches. No spam — unsubscribe anytime.
          </p>
          <form style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', maxWidth: 480, marginInline: 'auto' }}
            onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="your@email.com" required style={{
              flex: 1, minWidth: 220, padding: '0.8rem 1rem',
              borderRadius: 6, border: '1px solid #374151',
              background: '#1f2937', color: 'var(--white)',
              fontSize: '0.95rem', fontFamily: "'DM Sans', sans-serif",
            }} />
            <button type="submit" style={{
              background: 'var(--accent)', color: 'var(--white)',
              padding: '0.8rem 1.5rem', borderRadius: 6,
              border: 'none', cursor: 'pointer',
              fontWeight: 600, fontSize: '0.95rem',
              fontFamily: "'DM Sans', sans-serif",
            }}>Send me updates</button>
          </form>
          <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '1rem' }}>
            GDPR compliant. Unsubscribe at any time.
          </p>
        </div>
      </section>
    </>
  );
}
