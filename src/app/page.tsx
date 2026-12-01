import Image from "next/image";
import PartnerCarousel from "./components/partner-carousel";

type IconName =
  | "award"
  | "online"
  | "campus"
  | "cap"
  | "book"
  | "people"
  | "shield"
  | "trend"
  | "arrow";

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const shared = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "award":
      return <svg {...shared}><circle cx="12" cy="8" r="5.5" /><path d="m8.3 12-1 9 4.7-2.5 4.7 2.5-1-9" /><path d="m10 8 1.3 1.3L14.5 6" /></svg>;
    case "online":
      return <svg {...shared}><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M2 21h20l-2-4H4l-2 4Z" /><path d="M9 8h6M9 11h4" /></svg>;
    case "campus":
      return <svg {...shared}><path d="m3 9 9-5 9 5" /><path d="M5 10h14M6 10v9m4-9v9m4-9v9m4-9v9M4 20h16" /><path d="M2 22h20" /></svg>;
    case "cap":
      return <svg {...shared}><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" /></svg>;
    case "book":
      return <svg {...shared}><path d="M12 7c-2.5-2-5.5-2.5-9-2v14c3.5-.5 6.5 0 9 2 2.5-2 5.5-2.5 9-2V5c-3.5-.5-6.5 0-9 2Z" /><path d="M12 7v14" /></svg>;
    case "people":
      return <svg {...shared}><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1H3Z" /><path d="M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4.6V20h-3" /></svg>;
    case "shield":
      return <svg {...shared}><path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></svg>;
    case "trend":
      return <svg {...shared}><path d="m3 17 6-6 4 3 8-9" /><path d="M15 5h6v6" /></svg>;
    case "arrow":
      return <svg {...shared}><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
  }
}

const benefits: { icon: IconName; label: string }[] = [
  { icon: "people", label: "Personalized\nCounselling" },
  { icon: "campus", label: "Top Universities\n& Colleges" },
  { icon: "shield", label: "End-to-End\nAdmission Support" },
  { icon: "trend", label: "UG & PG\nPrograms" },
];

function PathIllustration({ kind }: { kind: "online" | "campus" }) {
  if (kind === "online") {
    return (
      <div className="path-illustration online-illustration" aria-hidden="true">
        <div className="illustration-plant"><i /><i /><i /></div>
        <div className="illustration-laptop"><div><span /></div><b /></div>
        <div className="illustration-books"><i /><i /><i /></div>
      </div>
    );
  }

  return (
    <div className="path-illustration campus-illustration" aria-hidden="true">
      <div className="campus-sun" />
      <div className="campus-building">
        <div className="campus-roof" />
        <div className="campus-columns"><i /><i /><i /><i /></div>
        <div className="campus-door" />
        <div className="campus-steps" />
      </div>
      <div className="campus-tree"><i /><i /><b /></div>
    </div>
  );
}

function AdmissionCard({ kind }: { kind: "online" | "campus" }) {
  const isOnline = kind === "online";
  const title = isOnline ? "Online Admissions" : "Offline Admissions";

  return (
    <article id={isOnline ? "online-admissions" : "offline-admissions"} className={`admission-card ${kind}-card`}>
      <div className="card-copy">
        <span className="card-icon"><Icon name={isOnline ? "online" : "campus"} /></span>
        <h3>{title}</h3>
        <p>{isOnline
          ? "Flexible, recognized, and career-focused degree programs from top universities."
          : "Offline degree programs with a rich learning experience, industry exposure, and placement support."}</p>
        <div className="program-tags">
          <span>{isOnline ? "Online UG degree" : "Offline UG degree"}</span>
          <span>{isOnline ? "Online PG degree" : "Offline PG degree"}</span>
        </div>
        <a className="button card-button" href={isOnline ? "/online-admissions#contact" : "/offline-admissions#contact"}>
          {isOnline ? "Career Guidance for Online Degree Programs" : "Career Guidance for Offline Degree Programs"}
          <Icon name="arrow" />
        </a>
      </div>
      <PathIllustration kind={kind} />
    </article>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="CareerMeet home">
            <Image src="/careermeet-logo.svg" alt="CareerMeet — Your Future, Our Guidance" width={212} height={71} priority />
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a className="active" href="#top">Home</a>
            <a href="/online-admissions">Online Admissions <span className="nav-chevron" /></a>
            <a href="/offline-admissions">Offline Admissions <span className="nav-chevron" /></a>
            <a href="/about">About Us</a>
          </nav>
        </div>
      </header>

      <section className="hero section-shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="trust-badge"><span><Icon name="award" /></span>India’s Trusted Education Guidance Platform</div>
          <h1 id="hero-title">Welcome to<br /><em>CareerMeet.</em><br />Your Future <strong>Starts Here.</strong></h1>
          <p className="hero-description">Discover the right university, explore your possibilities, and take the next step towards the career you’ve always envisioned.</p>
          <div className="hero-actions">
            <a className="button button-amber" href="/online-admissions#contact"><Icon name="cap" />Career Guidance for Online Degree Programs<Icon name="arrow" /></a>
            <a className="button button-outline" href="/offline-admissions#contact"><Icon name="campus" />Career Guidance for Offline Degree Programs<Icon name="arrow" /></a>
          </div>
          <div className="benefit-row">
            {benefits.map((benefit) => (
              <div className="benefit" key={benefit.label}>
                <Icon name={benefit.icon} />
                <span>{benefit.label.split("\n").map((line) => <span key={line}>{line}</span>)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-art" aria-label="CareerMeet student support">
          <div className="hero-orbit" />
          <div className="hero-sparkle">✦</div>
          <div className="hero-ribbon" />
          <Image className="student-cutout" src="/careermeet-student.png" alt="Smiling student holding a purple notebook" fill priority sizes="(max-width: 760px) 90vw, 48vw" />
          <div className="floating-program online-float"><Icon name="online" /><span>Online<br />Admissions</span></div>
          <div className="floating-program campus-float"><Icon name="campus" /><span>Offline<br />Admissions</span></div>
          <div className="floating-program ug-float"><Icon name="cap" /><span>UG<br />Programs</span></div>
          <div className="floating-program pg-float"><Icon name="book" /><span>PG<br />Programs</span></div>
        </div>
      </section>

      <section className="admissions-section section-shell" aria-labelledby="paths-title">
        <div className="section-heading">
          <span className="section-kicker">Find the Right Admission for You</span>
          <h2 id="paths-title">Choose Your Path</h2>
          <p>Online and offline degree programs, from undergraduate to postgraduate.</p>
        </div>
        <div className="admission-grid">
          <AdmissionCard kind="online" />
          <AdmissionCard kind="campus" />
        </div>
      </section>

      <PartnerCarousel />

      <section className="contact-band section-shell">
        <div><span className="section-kicker">Your next step starts here</span><h2>Let’s find the right path for you.</h2></div>
        <a className="button button-amber" href="#paths-title">Get Career Guidance <Icon name="arrow" /></a>
      </section>

      <footer className="site-footer section-shell">
        <Image src="/careermeet-logo.svg" alt="CareerMeet" width={170} height={57} />
        <p>Your Future, Our Guidance</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
