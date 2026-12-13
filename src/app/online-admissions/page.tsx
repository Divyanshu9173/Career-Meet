import Image from "next/image";
import Link from "next/link";
import { createPageMetadata } from "../seo";
import ContactSection from "../components/contact-section";

export const metadata = createPageMetadata(
  "/online-admissions",
  "Online UG & PG Degree Admissions Guidance | CareerMeet",
  "Explore flexible online undergraduate and postgraduate degree programs with personalized admission guidance from CareerMeet.",
);

type IconName = "online" | "arrow" | "award" | "people" | "document" | "cap" | "laptop" | "clock" | "headset" | "target" | "handshake" | "trend";

function Icon({ name }: { name: IconName }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };

  switch (name) {
    case "online": return <svg {...common}><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M2 21h20l-2-4H4l-2 4Z" /><path d="M9 8h6M9 11h4" /></svg>;
    case "arrow": return <svg {...common}><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
    case "award": return <svg {...common}><circle cx="12" cy="8" r="5.5" /><path d="m8.3 12-1 9 3.7-2.2 3.7 2.2-1-9" /><path d="m10 8 1.3 1.3L14.5 6" /></svg>;
    case "people": return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1H3Zm13-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4.6V20h-3" /></svg>;
    case "document": return <svg {...common}><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7m-7 4h5" /><path d="m3 7-1 1v13h13" /></svg>;
    case "cap": return <svg {...common}><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" /></svg>;
    case "laptop": return <svg {...common}><rect x="4" y="3" width="16" height="13" rx="1.5" /><path d="M2 20h20l-2-4H4l-2 4Zm6-12h8m-8 3h5" /></svg>;
    case "clock": return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>;
    case "headset": return <svg {...common}><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="12" width="4" height="7" rx="2" /><rect x="17" y="12" width="4" height="7" rx="2" /><path d="M17 20h-4" /></svg>;
    case "target": return <svg {...common}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /><path d="m12 12 7-7m-4 0h4v4" /></svg>;
    case "handshake": return <svg {...common}><path d="m3 12 4-4 4 1 2-1 5 1 3 3-7 7-5-4-3 1-3-4Z" /><path d="m7 8 3-3 4 1 2 2m-8 7 3-3m0 5 3-3m0 5 3-3" /></svg>;
    case "trend": return <svg {...common}><path d="m3 17 6-6 4 3 8-9" /><path d="M15 5h6v6M4 21h16" /></svg>;
  }
}

const servicePoints: { icon: IconName; label: string }[] = [
  { icon: "laptop", label: "Learn from\nAnywhere" },
  { icon: "clock", label: "Flexible\nStudy Schedule" },
  { icon: "award", label: "Trusted\nUniversities" },
  { icon: "people", label: "Personalized\nCounselling" },
  { icon: "headset", label: "End-to-End\nSupport" },
];

const benefits: { icon: IconName; title: string; description: string }[] = [
  { icon: "clock", title: "Learn on Your Schedule", description: "Fit your studies around work, family, and everyday life." },
  { icon: "award", title: "Choose with Confidence", description: "Get guidance comparing courses and university options." },
  { icon: "handshake", title: "Guidance at Every Step", description: "Get support through applications and enrollment." },
  { icon: "trend", title: "Move Your Career Forward", description: "Build knowledge while keeping your goals in focus." },
];

