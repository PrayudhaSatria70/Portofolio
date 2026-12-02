# M.S. Satria Prayudha — Cybersecurity Portfolio

Personal portfolio website for **Muhamad Sandhy Satria Prayudha**, an Information Systems student at Cakrawala University focused on **fullstack web development** and **cybersecurity analysis (L1)**.

The site uses a modern cybersecurity / attack-mapping visual language: dark tactical UI, animated route paths, terminal-style labels, and multilingual content.

## Features

- Single-page scroll layout with sticky navigation
- Languages: **English**, **Indonesian**, **Japanese**
- Sections: Projects, How I Work, Experience, About Me, Contact Me, CTA, Footer
- Profile photo + CV download in 4 languages (EN / ID / JA / ZH)
- Projects include internship work and public GitHub repositories
- Personality insights (MBTI INFJ-T, OCEAN, RIASEC) in How I Work
- Direct contact actions: Email, LinkedIn, Instagram, GitHub

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- PDFKit (CV generation)

## Getting Started

```bash
npm install
npm run generate:cv
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Useful scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run generate:cv` | Regenerate EN / ID / JA / ZH CV PDFs |

## Site Structure

1. **Hero** — short about, profile photo, CV downloads
2. **Projects** — Cakrawala Festival Web, SYNC Cakrawala, and other GitHub repos
3. **How I Work** — operating loop + personality fit + skills
4. **Experience** — work and leadership timeline
5. **About Me** — bio, education, career direction, values
6. **Contact Me** — email, location, availability
7. **CTA** — collaboration invitation + social buttons
8. **Footer**

## CV Downloads

Generated ATS-style PDFs are stored in:

- `public/cv/Muhamad_Sandhy_Satria_Prayudha_CV_EN.pdf`
- `public/cv/Muhamad_Sandhy_Satria_Prayudha_CV_ID.pdf`
- `public/cv/Muhamad_Sandhy_Satria_Prayudha_CV_JA.pdf`

Source content lives in `scripts/cv-data.mjs`. After editing that file, run:

```bash
npm run generate:cv
```

## Contact

- Email: [muhasandy70@gmail.com](mailto:muhasandy70@gmail.com)
- LinkedIn: [linkedin.com/in/prayudhasatria](https://www.linkedin.com/in/prayudhasatria/)
- Instagram: [@prayudhsatoria](https://www.instagram.com/prayudhsatoria)
- GitHub: [github.com/PrayudhaSatria70](https://github.com/PrayudhaSatria70)

## Career Focus

Near-term path combines Software Engineering and Cybersecurity Operations toward SOC Security Analyst L1 and beyond, with continued growth into security engineering, cloud security, and technology leadership.
