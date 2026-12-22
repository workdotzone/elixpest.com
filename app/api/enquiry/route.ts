import nodemailer from "nodemailer";

// Emails a copy of an enquiry to the business from its own Gmail account. The
// enquiry itself is already saved in Supabase, so a failure here never loses it.
// Needs GMAIL_USER and GMAIL_APP_PASSWORD; see README.md.
const limits = {
  name: 100,
  email: 200,
  phone: 40,
  subject: 200,
  message: 4000,
  source_path: 200,
} as const;

export async function POST(request: Request) {
  const user = process.env.GMAIL_USER?.trim();
  // Google shows the app password in groups of four; the spaces are not part of it.
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) {
    console.error("Enquiry email is not set up: GMAIL_USER or GMAIL_APP_PASSWORD is missing.");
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

  const transport = nodemailer.createTransport({
    // SMTP_HOST and SMTP_PORT are only for testing against a local mail server.
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: !process.env.SMTP_HOST,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });
  try {
    await transport.sendMail({
      from: { name: "Elix Pest Website", address: user },
      to: process.env.ENQUIRY_EMAIL_TO?.trim() || user,
      replyTo: { name, address: email },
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
    });
    return Response.json({ sent: true });
  } catch (error) {
    // Helps spot a wrong setting without ever logging the password.
    const shape = /^[a-z]{16}$/i.test(pass) ? "16 letters, as expected" : "NOT 16 letters";
    console.error(`Enquiry email failed. GMAIL_USER is "${user}"; app password is ${shape}.`, error);
    return Response.json({ sent: false }, { status: 502 });
  }
}
