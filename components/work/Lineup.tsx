import { DeliverLink } from "@/components/chrome/DeliverLink";
import { Section } from "@/components/chrome/Section";
import { home, projects } from "@/lib/site";
import { ProjectPoster } from "./ProjectPoster";

/**
 * Home, after what we take on: a Paper intro (a break between the Ink services and the Ink poster), one
 * full-screen poster (the first build, which shares the hero's settle-up idea), then the other builds as short
 * linked rows on Ink, ending with the way into /work, where all four play in full. Default export, no props.
 */
export default function Lineup() {
  const [featured, ...rest] = projects;
  return (
    <>
      <Section ground="paper" id="work" labelledBy="lineup-title" className="work-intro">
        <div className="grid7 work-intro__grid">
          <h2 id="lineup-title" className="t-statement t-statement--strong work-intro__title">{home.lineupTitle}</h2>
          <p className="t-body work-intro__lead">{home.lineupStatement}</p>
        </div>
      </Section>
      <ProjectPoster project={featured} />
      <Section ground="ink" labelledBy="home-builds-title" className="home-builds">
        <div className="grid7">
          <h3 id="home-builds-title" className="t-label fg-2 home-builds__title">{home.moreBuildsTitle}</h3>
        </div>
        <ul className="home-builds__list">
          {rest.map(p => (
            <li key={p.slug} className="home-builds__item">
              <DeliverLink href={`/work/${p.slug}`} className="grid7 home-builds__row">
                <h4 className="t-statement t-statement--strong home-builds__name"><span className="home-builds__text">{p.name}</span></h4>
                <p className="t-label fg-2 home-builds__platform">{p.platform} · {p.label}{p.inUse ? ` · ${p.inUse}` : null}</p>
                <p className="t-body home-builds__line">{p.oneLine}</p>
              </DeliverLink>
            </li>
          ))}
        </ul>
        <div className="grid7 home-builds__more">
          <DeliverLink href="/work" className="bar-link t-statement t-statement--strong work-poster__more">{home.lineupMore}</DeliverLink>
        </div>
      </Section>
    </>
  );
}
