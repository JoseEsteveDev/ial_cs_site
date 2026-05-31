import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Terms of Use' };

export default function TermsPage() {
  return (
    <div style={{ maxWidth: 760, marginInline: 'auto', padding: '4rem 1.5rem' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Terms of Use</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '3rem' }}>Last updated: May 2026</p>
      <div style={{ lineHeight: 1.8, fontSize: '0.975rem' }}>
        {[
          ['Use of materials', 'All materials on this site — including free downloads and paid courses — are for personal educational use only. You may not redistribute, resell, or republish any content without written permission.'],
          ['School licences', 'School licences permit use within a single institution for the licence period. Teachers may share materials with their own students. Materials may not be shared between schools.'],
          ['Intellectual property', 'All content is © IAL CS Edexcel. This site is not affiliated with Pearson or Edexcel. IAL and Edexcel are registered trademarks of Pearson Education Ltd.'],
          ['No guarantee of results', 'Our resources are designed to support revision and teaching. We make no guarantee of any specific exam outcome.'],
          ['Refund policy', 'Digital products: we offer refunds within 7 days of purchase if the product has not been downloaded. Contact hello@ialcs.com.'],
          ['Changes to terms', 'We may update these terms at any time. Continued use of the site after changes constitutes acceptance.'],
          ['Contact', 'Questions about these terms: hello@ialcs.com'],
        ].map(([title, body]) => (
          <div key={title as string} style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>{title}</h3>
            <p style={{ color: 'var(--text-muted)' }}>{body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
