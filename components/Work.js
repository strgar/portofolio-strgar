import Link from "next/link";
import { projectGroups } from "@/lib/data";
import Thumb from "@/components/Thumb";
import { ArrowUpRight } from "@/components/Icons";

export default function Work() {
  const total = projectGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="work" className="work">
      <div className="wrap">
        <div className="work-head rv">
          <h2 className="display">
            Selected
            <br />
            work
          </h2>
          <div className="label-inline">(02) &nbsp;{total} projects</div>
        </div>

        {projectGroups.map((group) => (
          <div key={group.title} className="pgroup">
            <div className="pg-head rv">
              <h3 className="pg-title">{group.title}</h3>
              <span className="pg-note">{group.note}</span>
            </div>

            <div className="rows">
              {group.items.map((p, i) => {
                const Tag = !p.href ? "div" : p.href.startsWith("/") ? Link : "a";
                return (
                  <Tag key={p.id} href={p.href} className="pr rv">
                    <span className="pn">
                      {String(i + 1).padStart(2, "0")}
                      {p.year && <span className="py"> · {p.year}</span>}
                    </span>
                    <Thumb id={p.id} />
                    <div className="pmain">
                      <div className="pt">{p.name}</div>
                      <div className="pd">{p.desc}</div>
                    </div>
                    <div className="ps">{p.stack.join(" / ")}</div>
                    {p.href ? (
                      <span className="ar">
                        <ArrowUpRight />
                      </span>
                    ) : (
                      <span className="ar ar-off" aria-hidden="true" />
                    )}
                  </Tag>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
