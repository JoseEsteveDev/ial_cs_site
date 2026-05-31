import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <div style={{ maxWidth: 760, marginInline: 'auto', padding: '4rem 1.5rem' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Privacy Policy</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '3rem' }}>Last updated: May 2026</p>
      <div style={{ lineHeight: 1.8, fontSize: '0.975rem' }}>
        {[
          ['What we collect', 'We collect your name and email address when you sign up for resources or our newsletter. We collect basic usage analytics (pages visited, time on site) through privacy-respecting analytics that do not use cookies or track you across sites.'],
          ['How we use your data', 'Your email is used solely to send you the resources you requested and, if you opt in, our newsletter. We do not sell, rent, or share your personal data with third parties.'],
          ['Email communications', 'Every email we send includes a one-click unsubscribe link. You can also email hello@ialcs.com at any time to be removed from all lists.'],
          ['Cookies', 'This site uses no tracking cookies. We use a single session cookie for form functionality. It expires when you close your browser.'],
          ['Data storage', 'Your data is stored on EU servers. We use industry-standard encryption in transit and at rest.'],
          ['Your rights (GDPR)', 'If you are in the EEA, you have the right to access, correct, or delete any personal data we hold about you. Email hello@ialcs.com to exercise these rights.'],
          ['Contact', 'Data controller: IAL CS Edexcel. Email: hello@ialcs.com'],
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
