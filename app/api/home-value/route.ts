import { NextResponse } from "next/server";
import { Resend } from "resend";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    return NextResponse.json({
      message: "Thanks! Your valuation request is in.",
    });
  }

  const required = ["firstName", "email", "address"];
  if (required.some((field) => !values[field])) {
    return NextResponse.json(
      { error: "Please complete all required fields." },
      { status: 400 },
    );
  }

  if (!emailPattern.test(values.email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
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

  const details = [
    `Address: ${values.address}`,
    values.propertyType ? `Property type: ${values.propertyType}` : null,
    values.timeframe ? `Timeframe: ${values.timeframe}` : null,
  ]
    .filter(Boolean)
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
        type: "Seller Inquiry",
        message: `Requested a free home valuation.\n${details}`,
        person: {
          firstName: values.firstName || undefined,
          lastName: values.lastName || undefined,
          emails: [{ value: values.email }],
          phones: values.phone ? [{ value: values.phone }] : undefined,
          addresses: values.address
            ? [{ street: values.address, city: "Calgary" }]
            : undefined,
          tags: ["Valuation Request", "Seller"],
        },
      }),
    });

    if (!response.ok) {
      console.error(
        "Follow Up Boss rejected valuation request",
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

  // Hot lead: also notify Jonathan by email. Best-effort only; the lead is
  // already safe in Follow Up Boss.
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (resendKey && to && from) {
    try {
      const name = [values.firstName, values.lastName]
        .filter(Boolean)
        .join(" ");
      const resend = new Resend(resendKey);

      await resend.emails.send({
        from,
        to,
        subject: `Home valuation request: ${values.address}`,
        text: `${name} (${values.email}${values.phone ? `, ${values.phone}` : ""}) requested a home valuation.\n\n${details}\n\nThey are in Follow Up Boss tagged "Valuation Request".`,
        replyTo: values.email,
      });
    } catch (error) {
      console.error("Failed to send valuation notification email", error);
    }
  }

  return NextResponse.json({
    message:
      "Thanks! Your valuation request is in. Expect my analysis within one to two business days.",
  });
}
