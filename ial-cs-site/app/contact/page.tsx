'use client';
import { useState } from 'react';
import type { Metadata } from 'next';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div style={{ maxWidth: 640, marginInline: 'auto', padding: '4rem 1.5rem' }}>
      <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)' }}>
        Get in touch
      </span>
      <h1 style={{ marginTop: '0.5rem', marginBottom: '0.75rem' }}>Contact</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
        Questions about resources, school licences, or anything else — we read every message.
      </p>

      {sent ? (
        <div style={{
          background: '#dcfce7', border: '1px solid #86efac',
          borderRadius: 8, padding: '1.75rem', textAlign: 'center',
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>✓</div>
          <h3 style={{ marginBottom: '0.5rem' }}>Message sent</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>We&apos;ll get back to you within 2 working days.</p>
        </div>
      ) : (
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
        >
          {[
            { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
            { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
          ].map(f => (
            <div key={f.id}>
              <label htmlFor={f.id} style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                {f.label}
              </label>
              <input
                id={f.id} type={f.type} placeholder={f.placeholder} required
                style={{
                  width: '100%', padding: '0.75rem 1rem',
                  border: '1px solid var(--border)', borderRadius: 6,
                  fontSize: '0.95rem', fontFamily: "'DM Sans', sans-serif",
                  background: 'var(--white)', color: 'var(--text)',
                }}
              />
            </div>
          ))}
          <div>
            <label htmlFor="role" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              I am a…
            </label>
            <select id="role" style={{
              width: '100%', padding: '0.75rem 1rem',
              border: '1px solid var(--border)', borderRadius: 6,
              fontSize: '0.95rem', fontFamily: "'DM Sans', sans-serif",
              background: 'var(--white)', color: 'var(--text)',
            }}>
              <option>Student</option>
              <option>Teacher</option>
              <option>School administrator</option>
              <option>Parent</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              Message
            </label>
            <textarea
              id="message" rows={5} required
              placeholder="How can we help?"
              style={{
                width: '100%', padding: '0.75rem 1rem',
                border: '1px solid var(--border)', borderRadius: 6,
                fontSize: '0.95rem', fontFamily: "'DM Sans', sans-serif",
                background: 'var(--white)', color: 'var(--text)',
                resize: 'vertical',
              }}
            />
          </div>
          <button type="submit" style={{
            background: 'var(--accent)', color: 'var(--white)',
            padding: '0.85rem 1.75rem', borderRadius: 6,
            border: 'none', cursor: 'pointer',
            fontWeight: 600, fontSize: '0.95rem',
            fontFamily: "'DM Sans', sans-serif",
            alignSelf: 'flex-start',
          }}>Send message</button>
        </form>
      )}
    </div>
  );
}
