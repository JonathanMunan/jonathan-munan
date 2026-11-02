import { NextResponse } from "next/server";
import { Resend } from "resend";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const detailLabels: Record<string, string> = {
  address: "Address",
  propertyType: "Property type",
  bedrooms: "Bedrooms",
  availability: "Availability",
  service: "Interested in",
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
    return NextResponse.json({ message: "Thanks, your request is in." });
  }

  if (!values.firstName || !values.address || !emailPattern.test(values.email ?? "")) {
    return NextResponse.json(
      { error: "Please enter your name, a valid email and the property address." },
      { status: 400 },
    );
  }

  const fubKey = process.env.FUB_API_KEY;

  if (!fubKey) {
    return NextResponse.json(
      { error: "Something went wrong on my end. Please email hello@jonathanmunan.com directly." },
      { status: 500 },
    );
  }

  const details = Object.entries(detailLabels)
    .filter(([key]) => values[key])
    .map(([key, label]) => `${label}: ${values[key]}`)
    .join("\n");

  try {
    const response = await fetch("https://api.followupboss.com/v1/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(`${fubKey}:`).toString("base64")}`,
      },
      body: JSON.stringify({
        source: "jonathanmunan.com",
        system: "Website",
        type: "Inquiry",
        message: `Requested a rent estimate.\n${details}`,
        person: {
          firstName: values.firstName,
          lastName: values.lastName || undefined,
          emails: [{ value: values.email }],
          phones: values.phone ? [{ value: values.phone }] : undefined,
          addresses: [{ street: values.address, city: "Calgary" }],
          tags: ["Landlord", "Rent Estimate"],
        },
      }),
    });

    if (!response.ok) {
      console.error(
        "Follow Up Boss rejected rent estimate request",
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

  // Landlords are investors too, so they get the same direct heads up. Best
  // effort only; the lead is already safe in Follow Up Boss.
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (resendKey && to && from) {
    try {
      const name = [values.firstName, values.lastName].filter(Boolean).join(" ");
      const resend = new Resend(resendKey);

      await resend.emails.send({
        from,
        to,
        subject: `Rent estimate request: ${values.address}`,
        text: `${name} (${values.email}${values.phone ? `, ${values.phone}` : ""}) wants a rent estimate.\n\n${details}\n\nThey are in Follow Up Boss tagged "Landlord".`,
        replyTo: values.email,
      });
    } catch (error) {
      console.error("Failed to send rent estimate notification email", error);
    }
  }

  return NextResponse.json({
    message: "Thanks, your request is in. Expect my rent estimate within one to two business days.",
  });
}
