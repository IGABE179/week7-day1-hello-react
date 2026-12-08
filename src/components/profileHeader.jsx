export default function ProfileHeader({ name, role, city, bio, photo }) {
  // Used when there is no photo: the first letter of each part of the name
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")

  return (
    <header id="about" className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:text-left">
      {photo ? (
        <img
          src={photo}
          alt={`Portrait of ${name}`}
          className="h-24 w-24 shrink-0 rounded-full object-cover shadow-md ring-4 ring-indigo-100"
        />
      ) : (
        <div
          className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-3xl font-bold text-white"
          aria-hidden="true"
        >
          {initials}
        </div>
      )}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">{name}</h1>
        <p className="text-lg text-indigo-700">{role}</p>
        <p className="text-sm text-slate-500">📍 {city}</p>
        <p className="text-slate-700">{bio}</p>
      </div>
    </header>
  )
}