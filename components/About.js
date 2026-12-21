import { Fragment } from "react";
import { about } from "@/lib/data";
import Words from "@/components/Words";

// "[[kata]]" -> highlight biru dengan garis bawah; sisanya terisi kata demi kata saat scroll.
function Lead({ text }) {
  const parts = text.split(/(\[\[.*?\]\])/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith("[[")) {
      return (
        <span key={i} className="sw">
          {part.slice(2, -2)}
        </span>
      );
    }
    return (
      <Fragment key={i}>
        {part.startsWith(" ") && " "}
        <Words text={part.trim()} />
        {part.endsWith(" ") && " "}
      </Fragment>
    );
  });
}

export default function About() {
  return (
    <section id="about">
      <div className="wrap about">
        <div className="label rv">
          (01)
          <br />
          About
        </div>
        <div className="about-main rv">
          <p className="lead">
            <Lead text={about.lead} />
          </p>
          <p className="body">{about.body}</p>
        </div>
        <dl className="facts">
          {about.facts.map((f) => (
            <div key={f.label} className="fact rv lw">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
