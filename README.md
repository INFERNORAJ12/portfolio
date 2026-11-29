# Rohith Raj (ロヒス・ラジ) — Personal Portfolio

**Live Site:** [https://rohithraj.site](https://rohithraj.site)

A bilingual (**English / 日本語**) software engineering portfolio built with **React** and **Vite**, showcasing full-stack web applications, AI/LLM systems, embedded computer vision, and Linux open-source utilities[cite: 1, 2, 3, 4, 5].

---

## Features

- **Bilingual Toggle (`EN / 日本語`):** Instant language switching tailored for both global and Japanese tech recruiters[cite: 2, 3, 4, 5].
- **Interactive Project Filtering:** Filter engineering builds across `All`, `AI & Full-Stack`, `Linux & Systems`, and `IoT & Vision`[cite: 1, 3, 5].
- **Terminal Profile Card:** JSON-style developer overview highlighting credentials, past CTO leadership, and JLPT N4 certification[cite: 1, 2, 4].
- **Career, Academics & Awards Timeline:** Covers experience as C.T.O at NextUniTech Pvt. Ltd., freelance full-stack engineering, B.C.A. education, and recognition as ARAMBH Season I Winner & T-Hub Incubation Finalist[cite: 1, 2, 4, 5].
- **Static-Friendly Contact Form:** One-click email copy (`infernoraj12@gmail.com`) and message submission compatible with GitHub Pages.

---

## Tech Stack

- **Frontend:** React, JavaScript (ES6+), CSS3 (Custom Properties & Grid), Lucide React
- **Build & Tooling:** Vite, ESLint
- **Deployment & Hosting:** GitHub Pages (`gh-pages`) with custom domain (`rohithraj.site`)

---

## Project Structure

```text
portfolio/
├── public/
│   └── CNAME                  # Custom domain configuration (rohithraj.site)
├── src/
│   ├── data/
│   │   └── portfolioData.js   # Bilingual (EN / JP) resume, projects & skills data
│   ├── App.jsx                # Main application components & layout
│   ├── index.css              # Dark-mode developer theme & responsive styles
│   └── main.jsx               # React DOM entry point
├── index.html                 # Root HTML with Google Fonts (Inter, JetBrains Mono, Noto Sans JP)
├── package.json               # Project dependencies & deploy scripts
└── vite.config.js             # Vite build configuration
