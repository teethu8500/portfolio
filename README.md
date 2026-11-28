# Teethu Babu Attuluri — Next.js Portfolio

React 19, Next.js 16 App Router, JavaScript and responsive glassmorphism CSS.

## Local setup
Install Node.js 20.9 or newer (Node 22 LTS recommended). Open a terminal in this folder, where package.json is located.

```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production
```bash
npm run build
npm start
```
Deploy to Vercel by importing the repository and selecting Next.js. No environment variables or API keys are needed.

## Edit content
- app/page.jsx: profile, career, education and contact
- components/data.js: work responsibilities, skills and certifications
- app/globals.css: colors, glass effects and responsive styles
- public/assets/resume.pdf: downloadable resume (contains personal contact details; review before publishing)

The email action opens the visitor's mail client. No backend or contact-form delivery service is included.
