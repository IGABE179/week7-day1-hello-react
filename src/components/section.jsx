// A reusable section wrapper: the title is a prop, the content comes from children
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mt-10">
      <h2 className="mb-4 text-xl font-semibold text-slate-900">{title}</h2>
      {children}
    </section>
  )
}