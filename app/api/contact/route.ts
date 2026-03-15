import { NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT } from "@/lib/constants";

const MAX_BODY_BYTES = 64 * 1024; // 64KB
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 3; // 3 requests per window per IP
const LIMITS = { name: 100, email: 254, phone: 30, message: 2000 } as const;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (now >= entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  entry.count++;
  return entry.count <= RATE_LIMIT_MAX;
}

// 只保留 ASCII，避免 .env 中误留中文占位符导致 Resend SDK 报 ByteString 错误
const apiKey = (process.env.RESEND_API_KEY || "").replace(/[^\x00-\x7F]/g, "").trim();
const resend = apiKey.length > 10 ? new Resend(apiKey) : null;

export async function POST(request: Request) {
  try {
    const contentLength = request.headers.get("content-length");
    if (contentLength && parseInt(contentLength, 10) > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request body too large" },
        { status: 413 }
      );
    }

    const ip = getClientIp(request);
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    if (name.length > LIMITS.name) {
      return NextResponse.json(
        { error: `Name must be at most ${LIMITS.name} characters` },
        { status: 400 }
      );
    }
    if (email.length > LIMITS.email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Invalid or too long email address" },
        { status: 400 }
      );
    }
    if (phone.length > LIMITS.phone) {
      return NextResponse.json(
        { error: `Phone must be at most ${LIMITS.phone} characters` },
        { status: 400 }
      );
    }
    if (message.length > LIMITS.message) {
      return NextResponse.json(
        { error: `Message must be at most ${LIMITS.message} characters` },
        { status: 400 }
      );
    }

    const from = (process.env.RESEND_FROM || "onboarding@resend.dev").trim();
    const to = process.env.CONTACT_EMAIL || CONTACT.email;

    if (resend) {
      const { error } = await resend.emails.send({
        from,
        to: [to],
        replyTo: email,
        subject: `[Contact] ${name} - ${message.slice(0, 50)}${message.length > 50 ? "…" : ""}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          phone ? `Phone: ${phone}` : null,
          "",
          "Message:",
          message,
        ]
          .filter(Boolean)
          .join("\n"),
        html: [
          "<p><strong>Name:</strong> " + escapeHtml(name) + "</p>",
          "<p><strong>Email:</strong> <a href=\"mailto:" + escapeHtml(email) + "\">" + escapeHtml(email) + "</a></p>",
          phone ? "<p><strong>Phone:</strong> " + escapeHtml(phone) + "</p>" : "",
          "<p><strong>Message:</strong></p>",
          "<p>" + escapeHtml(message).replace(/\n/g, "<br>") + "</p>",
        ]
          .filter(Boolean)
          .join(""),
      });
      if (error) {
        console.error("Resend error:", error);
        return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
      }
    } else {
      console.log("Contact form submission (no RESEND_API_KEY):", { name, email, phone, message });
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Contact API error:", e);
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
