import Image from "next/image";
import Link from "next/link";
import { createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "/about",
  "About CareerMeet | Degree Admissions Guidance",
  "Learn how CareerMeet helps students explore online and offline degree programs and navigate admissions with personalized guidance.",
);

type AboutIconName = "compass" | "book" | "route" | "online" | "campus" | "people" | "arrow";

function AboutIcon({ name }: { name: AboutIconName }) {
  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "compass": return <svg {...shared}><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2.3 4.7-4.7 2.3 2.3-4.7 4.7-2.3Z" /></svg>;
    case "book": return <svg {...shared}><path d="M12 7c-2.5-2-5.5-2.5-9-2v14c3.5-.5 6.5 0 9 2 2.5-2 5.5-2.5 9-2V5c-3.5-.5-6.5 0-9 2Z" /><path d="M12 7v14" /></svg>;
    case "route": return <svg {...shared}><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h2.5a3.5 3.5 0 0 0 3.5-3.5v-5A3.5 3.5 0 0 1 17.5 6H16" /></svg>;
    case "online": return <svg {...shared}><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M2 21h20l-2-4H4l-2 4Z" /><path d="M9 8h6M9 11h4" /></svg>;
    case "campus": return <svg {...shared}><path d="m3 9 9-5 9 5" /><path d="M5 10h14M6 10v9m4-9v9m4-9v9m4-9v9M4 20h16M2 22h20" /></svg>;
    case "people": return <svg {...shared}><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1H3Zm13-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4.6V20h-3" /></svg>;
    case "arrow": return <svg {...shared}><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
  }
}

const guidanceSteps: { number: string; icon: AboutIconName; title: string; description: string }[] = [
  { number: "01", icon: "people", title: "Start with you", description: "We begin with your interests, current education, and what you want from your next step." },
  { number: "02", icon: "compass", title: "Explore your options", description: "Look across courses, universities, and online or offline degree options with a clearer view." },
  { number: "03", icon: "route", title: "Plan the way forward", description: "Understand the admission steps and what to prepare as you move ahead." },
];

export default function AboutPage() {
  return (
    <main className="about-page" id="top">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="CareerMeet home">
            <Image src="/careermeet-logo.svg" alt="CareerMeet — Your Future, Our Guidance" width={212} height={71} priority />
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            <Link href="/">Home</Link>
            <a href="/online-admissions">Online Admissions <span className="nav-chevron" /></a>
            <a href="/offline-admissions">Offline Admissions <span className="nav-chevron" /></a>
            <a className="active" aria-current="page" href="/about">About Us</a>
          </nav>
        </div>
      </header>

      <section className="about-hero section-shell" aria-labelledby="about-title">
        <div className="about-hero-copy">
          <span className="section-kicker"><AboutIcon name="compass" /> About CareerMeet</span>
          <h1 id="about-title">Your future deserves <em>good guidance.</em></h1>
          <p>
            Choosing what to study is a big decision. CareerMeet helps students
            explore courses, universities, and admission paths for both online
            and offline degree programs.
          </p>
          <div className="about-hero-actions">
            <a className="button button-amber" href="#paths-title">Get Career Guidance <AboutIcon name="arrow" /></a>
            <a className="button button-outline" href="#our-approach">How we help <AboutIcon name="arrow" /></a>
          </div>
          <div className="about-hero-note">
            <span className="about-note-check" aria-hidden="true">✓</span>
            <span><b>5,000+</b> students have secured admission with CareerMeet.</span>
          </div>
        </div>

        <div className="about-hero-art" aria-label="A student exploring education options">
          <div className="about-art-orbit" />
          <div className="about-art-ring" />
          <div className="about-student-image">
            <Image src="/careermeet-student.png" alt="Smiling student holding a purple notebook" fill priority sizes="(max-width: 760px) 88vw, 45vw" />
          </div>
          <div className="about-float-card about-float-online">
            <span className="about-float-icon"><AboutIcon name="online" /></span>
            <span>Online degree programs<small>Learn with flexibility</small></span>
          </div>
          <div className="about-float-card about-float-campus">
            <span className="about-float-icon amber"><AboutIcon name="campus" /></span>
            <span>Offline degree programs<small>Explore in-person study</small></span>
          </div>
          <span className="about-art-sparkle" aria-hidden="true">✦</span>
        </div>
      </section>

      <section className="about-purpose section-shell" aria-labelledby="purpose-title">
        <div className="about-purpose-label"><span>OUR PURPOSE</span><i /></div>
        <div className="about-purpose-copy">
          <h2 id="purpose-title">Make the next step easier to understand.</h2>
          <p>
            There are many programs and routes to consider. Our role is to help
            bring those choices into focus, so students can ask better questions,
            compare options, and make an informed decision about what comes next.
          </p>
        </div>
        <div className="about-purpose-aside">
          <span className="about-purpose-icon"><AboutIcon name="book" /></span>
          <p>Clear information.<br /><strong>Personal guidance.</strong></p>
        </div>
      </section>

      <section id="our-approach" className="about-approach section-shell" aria-labelledby="approach-title">
        <div className="about-section-heading">
          <span className="section-kicker">A thoughtful way forward</span>
          <h2 id="approach-title">How we help you move ahead</h2>
          <p>Every student starts from a different place. Our guidance follows your questions and goals.</p>
        </div>
        <div className="about-step-grid">
          {guidanceSteps.map((step) => (
            <article className="about-step-card" key={step.number}>
              <div className="about-step-top"><span className="about-step-icon"><AboutIcon name={step.icon} /></span><span className="about-step-number">{step.number}</span></div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-paths section-shell" aria-labelledby="paths-title">
        <div className="about-paths-heading">
          <div><span className="section-kicker">Explore your options</span><h2 id="paths-title">Different goals. Different paths.</h2></div>
          <p>Explore undergraduate and postgraduate programs in the study mode that works for you.</p>
        </div>
        <div className="about-paths-grid">
          <a className="about-path-panel online" href="/online-admissions#contact">
            <span className="about-path-panel-icon"><AboutIcon name="online" /></span>
            <span className="about-path-panel-copy"><strong>Online degree programs</strong><small>Get guidance for flexible UG and PG options.</small></span>
            <span className="about-path-panel-arrow"><AboutIcon name="arrow" /></span>
          </a>
          <a className="about-path-panel campus" href="/offline-admissions#contact">
            <span className="about-path-panel-icon"><AboutIcon name="campus" /></span>
            <span className="about-path-panel-copy"><strong>Offline degree programs</strong><small>Get guidance for offline UG and PG options.</small></span>
            <span className="about-path-panel-arrow"><AboutIcon name="arrow" /></span>
          </a>
        </div>
      </section>

      <section className="about-cta section-shell">
        <div><span className="section-kicker">Your next step starts here</span><h2>Let’s talk about what’s possible for you.</h2></div>
        <a className="button button-amber" href="#paths-title">Get Career Guidance <AboutIcon name="arrow" /></a>
      </section>

      <footer className="site-footer section-shell">
        <Image src="/careermeet-logo.svg" alt="CareerMeet" width={170} height={57} />
        <p>Your Future, Our Guidance</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
