# IAL CS Edexcel — Website

Resources website for Edexcel IAL Computer Science, new 2026 syllabus.  
Built with **Next.js 16 + TypeScript**, ready to deploy on **Vercel** in one click.

---

## Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: CSS custom properties
- **Fonts**: DM Serif Display + DM Sans (Google Fonts)
- **Deployment**: Vercel (zero-config)

---

## Pages

| Route | Description |
|---|---|
| `/` | Landing page |
| `/syllabus` | Full spec unit map |
| `/free-resources` | 5 free downloadable resources |
| `/courses` | Paid student courses |
| `/for-teachers` | Teacher hub (SoW, toolkit, CPD) |
| `/blog` | Articles and exam tips |
| `/about` | About the site |
| `/contact` | Contact form |
| `/privacy-policy` | GDPR privacy policy |
| `/terms` | Terms of use |

---

## Local development

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel — Option A (CLI)

```bash
npm install -g vercel
vercel login
vercel          # follow prompts
vercel --prod   # promote to production
```

## Deploy to Vercel — Option B (GitHub)

1. Push to GitHub
2. Go to vercel.com/new, import the repo
3. Vercel auto-detects Next.js -> Deploy
4. Live in ~60 seconds, SSL included

## Custom domain

Vercel dashboard -> Project -> Domains -> add your domain -> follow DNS instructions.
