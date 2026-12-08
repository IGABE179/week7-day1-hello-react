# Hello React · Developer Profile

Week 7 · Day 1 classwork (SheCanCode): a static developer profile page rebuilt with React 19, Vite and Tailwind CSS v4.

## Components (`src/components`)

- `Navbar` · name and section links
- `ProfileHeader` · initials avatar, name, role, city and bio
- `Section` · a reusable wrapper (title prop + children)
- `SkillList` · skills rendered with `.map()`
- `ProjectCard` · one project with its tech list and GitHub link
- `Footer` · name and GitHub link

All content lives in `src/data/profile.js` and reaches the components through props.

## Run it

```bash
npm install
npm run dev
npm run build
npm run preview
```