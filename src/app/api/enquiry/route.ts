type StudyMode = "online" | "offline";

const studyModeLabels: Record<StudyMode, string> = {
  online: "Online degree programs",
  offline: "Offline degree programs",
};

const budgetLabels: Record<string, string> = {
  "1-lpa": "₹1 LPA",
  "1.5-lpa": "₹1.5 LPA",
  "2-lpa": "₹2 LPA",
  "above-2-lpa": "Above ₹2 LPA",
  "2.5-lpa": "₹2.5 LPA",
  "3-lpa": "₹3 LPA",
  "3.5-lpa": "₹3.5 LPA",
  "4-lpa": "₹4 LPA",
  undecided: "I’m not sure yet",
};

export async function POST(request: Request) {
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  if (!scriptUrl) {
    return Response.json(
      { error: "Admissions form is not configured on the server." },
      { status: 500 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const studyMode = body.studyMode === "online" || body.studyMode === "offline" ? body.studyMode : null;
  const name = String(body.name ?? "").trim();
  const mobile = String(body.mobile ?? "").trim();
  const program = String(body.program ?? "").trim();
  const academicScore = String(body.academicScore ?? "").trim();
  const annualBudget = String(body.annualBudget ?? "").trim();
  const contactConsent = Boolean(body.contactConsent);

  if (!studyMode || !name || !/^[0-9]{10}$/.test(mobile) || !program || !annualBudget || !contactConsent) {
    return Response.json({ error: "Please complete all required fields." }, { status: 400 });
  }

  if (program !== "undecided" && !academicScore) {
    return Response.json({ error: "Please enter your qualification percentage or CGPA." }, { status: 400 });
  }

  try {
    const scriptRes = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studyMode,
        studyModeLabel: studyModeLabels[studyMode],
        name,
        mobile,
        program: program === "undecided" ? "I’m not sure yet" : program,
        academicScore,
        annualBudget: budgetLabels[annualBudget] ?? annualBudget,
      }),
    });

    if (!scriptRes.ok) {
      return Response.json(
        { error: "Unable to submit your enquiry right now. Please try again." },
        { status: 502 },
      );
    }

    const result = (await scriptRes.json().catch(() => null)) as { ok?: boolean } | null;
    if (!result?.ok) {
      return Response.json(
        { error: "Unable to save your enquiry right now. Please try again." },
        { status: 502 },
      );
    }
  } catch {
    return Response.json(
      { error: "Network error while submitting your enquiry. Please try again." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
