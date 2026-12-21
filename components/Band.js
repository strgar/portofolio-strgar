import { Fragment } from "react";
import { band } from "@/lib/data";

export default function Band() {
  return (
    <section className="band" aria-label="Focus areas">
      <div className="wrap">
        {band.map((item, i) => (
          <Fragment key={item}>
            <span>{item}</span>
            {i < band.length - 1 && <span className="yellow">/</span>}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
