import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, caseStudyNote, workProjects, profile } from "@/lib/data";
import { ArrowRight } from "@/components/Icons";

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

function find(slug) {
  const study = caseStudies[slug];
  const project = workProjects.find((p) => p.id === slug);
  return study && project ? { study, project } : null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = find(slug);
  if (!found) return {};
  return {
    title: `${found.project.name} — Case Study | ${profile.name}`,
    description: found.study.tagline,
  };
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const found = find(slug);
  if (!found) notFound();
  const { study, project } = found;

  const ids = workProjects.map((p) => p.id);
  const next = workProjects[(ids.indexOf(slug) + 1) % ids.length];

  return (
    <main className="cs">
      <header className="cs-hero">
        <div className="wrap">
          <nav className="cs-top" aria-label="Case study">
            <Link href="/#work" className="hl">
              ← Back to work
            </Link>
            <span>
              Work project · {project.year}
            </span>
          </nav>
          <h1 className="cs-title">
            {project.name}
            <span className="yellow">.</span>
          </h1>
          <p className="cs-tagline">{study.tagline}</p>
        </div>
      </header>

      <div className="wrap cs-body">
        <dl className="cs-meta">
          <div>
            <dt>Role</dt>
            <dd>{study.role}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{project.stack.join(" / ")}</dd>
          </div>
        </dl>

        <section className="cs-sec">
          <h2 className="cs-h">
            <span>01</span> The problem
          </h2>
          <p className="cs-p">{study.problem}</p>
        </section>

        <section className="cs-sec">
          <h2 className="cs-h">
            <span>02</span> The solution
          </h2>
          <p className="cs-p">{study.solution}</p>
        </section>

        <section className="cs-sec">
          <h2 className="cs-h">
            <span>03</span> How it works
          </h2>
          <ol className="flow">
            {study.flow.map((step, i) => (
              <li key={step.title} className="flow-step">
                <span className="flow-n">{i + 1}</span>
                <div>
                  <div className="flow-t">{step.title}</div>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="cs-sec">
          <h2 className="cs-h">
            <span>04</span> Key decisions
          </h2>
          <ul className="cs-dec">
            {study.decisions.map((d) => (
              <li key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="cs-sec">
          <h2 className="cs-h">
            <span>05</span> Outcome
          </h2>
          <ul className="cs-out">
            {study.outcome.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>

        <p className="cs-note">{caseStudyNote}</p>

        <Link href={`/work/${next.id}`} className="cs-next">
          <span>
            <small>Next project</small>
            {next.name}
          </span>
          <ArrowRight size={32} width={2} />
        </Link>
      </div>
    </main>
  );
}
