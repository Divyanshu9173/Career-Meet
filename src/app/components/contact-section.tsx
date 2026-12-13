"use client";

import { useState, type FormEvent } from "react";

type StudyMode = "online" | "offline";

const budgetOptions: Record<StudyMode, { value: string; label: string }[]> = {
  online: [
    { value: "1-lpa", label: "₹1 LPA" },
    { value: "1.5-lpa", label: "₹1.5 LPA" },
    { value: "2-lpa", label: "₹2 LPA" },
    { value: "above-2-lpa", label: "Above ₹2 LPA" },
    { value: "undecided", label: "I’m not sure yet" },
  ],
  offline: [
    { value: "1.5-lpa", label: "₹1.5 LPA" },
    { value: "2-lpa", label: "₹2 LPA" },
    { value: "2.5-lpa", label: "₹2.5 LPA" },
    { value: "3-lpa", label: "₹3 LPA" },
    { value: "3.5-lpa", label: "₹3.5 LPA" },
    { value: "4-lpa", label: "₹4 LPA" },
    { value: "undecided", label: "I’m not sure yet" },
  ],
};

const programOptions = [
  { group: "Undergraduate (Bachelor’s)", level: "ug" as const, programs: ["BBA", "BCA", "B.Com", "BA", "B.Sc", "B.Tech"] },
  { group: "Postgraduate (Master’s)", level: "pg" as const, programs: ["MBA", "MCA", "M.Com", "MA", "M.Sc", "M.Tech"] },
];

type ProgramLevel = "ug" | "pg";

function getProgramLevel(program: string): ProgramLevel | null {
  const match = programOptions.find((group) => group.programs.includes(program));
  return match ? match.level : null;
}

const scoreFieldCopy: Record<ProgramLevel, { label: string; placeholder: string }> = {
  ug: { label: "12th percentage", placeholder: "e.g. 85%" },
  pg: { label: "Bachelor’s percentage / CGPA", placeholder: "e.g. 78% or 8.2 CGPA" },
};

const modeCopy = {
  online: {
    kicker: "Online degree admissions guidance",
    title: "Find an online degree program that fits your goals.",
    description:
      "Share what you want to study and we’ll help you explore flexible online degree options.",
    first: { title: "Online UG degree programs", detail: "BBA, BCA, B.Com, and more" },
    second: { title: "Online PG degree programs", detail: "MBA, MCA, M.Com, and more" },
    modeLabel: "Online degree programs",
  },
  offline: {
    kicker: "Offline degree admissions guidance",
    title: "Find the right offline degree program for you.",
    description:
      "Share what you want to study and we’ll help you explore colleges and offline degree options.",
    first: { title: "Offline UG degree programs", detail: "BBA, BCA, B.Com, and more" },
    second: { title: "Offline PG degree programs", detail: "MBA, MCA, M.Com, and more" },
    modeLabel: "Offline degree programs",
  },
} satisfies Record<StudyMode, {
  kicker: string;
  title: string;
  description: string;
  first: { title: string; detail: string };
  second: { title: string; detail: string };
  modeLabel: string;
}>;

