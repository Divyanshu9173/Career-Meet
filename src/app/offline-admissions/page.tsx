import Image from "next/image";
import Link from "next/link";
import { createPageMetadata } from "../seo";
import ContactSection from "../components/contact-section";

export const metadata = createPageMetadata(
  "/offline-admissions",
  "Offline Degree Programs | CareerMeet",
  "Explore offline undergraduate and postgraduate degree programs with personalized admissions guidance from CareerMeet.",
);

type IconName = "campus" | "arrow" | "award" | "people" | "document" | "cap" | "headset" | "target" | "handshake" | "trend";

function Icon({ name }: { name: IconName }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };

  switch (name) {
    case "campus": return <svg {...common}><path d="m3 9 9-5 9 5" /><path d="M5 10h14M6 10v9m4-9v9m4-9v9m4-9v9M4 20h16M2 22h20" /></svg>;
    case "arrow": return <svg {...common}><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
    case "award": return <svg {...common}><circle cx="12" cy="8" r="5.5" /><path d="m8.3 12-1 9 3.7-2.2 3.7 2.2-1-9" /><path d="m10 8 1.3 1.3L14.5 6" /></svg>;
    case "people": return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1H3Zm13-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4.6V20h-3" /></svg>;
    case "document": return <svg {...common}><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7m-7 4h5" /><path d="m3 7-1 1v13h13" /></svg>;
    case "cap": return <svg {...common}><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" /></svg>;
    case "headset": return <svg {...common}><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="12" width="4" height="7" rx="2" /><rect x="17" y="12" width="4" height="7" rx="2" /><path d="M17 20h-4" /></svg>;
    case "target": return <svg {...common}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /><path d="m12 12 7-7m-4 0h4v4" /></svg>;
    case "handshake": return <svg {...common}><path d="m3 12 4-4 4 1 2-1 5 1 3 3-7 7-5-4-3 1-3-4Z" /><path d="m7 8 3-3 4 1 2 2m-8 7 3-3m0 5 3-3m0 5 3-3" /></svg>;
    case "trend": return <svg {...common}><path d="m3 17 6-6 4 3 8-9" /><path d="M15 5h6v6" /><path d="M4 21h16" /></svg>;
  }
}

const servicePoints: { icon: IconName; label: string }[] = [
  { icon: "award", label: "Top Universities\n& Colleges" },
  { icon: "people", label: "Personalized\nCounselling" },
  { icon: "document", label: "Admission\nAssistance" },
  { icon: "cap", label: "Course & College\nSelection" },
  { icon: "headset", label: "End-to-End\nSupport" },
];

const benefits: { icon: IconName; title: string; description: string }[] = [
  { icon: "target", title: "Right College, Right Fit", description: "Find colleges that match your profile and career goals." },
  { icon: "award", title: "Trusted Guidance", description: "Get expert advice at every step of the admission process." },
  { icon: "handshake", title: "Hassle-Free Enrollment", description: "From application to admission, we’ve got you covered." },
  { icon: "trend", title: "Build a Stronger Future", description: "Quality education and better career opportunities." },
];

function CampusArtwork() {
  return (
    <div className="offline-campus-art" aria-hidden="true">
      <div className="offline-campus-sky" />
      <div className="offline-campus-trees"><i /><i /><i /><b /></div>
      <div className="offline-campus-lawn" />
      <div className="offline-campus-building">
        <div className="offline-campus-pediment"><i /></div>
        <div className="offline-campus-roof" />
        <div className="offline-campus-columns"><i /><i /><i /><i /><i /></div>
        <div className="offline-campus-entrance" />
        <div className="offline-campus-steps" />
      </div>
    </div>
  );
}

