import { NextResponse } from "next/server";
import { site } from "@/lib/site";

/**
 * Contact form handler.
 *
 * Out of the box it validates input and returns 200. To actually deliver
 * messages, set one of these env vars:
 *   - FORMSPREE_ENDPOINT  (e.g. https://formspree.io/f/xxxxx)  -> forwards via Formspree
 *   - RESEND_API_KEY      (with a verified sender)             -> sends via Resend
 *
 * Both are optional; the route never crashes the form if unset.
 */

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const message = (body.message || "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "All fields are required" },
      { status: 422 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Invalid email" },
      { status: 422 }
    );
  }
  if (message.length > 5000) {
    return NextResponse.json(
      { ok: false, error: "Message too long" },
      { status: 422 }
    );
  }

  // --- Formspree forwarding (optional) -------------------------------------
  const formspree = process.env.FORMSPREE_ENDPOINT;
  if (formspree) {
    try {
      const r = await fetch(formspree, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `New enquiry from ${name} — ${site.company}`,
        }),
      });
      if (!r.ok) throw new Error("Formspree failed");
      return NextResponse.json({ ok: true, channel: "formspree" });
    } catch (err) {
      // fall through to default success so we don't leak errors
      console.error("contact: formspree error", err);
    }
  }

  // --- Resend forwarding (optional) ----------------------------------------
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Portfolio <onboarding@resend.dev>`,
          to: site.email,
          subject: `New enquiry from ${name}`,
          reply_to: email,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });
      if (!r.ok) throw new Error("Resend failed");
      return NextResponse.json({ ok: true, channel: "resend" });
    } catch (err) {
      console.error("contact: resend error", err);
    }
  }

  // --- Default: log server-side (still returns success to the user) --------
  console.log("[contact] new message", { name, email, message });
  return NextResponse.json({ ok: true, channel: "log" });
}
