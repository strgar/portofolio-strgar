import { profile, contact } from "@/lib/data";
import { ArrowRight } from "@/components/Icons";

export default function Contact() {
  return (
    <section id="contact" className="contact cr">
      <div className="wrap">
        <div className="label-inline rv">(05) &nbsp;Contact</div>

        <a className="big" href={profile.links.email}>
          <span className="big-text">
            <span className="l1">Let&apos;s work</span>
            <span className="l2">
              together<span className="yellow">.</span>
            </span>
          </span>
          <span className="cc">
            <ArrowRight size={48} width={2} />
          </span>
        </a>

        <div className="contact-row">
          <div className="contact-info">
            <p>{contact.text}</p>
            <div className="contact-detail">
              <a className="hl" href={profile.links.email}>
                {profile.email}
              </a>
              <a className="hl" href={profile.links.phone}>
                {profile.phone}
              </a>
            </div>
          </div>
          <div className="contact-links">
            <a className="bt" href={profile.links.email}>
              Send Email <ArrowRight />
            </a>
            <a className="hl" href={profile.links.github}>
              GitHub
            </a>
            <a className="hl" href={profile.links.linkedin}>
              LinkedIn
            </a>
          </div>
        </div>

        <footer className="foot">
          <span>© 2026 {profile.name}. All rights reserved.</span>
          <span>Build · Learn · Grow</span>
        </footer>
      </div>
    </section>
  );
}
