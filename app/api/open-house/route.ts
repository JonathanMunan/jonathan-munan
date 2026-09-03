import { NextResponse } from "next/server";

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
    return NextResponse.json({ message: "Thanks for stopping by!" });
  }

  if (!values.firstName || !emailPattern.test(values.email)) {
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

  const details = [
    values.property ? `Property: ${values.property}` : null,
    values.situation ? `Situation: ${values.situation}` : null,
  ]
    .filter(Boolean)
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
        type: "Visited Open House",
        message: `Signed in at an open house.\n${details}`,
        person: {
          firstName: values.firstName || undefined,
          lastName: values.lastName || undefined,
          emails: [{ value: values.email }],
          phones: values.phone ? [{ value: values.phone }] : undefined,
          tags: ["Open House", "Buyer"],
        },
      }),
    });

    if (!response.ok) {
      console.error(
        "Follow Up Boss rejected open house sign-in",
        response.status,
        await response.text(),
      );

      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      message: "You're signed in. Thanks for stopping by!",
    });
  } catch (error) {
    console.error("Failed to reach Follow Up Boss", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
