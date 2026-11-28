import { CertificationCards, SkillCards, WorkCards } from "./Cards";

export default function CareerRoadmap() {
  return (
    <div className="roadmap" id="roadmap" role="region" aria-labelledby="roadmap-title">
      <h2 id="roadmap-title">Career roadmap</h2>
      <ol className="roadmap-steps" role="list">
        <li>
          <section id="education" aria-labelledby="education-title">
            <h3 id="education-title">Education</h3>
            <article className="glass panel">
              <div className="job-head">
                <h4>B.Tech · Information Technology</h4>
                <span className="date">2018 — 2022</span>
              </div>
              <p>QIS College of Engineering &amp; Technology, Ongole</p>
            </article>
          </section>
        </li>
        <li>
          <section id="experience" aria-labelledby="experience-title">
            <h3 id="experience-title">Professional experience</h3>
            <article className="glass panel">
              <span className="tag">PRE-JOINING / TRAINING</span>
              <h4>RPA &amp; IT Service Management Intern</h4>
              <p>Foundational Blue Prism and UiPath monitoring, queue tracking, alert handling and simulated ServiceNow incident workflows.</p>
            </article>
            <article className="glass panel internship">
              <div className="job-head">
                <div>
                  <span className="tag">VIRTUSA</span>
                  <h4>RPA Support Engineer</h4>
                  <p>L2/L3 Production Support · Healthcare automation</p>
                </div>
                <span className="date">Jun 2022 — Present</span>
              </div>
              <p>Client project: Cigna Health Care. Supporting 100+ production automations across claims processing, member enrolment and provider data management under HIPAA compliance and SLA governance.</p>
              <WorkCards headingLevel="h5" />
            </article>
          </section>
        </li>
        <li>
          <section id="credentials" aria-labelledby="credentials-title">
            <h3 id="credentials-title">Certifications &amp; recognition</h3>
            <CertificationCards headingLevel="h4" />
            <article className="glass panel recognition">
              <h4>Recognition</h4>
              <p><strong>Shield Award &amp; Certificate of Recognition</strong><br />Honored by Virtusa and Cigna Health Care for operational excellence.</p>
              <p><strong>Consistent Top Performer</strong><br />Recognized for SLA adherence and high-availability support.</p>
              <p><strong>Client Appreciation</strong><br />Recognized for critical incident resolution and reliable communication.</p>
            </article>
          </section>
        </li>
        <li>
          <section id="skills" aria-labelledby="skills-title">
            <h3 id="skills-title">Core expertise</h3>
            <SkillCards headingLevel="h4" />
          </section>
        </li>
      </ol>
    </div>
  );
}
