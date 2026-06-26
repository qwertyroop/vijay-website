import { NextResponse } from "next/server";

import { KIT_FORM_ACTION } from "@/lib/kit";

export async function POST(request: Request) {
  try {
    const { email_address: emailAddress } = await request.json();

    if (
      typeof emailAddress !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress.trim())
    ) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const body = new FormData();
    body.append("email_address", emailAddress.trim());

    const response = await fetch(KIT_FORM_ACTION, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body,
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Subscription request failed." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Subscription request failed." },
      { status: 500 }
    );
  }
}
