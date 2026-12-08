// All the page content lives here. Components receive it through props.
export const profile = {
  name: "Olga Igabe",
  role: "Software Engineering Student · Frontend Developer",
  city: "Kigali, Rwanda",
  bio: " I enjoy turning ideas into clean, simple interfaces and I am building my portfolio one project at a time.",
  github: "https://github.com/IGABE179",
  photo: "/images/profile.png",
}

export const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Git & GitHub"]

export const projects = [
  {
    id: "mini-shop",
    title: "Mini Shop with React Query",
    description:
      "A product shop using the DummyJSON API, with caching, a category filter, product details and an add-product form built with TanStack Query.",
    tech: ["React", "TanStack Query", "Vite"],
    link: "https://github.com/IGABE179/mini-shop-react-query",
  },
  {
    id: "week9-shop",
    title: "Three Ways to Browse Products",
    description:
      "The same 194 products shown with numbered pages, a Load more button and infinite scroll, with the page number kept in the URL.",
    tech: ["React", "useInfiniteQuery", "IntersectionObserver"],
    link: "https://github.com/IGABE179/week9-shop-day4",
  },
]
