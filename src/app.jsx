import Footer from "./components/footer.jsx"
import Navbar from "./components/navbar.jsx"
import ProfileHeader from "./components/profileHeader.jsx"
import ProjectCard from "./components/projectCard.jsx"
import Section from "./components/section.jsx"
import SkillList from "./components/skillList.jsx"
import { profile, projects, skills } from "./data/profile.js"

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
]

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar name={profile.name} links={navLinks} />

      <main className="mx-auto max-w-3xl px-4 py-10">
        <ProfileHeader name={profile.name} role={profile.role} city={profile.city} bio={profile.bio} photo={profile.photo} />

        <Section id="skills" title="Skills">
          <SkillList skills={skills} />
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                tech={project.tech}
                link={project.link}
              />
            ))}
          </div>
        </Section>
      </main>

      <Footer name={profile.name} github={profile.github} />
    </div>
  )
}