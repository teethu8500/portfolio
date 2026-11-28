import { work, skills, certs } from "./data";

export function WorkCards({ headingLevel: Heading = "h4" }) {
  return (
    <div className="work-grid">
      {work.map(([title, desc], i) => (
        <article className="work" key={title}>
          <span className="num">{String(i + 1).padStart(2, "0")}</span>
          <Heading>{title}</Heading>
          <p>{desc}</p>
        </article>
      ))}
    </div>
  );
}

export function SkillCards({ headingLevel: Heading = "h3" }) {
  return (
    <div className="skills-grid">
      {skills.map(([title, items], i) => (
        <article className="glass panel" key={title}>
          <span className="num">{String(i + 1).padStart(2, "0")}</span>
          <Heading>{title}</Heading>
          <div className="chips">
            {items.map((item) => <span className="chip" key={item}>{item}</span>)}
          </div>
        </article>
      ))}
    </div>
  );
}

export function CertificationCards({ headingLevel: Heading = "h3" }) {
  return (
    <div className="credential-grid">
      {certs.map(([title, desc]) => (
        <article className="glass panel" key={title}>
          <span className="tag">CERTIFICATION</span>
          <Heading>{title}</Heading>
          <p>{desc}</p>
        </article>
      ))}
    </div>
  );
}
