import { NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
};

function asString(value: unknown) {
  return typeof value === "string" ? value : "";
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;

    const name = asString(body.name).trim();
    const email = asString(body.email).trim();
    const company = asString(body.company).trim();
    const message = asString(body.message).trim();

    const emailOk = /^\S+@\S+\.\S+$/.test(email);

    if (name.length < 2) {
      return NextResponse.json({ ok: false, error: "Name is required." }, { status: 400 });
    }
    if (!emailOk) {
      return NextResponse.json({ ok: false, error: "A valid email is required." }, { status: 400 });
    }
    if (message.length < 10) {
      return NextResponse.json({ ok: false, error: "Message must be at least 10 characters." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    const to = process.env.RESEND_TO_EMAIL;

    if (!apiKey || !from || !to) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email service is not configured. Set RESEND_API_KEY, RESEND_FROM_EMAIL, and RESEND_TO_EMAIL.",
        },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const subject = `New landing page inquiry: ${name}`;
    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      "",
      "Message:",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const { error } = await resend.emails.send({
      from,
      to: [to],
      subject,
      text,
    });

    if (error) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unexpected error.";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}

