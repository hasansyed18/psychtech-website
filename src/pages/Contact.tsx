import { Link2, Mail, MessageCircle, Users } from "lucide-react";
import { PageShell } from "../components/layout/PageShell";
import { COMMUNITY_URL, CONTACT } from "../content/site";

const CHANNELS = [
  { icon: Mail, title: "Email", text: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Link2, title: "LinkedIn", text: CONTACT.linkedinLabel, href: CONTACT.linkedin },
  { icon: MessageCircle, title: "WhatsApp", text: CONTACT.whatsappLabel, href: CONTACT.whatsapp },
  { icon: Users, title: "WhatsApp Community", text: "Join our expanding network of students", href: COMMUNITY_URL },
];

export default function Contact() {
  return (
    <PageShell
      badge="Contact Us"
      title="Your network. Your community."
      accent="Your vibe."
      intro="Got an idea, an opportunity or a collaboration in mind? Say hello. Let's grow together!"
    >
      <div className="card-grid contact-grid">
        {CHANNELS.map(({ icon: Icon, title, text, href }) => (
          <a
            key={title}
            className="card"
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
          >
            <Icon size={28} />
            <h3>{title}</h3>
            <p>{text}</p>
          </a>
        ))}
      </div>
    </PageShell>
  );
}