function ProgramCard({ level }: { level: "ug" | "pg" }) {
  const undergraduate = level === "ug";
  const programs = undergraduate ? ["B.Tech", "BBA", "BCA", "B.Com", "BA", "and more…"] : ["MBA", "MCA", "M.Tech", "M.Com", "MA", "and more…"];

  return (
    <article id={undergraduate ? "undergraduate" : "postgraduate"} className={`offline-program-card ${level}`}>
      <div className="offline-program-copy">
        <span className="offline-program-icon"><Icon name="cap" /></span>
        <h3>{undergraduate ? <>Undergraduate <em>(UG)</em> Admissions</> : <>Postgraduate <em>(PG)</em> Admissions</>}</h3>
        <p>{undergraduate
          ? "Start your career journey with the right undergraduate program from leading universities and colleges."
          : "Advance your expertise with industry-relevant postgraduate degree programs from trusted institutions."}</p>
        <div className="offline-program-tags">{programs.map((program) => <span key={program}>{program}</span>)}</div>
        <a className="button offline-program-button" href="#contact">
          Get Career Guidance for Offline Degree Programs<Icon name="arrow" />
        </a>
      </div>
      <div className="offline-student-art">
        <div className="offline-student-halo" />
        <Image
          src={undergraduate ? "/careermeet-offline-ug.png" : "/careermeet-offline-pg.png"}
          alt={undergraduate ? "Smiling student carrying a laptop and backpack" : "Smiling student holding a purple notebook"}
          fill
          sizes="(max-width: 760px) 46vw, 22vw"
        />
      </div>
    </article>
  );
}

export default function OfflineAdmissionsPage() {
  return (
    <main className="offline-page" id="top">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="CareerMeet home">
            <Image src="/careermeet-logo.svg" alt="CareerMeet — Your Future, Our Guidance" width={212} height={71} priority />
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            <Link href="/">Home</Link>
            <a href="/online-admissions">Online Admissions <span className="nav-chevron" /></a>
            <a className="active" aria-current="page" href="/offline-admissions">Offline Admissions <span className="nav-chevron" /></a>
            <a href="/about">About Us</a>
          </nav>
        </div>
      </header>

      <section className="offline-hero" aria-labelledby="offline-title">
        <div className="offline-hero-copy">
          <span className="offline-kicker"><Icon name="campus" />Offline Degree Admissions</span>
          <h1 id="offline-title">Offline <em>Admissions</em></h1>
          <p>Get admission to top universities and colleges across India with expert guidance, personalized support, and a seamless admission process for your dream program.</p>
          <div className="offline-hero-actions">
            <a className="button button-amber" href="#contact">Get Career Guidance for Offline Degree Programs<Icon name="arrow" /></a>
          </div>
        </div>
        <CampusArtwork />
        <div className="offline-service-row" aria-label="Offline admission support services">
          {servicePoints.map((point) => (
            <div className="offline-service" key={point.label}>
              <Icon name={point.icon} />
              <span>{point.label.split("\n").map((line) => <span key={line}>{line}</span>)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="offline-programs section-shell" aria-label="Offline undergraduate and postgraduate degree programs">
        <ProgramCard level="ug" />
        <ProgramCard level="pg" />
      </section>

      <section className="offline-why section-shell">
        <h2>Why Choose Offline Admissions with <em>CareerMeet?</em></h2>
        <div className="offline-benefits">
          {benefits.map((benefit) => (
            <article className="offline-benefit" key={benefit.title}>
              <span className="offline-benefit-icon"><Icon name={benefit.icon} /></span>
              <div><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <ContactSection mode="offline" />

      <section className="contact-band section-shell">
        <div><span className="section-kicker">Your next step starts here</span><h2>Let’s find the right offline degree program for you.</h2></div>
        <a className="button button-amber" href="#contact">Get Career Guidance for Offline Degree Programs <Icon name="arrow" /></a>
      </section>

      <footer className="site-footer section-shell">
        <Image src="/careermeet-logo.svg" alt="CareerMeet" width={170} height={57} />
        <p>Your Future, Our Guidance</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
