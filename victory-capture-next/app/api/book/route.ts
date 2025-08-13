import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

function required(value: string | undefined, name: string) {
  if (!value) throw new Error(`Missing env: ${name}`);
  return value;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { service, name, email, phone, date, location, message } = body ?? {};

    if (!name || !email) {
      return NextResponse.json({ ok: false, error: "Name and email are required." }, { status: 400 });
    }

    const host = required(process.env.SMTP_HOST, "SMTP_HOST");
    const portStr = required(process.env.SMTP_PORT, "SMTP_PORT");
    const user = required(process.env.SMTP_USER, "SMTP_USER");
    const pass = required(process.env.SMTP_PASS, "SMTP_PASS");
    const to = required(process.env.TO_EMAIL, "TO_EMAIL");
    const from = required(process.env.FROM_EMAIL, "FROM_EMAIL");

    const port = Number(portStr);
    const transporter = nodemailer.createTransport({
      host, port,
      secure: port === 465,
      auth: { user, pass },
    });

    const subject = `New Booking — ${service || "General"} — ${name}`;

    const html = `
      <div style="font-family:Inter,system-ui,Arial,sans-serif;line-height:1.6;color:#111">
        <h2>New Booking Request</h2>
        <p><strong>Service:</strong> ${service || "General"}</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "—"}</p>
        <p><strong>Date:</strong> ${date || "—"}</p>
        <p><strong>Location:</strong> ${location || "—"}</p>
        <p><strong>Message:</strong><br/>${(message || "").replace(/\n/g, "<br/>")}</p>
      </div>
    `;

    await transporter.sendMail({ from, to, subject, html });
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("/api/book error", err);
    return NextResponse.json({ ok: false, error: err.message || "Unknown error" }, { status: 500 });
  }
}
