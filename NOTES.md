# NOTES: Hello React

Week 7 · Day 1 classwork: rebuild a static developer profile page with React, Vite and Tailwind CSS v4.

## Plan: component tree

```
App
├── Navbar          (props: name, links)
├── ProfileHeader   (props: name, role, city, bio)
├── Section "Skills"    (props: id, title, children)
│   └── SkillList   (props: skills)
├── Section "Projects"
│   └── ProjectCard × 2  (props: title, description, tech, link)
└── Footer          (props: name, github)
```

## Technical requirements checklist

- Functional components and JSX; every component name starts with a capital letter.
- Reusable components are in `src/components/` and imported into `app.jsx`.
- Props are used everywhere: strings (`name`, `role`), arrays (`skills`, `tech`, `links`) and `children` (`Section`).
- `.map()` renders the skills, projects, project tech and nav links, each with a stable key (`skill`, `project.id`, `item`, `link.href`).
- Styled only with Tailwind utility classes; the header stacks on mobile and goes side by side from `sm:`, and the project grid becomes two columns from `sm:`.
- Semantic elements: `nav`, `header`, `main`, `section`, `article`, `footer`. The avatar is decorative, so it has `aria-hidden`.
- External links open in a new tab with `rel="noreferrer"` and point to my real GitHub repositories.
- No direct DOM manipulation, no API, no router, no state.

## Inspect with React DevTools

The Components tab shows the tree above. Selecting `ProjectCard` shows its props, for example `title: "Mini Shop with React Query"` and `tech: ["React", "TanStack Query", "Vite"]`.

## Verify

`npm run build` creates the `dist/` folder with no errors, and `npm run preview` serves it locally.

## Self-check answers

1. **React in one sentence:** a JavaScript library for building user interfaces from reusable components. It is a library, not a framework or a programming language.
2. **Problem with manual DOM updates:** as the app grows, you must find and update every element by hand when data changes, so it is easy to forget one and show inconsistent information.
3. **Imperative vs declarative:** imperative: `title.textContent = "Online"` (telling the browser each step). Declarative: `<p>{isOnline ? "Online" : "Offline"}</p>` (describing the result).
4. **Component:** a function that returns JSX for one part of the UI. Names start with a capital letter so React can tell them apart from HTML tags like `<div>`.
5. **JSX:** looks like HTML inside JavaScript. Differences: `className` instead of `class`, and every tag must be closed (`<img />`).
6. **Props:** read-only inputs passed from a parent to a child. Data flows one way: down from parent to child.
7. **Reconciliation:** React compares the new element tree with the previous one and only changes what is different. A render does not replace every real DOM node.
8. **React vs Vite vs Tailwind:** React is the UI library, Vite is the development server and build tool, Tailwind CSS provides utility classes for styling.
9. **Files:** `main.jsx` mounts the app with `createRoot`. `index.html` contains `<div id="root">`, and `app.jsx` is the main component.
10. **Commands:** `npm run dev` runs the app, `npm run build` creates the production build, `npm run preview` serves the build.
11. **React DevTools:** shows the component tree and each component's props (Components tab) and helps find performance issues (Profiler tab).
12. **No node_modules in Git:** it is huge and can be recreated anytime with `npm install` from `package.json`; `.gitignore` already excludes it.