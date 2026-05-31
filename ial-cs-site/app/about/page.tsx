import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <div style={{ maxWidth: 760, marginInline: 'auto', padding: '4rem 1.5rem' }}>
      <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)' }}>
        About
      </span>
      <h1 style={{ marginTop: '0.5rem', marginBottom: '2rem' }}>Why this site exists.</h1>

      <div style={{ lineHeight: 1.8, color: 'var(--text)', fontSize: '1.05rem' }}>
        <p style={{ marginBottom: '1.5rem' }}>
          When Edexcel announced the new IAL Computer Science specification starting September 2026,
          there was a clear problem: the infrastructure of resources — past papers, schemes of work,
          revision materials — wouldn&apos;t exist for years. Students and teachers would be starting
          from scratch.
        </p>
        <p style={{ marginBottom: '1.5rem' }}>
          IAL·CS was built to close that gap. Our materials are written by practising IAL CS teachers
          and experienced Edexcel examiners, specifically for the 2026 specification. Every resource
          is mapped to a unit and topic code so you always know exactly where you are in the spec.
        </p>
        <p style={{ marginBottom: '1.5rem' }}>
          We&apos;re particularly focused on the challenges unique to IAL: international cohorts,
          isolated CS departments, and the absence of the large peer community that domestic A-level
          students enjoy.
        </p>
        <p style={{ marginBottom: '3rem' }}>
          This site is not affiliated with Pearson or Edexcel. We&apos;re an independent resource
          publisher. The specification is publicly available from Edexcel — our job is to make it
          clearer, more teachable, and more learnable.
        </p>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Get in touch</h2>
          <p>
            Questions, feedback, or partnership enquiries:{' '}
            <a href="mailto:hello@ialcs.com">hello@ialcs.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
