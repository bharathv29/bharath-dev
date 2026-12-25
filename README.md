# Bharath V — Developer Portfolio

A responsive React + TypeScript portfolio with a dark developer aesthetic, neon-green accents, a filterable skills section, and project showcase.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the project folder in VS Code.
3. Open the terminal in the project folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
npm run preview
```

The production build is created in `dist/`.

## Before publishing

- Replace `YOUR_EMAIL@example.com` in `src/App.tsx` with your actual email address.
- Add your resume PDF as `public/Bharath-V-Resume.pdf` and add a download-resume link to the hero if needed.
- Add the correct live and GitHub URLs for Coffee Rating App in `src/data.ts`.
- Review every skill's level in `src/data.ts` so it accurately reflects your current experience.
- The MERN Stack category is placed first and highlighted as your current primary focus.
- App Development and AI / ML categories are included as future growth areas; Flutter, React Native and AI APIs are marked “Exploring”.

## Add a new skill

Edit `src/data.ts` and add an item to the `skills` array:

```ts
{ name: "Flutter", category: "App Development", level: "Learning", mark: "F" }
```

The skill appears automatically in the correct filter category.

## Customize projects

Edit the `projects` array in `src/data.ts`. Keep the `visual` value as `zevro`, `portfolio`, or `coffee`, or add a matching visual style in `src/styles.css`.

## Deploy

You can deploy the `dist/` build to Vercel or Netlify. For Vercel, select the Vite framework preset; build command `npm run build`, output directory `dist`.
