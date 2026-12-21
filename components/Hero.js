import { profile, nav } from "@/lib/data";

function Letters({ text, start, step = 0.05 }) {
  return text.split("").map((ch, i) => (
    <span
      key={i}
      className="lt"
      style={{ animationDelay: `${(start + step * i).toFixed(2)}s` }}
    >
      {ch}
    </span>
  ));
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <header className="topbar fu">
          <a href="#top" className="brand">
            T/S — Portfolio 2026
          </a>
          <nav className="nav" aria-label="Main">
            {nav.map((item, i) => (
              <a key={item.id} href={`#${item.id}`} className="hl">
                <span>{String(i + 1).padStart(2, "0")}</span> {item.label}
              </a>
            ))}
          </nav>
        </header>

        <h1 className="hp" aria-label={profile.name}>
          <span className="ln" aria-hidden="true">
            <span className="wl">
              <Letters text="Tegar" start={0.1} />
            </span>{" "}
            <span className="wl">
              <Letters text="Putu" start={0.4} />
            </span>
          </span>
          <span className="ln" aria-hidden="true">
            <span className="wl">
              <Letters text="Satria" start={0.65} />
              <span className="lt yellow" style={{ animationDelay: "1s" }}>
                .
              </span>
            </span>
          </span>
        </h1>

        <div className="hero-foot">
          <div className="dl" />
          <div className="hero-row fu">
            <div className="hero-copy">
              <div className="hero-line">
                I build <span className="yellow">{profile.headline}</span>
              </div>
              <p>{profile.summary}</p>
            </div>
            <div className="hero-meta">
              <span className="avail">
                <span className="sq" />
                Available for new opportunities
              </span>
              <span className="loc">{profile.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
