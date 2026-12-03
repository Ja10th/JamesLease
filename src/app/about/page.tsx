import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Mark from "@/components/Mark";
import { ContactBand, TextArrow, CopyEmail } from "@/components/Shell";
import { site } from "@/content/site";
export const metadata: Metadata = { title: "About James" };
export default function Page() {
  return (
    <main id="main">
      <section className="inner-hero section-wrap">
        <span className="section-kicker">
          JAMES OLUWALEYE / INDEPENDENT PRACTICE
        </span>
        <h1>
          A direct relationship.
          <br />
          <em>A considered approach.</em>
        </h1>
        <div className="inner-intro">
          <span>
            COMMERCIAL LEASE ABSTRACTION
            <br />& DOCUMENT ORGANISATION
          </span>
          <p>
            I believe specialist support should be straightforward: clear about
            what it covers, careful with the details and accountable to the
            person commissioning it.
          </p>
        </div>
      </section>
      <section className="about-page section-wrap section-space">
        <div className="about-monogram" aria-hidden="true">
          <span>
            JAMES
            <br />
            OLUWALEYE
          </span>
          <div>
            JO<span>.</span>
          </div>
          <Mark />
          <span>INDEPENDENT BY DESIGN.</span>
        </div>
        <div className="about-biography">
          <span className="section-kicker">THE PERSON BEHIND THE WORK</span>
          <h2>
            James Oluwaleye<span>.</span>
          </h2>
          <p className="bio-lead">{site.bio}</p>
          <p>{site.bioDetail}</p>
          {site.experience && <p>{site.experience}</p>}
          <p>
            I work on a project basis, with the scope and output agreed at the
            start. That can mean a single agreement, a small initial batch, or
            help bringing order to an existing documentation backlog.
          </p>
          <p>
            When you get in touch, you deal directly with me—from the first
            conversation to the final handover.
          </p>
          <div className="bio-contact">
            <span className="eyebrow">GET IN TOUCH DIRECTLY</span>
            <a href={"mailto:" + site.email}>
              {site.email}
              <ArrowUpRight size={17} />
            </a>
            <CopyEmail />
          </div>
        </div>
      </section>
      <section className="independent-note section-wrap">
        <span className="section-kicker">
          A SPECIALIST SERVICE.
          <br />A PERSONAL STANDARD.
        </span>
        <h2>
          Not a platform.
          <br />
          Not an anonymous handover.
          <br />
          <em>Someone accountable for the detail.</em>
        </h2>
      </section>
      <ContactBand />
    </main>
  );
}
