export default function Footer({ name, github }) {
  return (
    <footer className="mt-12 border-t border-slate-200 py-6 text-center text-sm text-slate-500">
      <p>
        {name} ·{" "}
        <a href={github} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
          GitHub
        </a>
      </p>
      <p className="mt-1">Built with React 19, Vite and Tailwind CSS v4</p>
    </footer>
  )
}