import { NextResponse } from "next/server";
import { Resend } from "resend";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ANSWER_LABELS: Record<string, string> = {
  propertyType: "Property type",
  experience: "Experience",
  budget: "Budget",
  priority: "Priority",
  timeline: "Timeline",
  listing: "Listing to analyze",
  plan: "Plan for it",
  notes: "Notes",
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

  const values = Object.fromEntries(
    Object.entries(payload).map(([key, value]) => [
      key,
      typeof value === "string" ? value.trim().slice(0, 2000) : "",
    ]),
  ) as Record<string, string>;

  if (values.company) {
    return NextResponse.json({ message: "Thanks, I'm on it." });
  }

  if (!values.firstName || !emailPattern.test(values.email ?? "")) {
    return NextResponse.json(
      { error: "Please enter your name and a valid email." },
      { status: 400 },
    );
  }

  const apiKey = process.env.FUB_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Something went wrong on my end. Please email hello@jonathanmunan.com directly." },
      { status: 500 },
    );
  }

  // The homepage deal check sends a listing instead of quiz answers.
  const isDealCheck = Boolean(values.listing);
  const summary = isDealCheck
    ? "Requested a deal check on a listing."
    : "Completed the investor questionnaire.";

  const details = Object.entries(ANSWER_LABELS)
    .filter(([key]) => values[key])
    .map(([key, label]) => `${label}: ${values[key]}`)
    .join("\n");

  try {
    const response = await fetch("https://api.followupboss.com/v1/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(`${apiKey}:`).toString("base64")}`,
      },
      body: JSON.stringify({
        source: "jonathanmunan.com",
        system: "Website",
        type: "Inquiry",
        message: `${summary}\n${details}`,
        person: {
          firstName: values.firstName || undefined,
          emails: [{ value: values.email }],
          phones: values.phone ? [{ value: values.phone }] : undefined,
          tags: ["Investor", isDealCheck ? "Deal Check" : "Investor Quiz"],
        },
      }),
    });

    if (!response.ok) {
      console.error(
        "Follow Up Boss rejected investor questionnaire",
        response.status,
        await response.text(),
      );

      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Failed to reach Follow Up Boss", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }

  // Investor leads are worth a direct heads up. Best effort only; the lead is
  // already safe in Follow Up Boss.
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (resendKey && to && from) {
    try {
      const resend = new Resend(resendKey);

      await resend.emails.send({
        from,
        to,
        subject: `${isDealCheck ? "Deal check" : "Investor lead"}: ${values.firstName}`,
        text: `${values.firstName} (${values.email}${values.phone ? `, ${values.phone}` : ""}) ${isDealCheck ? "wants a deal check on a listing" : "completed the investor questionnaire"}.\n\n${details}\n\nThey are in Follow Up Boss tagged "Investor".`,
        replyTo: values.email,
      });
    } catch (error) {
      console.error("Failed to send investor notification email", error);
    }
  }

  return NextResponse.json({ message: "Thanks, I'm on it." });
}
