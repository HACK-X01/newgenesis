import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { SERVICE_DROPDOWN_OPTIONS } from "@/data/agency";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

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

function generateReferenceId(): string {
  const bytes = new Uint8Array(3);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
  return `NG-${hex}`;
}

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
    fieldErrors.fullName =
      "Please enter your full name (at least 2 characters).";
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

  const referenceId = generateReferenceId();
  const submittedAt = new Date().toISOString();

  try {
    const { env } = await getCloudflareContext({ async: true });

    if (!env?.DB) {
      console.error("Cloudflare D1 binding `DB` is not configured.");
      return NextResponse.json(
        {
          ok: false,
          error:
            "Database service is not configured in this environment. Please contact us directly via WhatsApp or Email.",
        },
        { status: 500 }
      );
    }

    await env.DB.prepare(
      `INSERT INTO inquiries (
        reference_id,
        submitted_at,
        full_name,
        email,
        phone,
        business_name,
        service_type,
        description,
        status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        referenceId,
        submittedAt,
        fullName,
        email,
        phone,
        businessName || null,
        serviceType,
        description,
        "new"
      )
      .run();

    const envRecord = env as unknown as Record<string, unknown>;
    const webhookUrl =
      typeof envRecord.INQUIRY_WEBHOOK_URL === "string"
        ? envRecord.INQUIRY_WEBHOOK_URL
        : process.env.INQUIRY_WEBHOOK_URL;

    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          submittedAt,
          fullName,
          email,
          phone,
          businessName: businessName || null,
          serviceType,
          description,
          status: "new",
        }),
      });
    }
  } catch (err) {
    console.error("Failed to persist inquiry to D1:", err);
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
    `Hello ${SITE_CONFIG.brandName} (${SITE_CONFIG.contactPerson}), I just submitted an inquiry (${referenceId}):`,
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
      submittedAt,
      whatsappUrl: buildWhatsAppUrl(whatsappSummary),
    },
    { status: 201 }
  );
}
