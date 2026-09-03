import { NextResponse } from "next/server";
import { Resend } from "resend";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldLabels: Record<string, string> = {
  inquiryType: "Inquiry Type",
  firstName: "First Name",
  lastName: "Last Name",
  email: "Email",
  phone: "Phone",
  message: "Message",
  priceRange: "Price Range",
  desiredLocation: "Desired Location",
  address: "Address",
};

const requiredFieldsByInquiry: Record<string, string[]> = {
  Contact: ["firstName", "lastName", "email", "phone", "message"],
  Buying: [
    "firstName",
    "lastName",
    "email",
    "phone",
    "priceRange",
    "desiredLocation",
  ],
  Selling: ["firstName", "lastName", "email", "phone", "address"],
};

export async function POST(request: Request) {
  let payload: Record<string, unknown>;

  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Please submit the form again." },
      { status: 400 },
    );
  }

  const values = normalizePayload(payload);

  if (values.company) {
    return NextResponse.json({
      message: "Thanks, your message has been sent.",
    });
  }

  const inquiryType = values.inquiryType || "Contact";
  const requiredFields =
    requiredFieldsByInquiry[inquiryType] ?? requiredFieldsByInquiry.Contact;
  const missingFields = requiredFields.filter((field) => !values[field]);

  if (missingFields.length > 0) {
    return NextResponse.json(
      { error: "Please complete all required fields." },
      { status: 400 },
    );
  }

  if (!emailPattern.test(values.email ?? "")) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return NextResponse.json(
      { error: "Something went wrong on my end. Please email hello@jonathanmunan.com directly." },
      { status: 500 },
    );
  }

  const name = [values.firstName, values.lastName].filter(Boolean).join(" ");
  const submittedFields = Object.entries(fieldLabels)
    .filter(([key]) => key !== "company" && values[key])
    .map(([key, label]) => ({ label, value: values[key] }));

  const text = submittedFields
    .map(({ label, value }) => `${label}: ${value}`)
    .join("\n");
  const html = `
    <div>
      <h2>New website inquiry</h2>
      <dl>
        ${submittedFields
          .map(
            ({ label, value }) =>
              `<dt><strong>${escapeHtml(label)}</strong></dt><dd>${escapeHtml(
                value,
              ).replace(/\n/g, "<br />")}</dd>`,
          )
          .join("")}
      </dl>
    </div>
  `;

  try {
    const resend = new Resend(apiKey);

    await resend.emails.send({
      from,
      to,
      subject: `New website inquiry from ${name}`,
      text,
      html,
      replyTo: values.email,
    });

    return NextResponse.json({
      message:
        "Thanks, your message is in. I reply personally, usually within a few hours during the day.",
    });
  } catch (error) {
    console.error("Failed to send contact email", error);

    return NextResponse.json(
      { error: "We could not send your message right now. Please try again." },
      { status: 500 },
    );
  }
}

function normalizePayload(payload: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(payload).map(([key, value]) => [
      key,
      typeof value === "string" ? value.trim().slice(0, 2000) : "",
    ]),
  );
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
