import { NextResponse } from "next/server";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const formData = await request.formData();
  const payload = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    service: String(formData.get("service") || "").trim(),
    budget: String(formData.get("budget") || "").trim(),
    message: String(formData.get("message") || "").trim()
  };

  if (!payload.name || !emailRegex.test(payload.email) || !payload.message) {
    return NextResponse.json({ ok: false, error: "Please provide a valid name, email, and message." }, { status: 400 });
  }

  console.info("New Bravos Media inquiry", payload);
  return NextResponse.redirect(new URL("/contact?sent=1", request.url), 303);
}
