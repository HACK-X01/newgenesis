import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { SERVICE_DROPDOWN_OPTIONS } from "@/data/agency";
import { buildWhatsAppUrl } from "@/config/site";

interface InquiryPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  businessName?: unknown;
  serviceType?: unknown;
  description?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s()-]{6,20}$/;

export async function POST(req: NextRequest) {
  let body: InquiryPayload;
  try {
    body = (await req.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const businessName =
    typeof body.businessName === "string" ? body.businessName.trim() : "";
  const serviceType =
    typeof body.serviceType === "string" ? body.serviceType.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!PHONE_REGEX.test(phone)) {
    fieldErrors.phone = "Please enter a valid phone or WhatsApp number.";
  }
  if (
    !SERVICE_DROPDOWN_OPTIONS.includes(
      serviceType as (typeof SERVICE_DROPDOWN_OPTIONS)[number]
    )
  ) {
    fieldErrors.serviceType = "Please select a valid service type.";
  }
  if (description.length < 10 || description.length > 4000) {
    fieldErrors.description =
      "Please share at least 10 characters describing your project idea or requirements.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const referenceId = `NG-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const record = {
    referenceId,
    submittedAt: new Date().toISOString(),
    fullName,
    email,
    phone,
    businessName: businessName || null,
    serviceType,
    description,
  };

  try {
    const dataDir = path.join(process.cwd(), "data");
    await fs.mkdir(dataDir, { recursive: true });
    await fs.appendFile(
      path.join(dataDir, "inquiries.jsonl"),
      JSON.stringify(record) + "\n",
      "utf8"
    );

    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
    }
  } catch (err) {
    console.error("Failed to persist inquiry:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not record your inquiry right now. Please contact us directly via WhatsApp or Email.",
      },
      { status: 500 }
    );
  }

  const whatsappSummary = [
    `Hello NEWGENESIS (Babudi), I just submitted an inquiry (${referenceId}):`,
    `Name: ${fullName}`,
    businessName ? `Business: ${businessName}` : null,
    `Service: ${serviceType}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Project: ${description}`,
  ]
    .filter(Boolean)
    .join("\n");

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      submittedAt: record.submittedAt,
      whatsappUrl: buildWhatsAppUrl(whatsappSummary),
    },
    { status: 201 }
  );
}