export default function ContactSection({
  mode,
  headingLevel = "h2",
}: {
  mode: StudyMode;
  headingLevel?: "h1" | "h2";
}) {
  const copy = modeCopy[mode];
  const Heading = headingLevel;
  const [program, setProgram] = useState("");
  const [academicScore, setAcademicScore] = useState("");
  const [annualBudget, setAnnualBudget] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const availableBudgets = budgetOptions[mode];
  const programLevel = getProgramLevel(program);
  const scoreCopy = programLevel ? scoreFieldCopy[programLevel] : null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          mobile: formData.get("mobile"),
          studyMode: formData.get("studyMode"),
          program: formData.get("program"),
          academicScore: formData.get("academicScore") ?? "",
          annualBudget: formData.get("annualBudget"),
          contactConsent: formData.get("contactConsent") === "on",
        }),
      });

      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setStatus("error");
        setFeedback(data?.error ?? "Unable to submit your enquiry. Please try again.");
        return;
      }

      form.reset();
      setProgram("");
      setAcademicScore("");
      setAnnualBudget("");
      setStatus("success");
      setFeedback("Thank you! Your enquiry has been submitted. Our team will contact you shortly.");
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting your enquiry. Please try again.");
    }
  }

  return (
    <section id="contact" className="contact-section section-shell" aria-labelledby="contact-title">
      <div className="contact-intro">
        <span className="section-kicker">{copy.kicker}</span>
        <Heading id="contact-title">{copy.title}</Heading>
        <p>{copy.description}</p>

        <div className="contact-path-options" aria-label="Programs to explore">
          {[copy.first, copy.second].map((path, index) => (
            <a
              className="contact-path-card"
              href="#contact-form"
              key={path.title}
              aria-label={`Go to enquiry form for ${path.title}`}
            >
              <span className={`contact-path-index${index === 1 ? " amber" : ""}`}>0{index + 1}</span>
              <div><strong>{path.title}</strong><small>{path.detail}</small></div>
              <span className="contact-path-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>

        <div className="contact-tip">
          <span className="contact-tip-mark" aria-hidden="true">?</span>
          <p>Still deciding? Choose “I’m not sure yet” and we’ll help you explore your options.</p>
        </div>
      </div>

      <div id="contact-form" className="contact-form-card" tabIndex={-1}>
        <div className="contact-form-banner">
          <div>
            <span className="contact-form-step">STUDENT ENQUIRY</span>
            <h3>Let’s get to know you.</h3>
            <p>A few details will help us find the right program for you.</p>
          </div>
          <span className="contact-form-mark" aria-hidden="true">✦</span>
        </div>

        <form
          className="contact-form"
          aria-label={`${mode} student admissions enquiry`}
          onSubmit={handleSubmit}
        >
          <div className="contact-form-body">
            <p className="contact-required-note"><b aria-hidden="true">*</b> Required fields</p>
            <div className="contact-field-grid">
              <label className="contact-field">
                <span>Full name <b aria-hidden="true">*</b></span>
                <input autoComplete="name" name="name" placeholder="e.g. Aanya Sharma" required />
              </label>
              <label className="contact-field">
                <span>Contact number <b aria-hidden="true">*</b></span>
                <input
                  autoComplete="tel-national"
                  inputMode="numeric"
                  maxLength={10}
                  minLength={10}
                  name="mobile"
                  pattern="[0-9]{10}"
                  placeholder="Your 10-digit number"
                  required
                  type="tel"
                />
              </label>
              <label className="contact-field">
                <span>Study mode <b aria-hidden="true">*</b></span>
                <input type="hidden" name="studyMode" value={mode} />
                <select aria-label="Study mode" disabled value={mode}>
                  <option value={mode}>{copy.modeLabel}</option>
                </select>
              </label>
              <label className="contact-field">
                <span>Program of interest <b aria-hidden="true">*</b></span>
                <select
                  onChange={(event) => {
                    const nextProgram = event.currentTarget.value;
                    if (getProgramLevel(nextProgram) !== programLevel) {
                      setAcademicScore("");
                    }
                    setProgram(nextProgram);
                  }}
                  value={program}
                  name="program"
                  required
                >
                  <option disabled value="">Choose a program</option>
                  {programOptions.map((group) => (
                    <optgroup key={group.group} label={group.group}>
                      {group.programs.map((item) => <option key={item} value={item}>{item}</option>)}
                    </optgroup>
                  ))}
                  <option value="undecided">I’m not sure yet</option>
                </select>
              </label>
              {scoreCopy ? (
                <label className="contact-field contact-field-wide">
                  <span>{scoreCopy.label} <b aria-hidden="true">*</b></span>
                  <input
                    maxLength={30}
                    name="academicScore"
                    onChange={(event) => setAcademicScore(event.currentTarget.value)}
                    placeholder={scoreCopy.placeholder}
                    required
                    type="text"
                    value={academicScore}
                  />
                </label>
              ) : null}
              <label className="contact-field contact-field-wide">
                <span>Annual fee budget (per year) <b aria-hidden="true">*</b></span>
                <select
                  onChange={(event) => setAnnualBudget(event.currentTarget.value)}
                  value={annualBudget}
                  name="annualBudget"
                  required
                >
                  <option disabled value="">
                    How much are you willing to pay per year?
                  </option>
                  {availableBudgets.map((budget) => (
                    <option key={budget.value} value={budget.value}>{budget.label}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className="contact-consent">
              <input name="contactConsent" required type="checkbox" />
              <span>I agree to be contacted about my admissions enquiry.</span>
            </label>

            <button
              className="button button-amber contact-submit"
              disabled={status === "submitting"}
              type="submit"
            >
              {status === "submitting" ? "Submitting…" : "Request guidance"}{" "}
              <span aria-hidden="true">→</span>
            </button>
            {feedback ? (
              <p
                className={`contact-form-note ${status === "success" ? "success" : "error"}`}
                role={status === "error" ? "alert" : "status"}
              >
                {feedback}
              </p>
            ) : (
              <p className="contact-form-note">
                We’ll review your details and reach out with personalized guidance.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
