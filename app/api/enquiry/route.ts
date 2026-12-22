// Emails a copy of an enquiry to the business through Resend. The enquiry itself
// is already saved in Supabase, so a failure here never loses it.
// Needs RESEND_API_KEY and ENQUIRY_EMAIL_TO; see README.md.
const limits = {
  name: 100,
  email: 200,
  phone: 40,
  subject: 200,
  message: 4000,
  source_path: 200,
} as const;

export async function POST(request: Request) {
  const { RESEND_API_KEY, ENQUIRY_EMAIL_TO, ENQUIRY_EMAIL_FROM, RESEND_API_URL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_EMAIL_TO) {
    console.error("Enquiry email is not set up: RESEND_API_KEY or ENQUIRY_EMAIL_TO is missing.");
    return Response.json({ sent: false }, { status: 503 });
  }

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ sent: false }, { status: 400 });
  const input = body as Record<string, unknown>;
  const field = (key: keyof typeof limits) =>
    (typeof input[key] === "string" ? input[key] : "").trim().slice(0, limits[key]);

  const name = field("name").replace(/\s+/g, " ");
  const email = field("email");
  if (!name || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return Response.json({ sent: false }, { status: 400 });
  }

  try {
    const response = await fetch(RESEND_API_URL ?? "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: ENQUIRY_EMAIL_FROM ?? "Elix Pest Website <onboarding@resend.dev>",
        to: [ENQUIRY_EMAIL_TO],
        reply_to: email,
        subject: `Enquiry from Elix Pest - ${name}`,
        text: [
          "New enquiry from Elix Pest (elixpest.com)",
          "",
          `Name: ${name}`,
          `Phone: ${field("phone") || "Not given"}`,
          `Email: ${email}`,
          `Service or subject: ${field("subject") || "Not given"}`,
          `Page: ${field("source_path") || "Unknown"}`,
          "",
          "Message:",
          field("message") || "Not given",
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("Enquiry email failed:", response.status, await response.text());
      return Response.json({ sent: false }, { status: 502 });
    }
    return Response.json({ sent: true });
  } catch (error) {
    console.error("Enquiry email failed:", error);
    return Response.json({ sent: false }, { status: 502 });
  }
}
