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

  const email = typeof payload.email === "string" ? payload.email.trim().slice(0, 254) : "";
  const firstName =
    typeof payload.firstName === "string" ? payload.firstName.trim() : "";
  const company =
    typeof payload.company === "string" ? payload.company.trim() : "";

  if (company) {
    return NextResponse.json({ message: "Your guide is ready below." });
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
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
        type: "Registration",
        message: "Downloaded the Calgary Buyer's Guide",
        person: {
          firstName: firstName || undefined,
          emails: [{ value: email }],
          tags: ["Buyer Guide", "Buyer"],
        },
      }),
    });

    if (!response.ok) {
      console.error(
        "Follow Up Boss rejected buyer guide signup",
        response.status,
        await response.text(),
      );

      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({ message: "Your guide is ready below." });
  } catch (error) {
    console.error("Failed to reach Follow Up Boss", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
