export default function ProjectCard({ title, description, tech, link }) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-slate-600">{description}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {tech.map((item) => (
          <li key={item} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-700">
            {item}
          </li>
        ))}
      </ul>
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="mt-4 text-sm font-semibold text-indigo-600 hover:underline"
      >
        View code on GitHub →
      </a>
    </article>
  )
}