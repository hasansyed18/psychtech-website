import { Link } from "react-router";
import { PageShell } from "../components/layout/PageShell";
import { BrandMark } from "../components/common/BrandMark";
import { COMMUNITY_URL } from "../content/site";

const PAGES = {
  events: {
    badge: "Events · Coming soon",
    title: "The stage is set,",
    accent: "the lights are warming up.",
    intro: "Somewhere, a projector refuses to connect and a volunteer is hunting for an extension box. Good things take a little chaos.",
    verse: ["Wait a little, curious one,", "the best nights are not yet begun."],
  },
  projects: {
    badge: "Projects · Coming soon",
    title: "Still compiling",
    accent: "something brilliant.",
    intro: "Our builders are busy fixing one last bug. It has been the last bug for quite a while now.",
    verse: ["Line by line and late at night,", "we're teaching stubborn code to behave right."],
  },
  team: {
    badge: "Team · Coming soon",
    title: "The faces behind",
    accent: "the magic.",
    intro: "We asked everyone for a good photo. We are still receiving blurry selfies and one picture of a cat.",
    verse: ["Heroes rarely pose on time,", "give us a moment, they're worth the climb."],
  },
};

export default function ComingSoon({ page }: { page: keyof typeof PAGES }) {
  const { badge, title, accent, intro, verse } = PAGES[page];

  return (
    <PageShell badge={badge} title={title} accent={accent} intro={intro}>
      <div className="soon-emblem" aria-hidden="true">
        <span />
        <span />
        <BrandMark />
      </div>
      <p className="soon-verse">
        {verse[0]}
        <br />
        {verse[1]}
      </p>
      <div className="page-actions">
        <a className="btn btn-solid" href={COMMUNITY_URL} target="_blank" rel="noreferrer">
          Hear it first: Join us
        </a>
        <Link className="btn btn-outline" to="/">
          Back to Home
        </Link>
      </div>
    </PageShell>
  );
}