function OnlineProgramCard({ level }: { level: "ug" | "pg" }) {
  const undergraduate = level === "ug";
  const programs = undergraduate ? ["BBA", "BCA", "B.Com", "BA", "B.Sc", "and more…"] : ["MBA", "MCA", "M.Com", "MA", "M.Sc", "and more…"];

  return (
    <article id={undergraduate ? "online-undergraduate" : "online-postgraduate"} className={`online-program-card ${level}`}>
      <div className="online-program-copy">
        <span className="online-program-icon"><Icon name={undergraduate ? "cap" : "laptop"} /></span>
        <h3>{undergraduate ? <>Online Undergraduate <em>(UG)</em> Degree Programs</> : <>Online Postgraduate <em>(PG)</em> Degree Programs</>}</h3>
        <p>{undergraduate
          ? "Build a strong foundation with flexible online degrees designed around your goals."
          : "Deepen your expertise with online postgraduate degree programs that fit your schedule."}</p>
        <div className="online-program-tags">{programs.map((program) => <span key={program}>{program}</span>)}</div>
        <a className="button online-program-button" href="#contact-form">
          Get Career Guidance for Online Degree Programs<Icon name="arrow" />
        </a>
      </div>
      <div className="online-program-student">
        <div className="online-program-halo" />
        <Image
          src={undergraduate ? "/careermeet-offline-ug.png" : "/careermeet-offline-pg.png"}
          alt={undergraduate ? "Student ready to study with a laptop" : "Student holding a notebook"}
          fill
          sizes="(max-width: 760px) 46vw, 22vw"
        />
      </div>
    </article>
  );
}

function OnlineHeroStudents() {
  return (
    <div className="online-hero-photo-frame" aria-hidden="true">
      <Image
        src="/online-hero-students.png"
        alt=""
        fill
        sizes="(max-width: 1100px) 52vw, 50vw"
        className="online-hero-photo"
      />
    </div>
  );
}

export default function OnlineAdmissionsPage() {
  return (
    <main className="online-page" id="top">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="CareerMeet home">
            <Image src="/careermeet-logo.svg" alt="CareerMeet — Your Future, Our Guidance" width={212} height={71} priority />
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            <Link href="/">Home</Link>
            <a className="active" aria-current="page" href="/online-admissions">Online Admissions <span className="nav-chevron" /></a>
            <a href="/offline-admissions">Offline Admissions <span className="nav-chevron" /></a>
            <a href="/about">About Us</a>
          </nav>
        </div>
      </header>

      <section className="online-hero" aria-labelledby="online-title">
        <div className="online-hero-copy">
          <span className="online-kicker"><Icon name="online" />Online Admissions</span>
          <h1 id="online-title">Learn on Your Terms.<br /><em>Grow Without Limits.</em></h1>
          <p>Choose flexible online degree programs from trusted universities, with expert guidance to help you take the next step toward your goals.</p>
          <div className="online-hero-actions">
            <a className="button button-amber" href="#contact-form">Get Career Guidance for Online Degree Programs<Icon name="arrow" /></a>
          </div>
        </div>
        <div className="online-hero-visual" aria-hidden="true">
          <div className="online-hero-orbit" />
          <div className="online-hero-sparkle" aria-hidden="true">✦</div>
          <OnlineHeroStudents />
          <div className="online-float-card online-float-one"><Icon name="laptop" /><span>Study from<br />Anywhere</span></div>
          <div className="online-float-card online-float-two"><Icon name="clock" /><span>Your Schedule,<br />Your Pace</span></div>
        </div>
        <div className="online-service-row" aria-label="Benefits of online study">
          {servicePoints.map((point) => (
            <div className="online-service" key={point.label}>
              <Icon name={point.icon} />
              <span>{point.label.split("\n").map((line) => <span key={line}>{line}</span>)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="online-programs section-shell" aria-label="Online undergraduate and postgraduate degree programs">
        <OnlineProgramCard level="ug" />
        <OnlineProgramCard level="pg" />
      </section>

      <section className="online-why section-shell">
        <h2>Why Choose Online Admissions with <em>CareerMeet?</em></h2>
        <div className="online-benefits">
          {benefits.map((benefit) => (
            <article className="online-benefit" key={benefit.title}>
              <span className="online-benefit-icon"><Icon name={benefit.icon} /></span>
              <div><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <ContactSection mode="online" />

      <section className="contact-band section-shell">
        <div><span className="section-kicker">Your next step starts here</span><h2>Let’s find an online degree program for you.</h2></div>
        <a className="button button-amber" href="#contact-form">Get Career Guidance for Online Degree Programs <Icon name="arrow" /></a>
      </section>

      <footer className="site-footer section-shell">
        <Image src="/careermeet-logo.svg" alt="CareerMeet" width={170} height={57} />
        <p>Your Future, Our Guidance</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
