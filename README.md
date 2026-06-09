# Mahima Chouksey — Personal Portfolio

A responsive and interactive **Personal Portfolio Website** showcasing skills, projects, and contact information. Built with modern web technologies and animations for a visually engaging experience.

**Tech stack:** React, Tailwind CSS, Framer Motion, Formspree

---

## Features

- **Modern UI Design** — Clean, responsive interface with Tailwind CSS
- **Smooth Animations** — Framer Motion for dynamic interactions
- **Contact Form** — Formspree integration for direct messages
- **Project Showcase** — Highlights key projects with live links
- **Responsive Design** — Works on desktop, tablet, and mobile

---

## Run Locally

```bash
cd New-Portfolio
npm install
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173)

---

## Customize Content

All personal information lives in a single file:

```
src/data/portfolioData.js
```

Update name, bio, skills, projects, and social links there — components read from this config automatically.

---

## Assets to Replace

Replace these files in `public/assets/` with your own:

- `profile.jpg` — your profile photo
- `resume.pdf` — your resume
- `firstpage.jpg` — hero background (optional)
- Project screenshots for Airbnb Clone, Pig Dice Game, and Portfolio

---

## Contact Form

1. Sign up at [Formspree](https://formspree.io) and create a new form (use `mahimachouksey04@gmail.com`)
2. Copy your form URL (e.g. `https://formspree.io/f/abcdefgh`)
3. Either:
   - Paste it in `src/data/portfolioData.js` → `formspreeEndpoint`, **or**
   - Copy `.env.example` to `.env` and set `REACT_APP_FORMSPREE=your-url`
4. Restart the dev server (`npm run dev`)

---

## Connect

- [LinkedIn](https://www.linkedin.com/in/mahima-chouksey/)
- [GitHub](https://github.com/mahima2359)
- [Email](mailto:mahimachouksey04@gmail.com)
