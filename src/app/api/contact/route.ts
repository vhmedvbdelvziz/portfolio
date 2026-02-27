import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  company?: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const urlRegex = /(https?:\/\/|www\.)/gi;

const MAX_NAME_LENGTH = 80;
const MAX_EMAIL_LENGTH = 160;
const MAX_SUBJECT_LENGTH = 140;
const MAX_MESSAGE_LENGTH = 2000;

const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const ipRateLimit = new Map<string, number[]>();

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const previous = ipRateLimit.get(ip) || [];
  const recent = previous.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRateLimit.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRateLimit.set(ip, recent);
  return false;
}

function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (!origin || !host) {
    return false;
  }

  const productionSite = process.env.NEXT_PUBLIC_SITE_URL;

  if (productionSite && origin === productionSite) {
    return true;
  }

  return origin === `http://${host}` || origin === `https://${host}`;
}

function countUrls(text: string) {
  const matches = text.match(urlRegex);
  return matches ? matches.length : 0;
}

export async function POST(request: Request) {
  try {
    if (!isAllowedOrigin(request)) {
      return NextResponse.json({ message: "Invalid request origin." }, { status: 403 });
    }

    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body = (await request.json()) as ContactPayload;

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const subject = body.subject?.trim() || "";
    const message = body.message?.trim() || "";
    const company = body.company?.trim() || "";

    if (company) {
      return NextResponse.json({ message: "Spam detected." }, { status: 400 });
    }

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ message: "All fields are required." }, { status: 400 });
    }

    if (
      name.length > MAX_NAME_LENGTH ||
      email.length > MAX_EMAIL_LENGTH ||
      subject.length > MAX_SUBJECT_LENGTH ||
      message.length > MAX_MESSAGE_LENGTH
    ) {
      return NextResponse.json({ message: "One or more fields are too long." }, { status: 400 });
    }

    if (!emailRegex.test(email)) {
      return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
    }

    if (countUrls(message) > 2 || countUrls(subject) > 1) {
      return NextResponse.json({ message: "Message looks like spam." }, { status: 400 });
    }

    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json({ message: "Server configuration error." }, { status: 500 });
    }

    const discordPayload = {
      username: "Portfolio Contact Bot",
      content: "📩 New contact form submission",
      allowed_mentions: {
        parse: [],
      },
      embeds: [
        {
          title: "New Message",
          color: 0,
          fields: [
            { name: "Name", value: name },
            { name: "Email", value: email },
            { name: "Subject", value: subject },
            { name: "Message", value: message },
            { name: "IP", value: clientIp },
          ],
          timestamp: new Date().toISOString(),
        },
      ],
    };

    const discordResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(discordPayload),
    });

    if (!discordResponse.ok) {
      return NextResponse.json({ message: "Unable to deliver message." }, { status: 502 });
    }

    return NextResponse.json({ message: "Your message has been received." }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "Invalid request payload." }, { status: 400 });
  }
}
