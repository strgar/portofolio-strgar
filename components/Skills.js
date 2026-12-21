import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="wrap skills-wrap">
        <div className="label rv">
          (04)
          <br />
          Skills
        </div>
        <div className="skill-groups">
          {skills.map((g) => (
            <div key={g.group} className="sg rv">
              <h3 className="sg-title">{g.group}</h3>
              <p className="skill-text">
                {g.items.map((s, i) => (
                  <span key={s.name}>
                    <span
                      className={s.accent ? "sk" : "sk wd"}
                      style={s.accent ? { color: "var(--blue)" } : undefined}
                    >
                      {s.name}
                      {i < g.items.length - 1 ? "," : "."}
                    </span>{" "}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
