# Mahesh Vankudothu — Portfolio

A responsive, dark-themed personal portfolio built with React, Vite and Tailwind CSS. The design uses custom CSS for layout, motion and visual styling, with Lucide icons.

## Requirements
- Node.js 18+ (Node.js 20+ recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## Deploy to Vercel
1. Create a new GitHub repository and push this project.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

## Personalize before publishing
- `src/App.jsx`: update project repository links. At present, project cards link to the GitHub profile because individual repository URLs were not provided.
- `src/App.jsx`: update project descriptions, social links and contact details if needed.
- `public/Mahesh-Vankudothu-Resume.pdf`: replace with a newer resume when available.

## Included resume
The PDF supplied for this portfolio is copied into `public/` and is available from the **Download CV** links.
