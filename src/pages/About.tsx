import { Code2, GraduationCap, Handshake, Lightbulb, Megaphone, MessagesSquare, Rocket, Trophy, Users } from "lucide-react";
import { PageShell } from "../components/layout/PageShell";
import { COMMUNITY_URL } from "../content/site";

const PROMISES = [
  { icon: Lightbulb, title: "Got an idea?", text: "Share it. Someone here wants to build it with you." },
  { icon: Users, title: "Need a team?", text: "Find one, or build your own." },
  { icon: Megaphone, title: "Have an opportunity?", text: "Drop it. Looking for one? Find it here." },
  { icon: Handshake, title: "Need support?", text: "We've got you." },
];

const ACTIVITIES = [
  { icon: Trophy, title: "Hackathons & Quizzes", text: "Tech events that push you to think and ship." },
  { icon: GraduationCap, title: "Workshops & Sessions", text: "Skill-up sessions on technology, hands on." },
  { icon: MessagesSquare, title: "Soft Skills", text: "Speak, present and work with people." },
  { icon: Code2, title: "Innovative Projects", text: "We don't stop at ideas. We build them." },
  { icon: Rocket, title: "Networking", text: "Meet curious minds and grow together." },
];

function Cards({ items }: { items: typeof PROMISES }) {
  return (
    <div className="card-grid">
      {items.map(({ icon: Icon, title, text }) => (
        <article key={title} className="card">
          <Icon size={28} />
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <PageShell
      badge="About PsycTech Club"
      title="Not just a club."
      accent="It's our space."
      intro="PsycTech Club is a student-led, student-driven community at Lingaraj Appa Engineering College, Bidar. A place to connect, collaborate, share opportunities, find your people and build cool things together."
    >
      <Cards items={PROMISES} />
      <h2 className="page-subtitle">What we do</h2>
      <Cards items={ACTIVITIES} />
      <a className="btn btn-solid page-cta" href={COMMUNITY_URL} target="_blank" rel="noreferrer">
        Join the Community
      </a>
    </PageShell>
  );
}
