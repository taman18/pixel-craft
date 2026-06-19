import { NextRequest, NextResponse } from "next/server";

interface LeadPayload {
  name: string;
  phone: string;
  businessType: string;
  budget: string;
}

// Phone number regex: supports Indian mobile numbers (+91 or 10-digit)
const PHONE_REGEX = /^(\+91)?[6-9]\d{9}$/;

function sanitize(str: string): string {
  return str.replace(/[<>"'`]/g, "").trim().slice(0, 500);
}

/**
 * POST /api/lead
 * Validates and stores a lead inquiry.
 * In production: persist to MongoDB and trigger email/WhatsApp notification.
 */
export async function POST(req: NextRequest) {
  // Rate limiting via header check (edge middleware handles full rate limiting in prod)
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  void ip; // used by rate-limiter middleware in production

  let body: Partial<LeadPayload>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid JSON" }, { status: 400 });
  }

  const { name, phone, businessType, budget } = body;

  // Validation
  const errors: string[] = [];
  if (!name || sanitize(name).length < 2) errors.push("Name must be at least 2 characters.");
  if (!phone || !PHONE_REGEX.test(phone.replace(/\s/g, "")))
    errors.push("Enter a valid Indian mobile number.");
  if (!businessType || sanitize(businessType).length < 2)
    errors.push("Business type is required.");
  if (!budget) errors.push("Budget range is required.");

  if (errors.length > 0) {
    return NextResponse.json({ success: false, message: errors[0], errors }, { status: 422 });
  }

  const lead = {
    name: sanitize(name!),
    phone: sanitize(phone!),
    businessType: sanitize(businessType!),
    budget: sanitize(budget!),
    createdAt: new Date().toISOString(),
    source: req.headers.get("referer") ?? "direct",
  };

  // In production: await db.collection("leads").insertOne(lead)
  // For now, log and return success
  console.log("[Lead captured]", lead);

  return NextResponse.json(
    { success: true, message: "Lead captured successfully" },
    { status: 201 }
  );
}
