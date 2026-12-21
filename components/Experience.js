import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="wrap exp">
        <div className="label rv">
          (03)
          <br />
          Experience
        </div>
        <div className="exp-list">
          {experience.map((job) => (
            <article key={job.company}>
              <div className="exp-head rv">
                <h3>{job.company}</h3>
                <div className="period">{job.period}</div>
              </div>
              <div className="role rv">{job.role}</div>
              <ul>
                {job.points.map((pt, i) => (
                  <li key={pt} className="rv lw">
                    <span>{String.fromCharCode(65 + i)}</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
