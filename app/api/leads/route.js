
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    const name =
      typeof body.name === "string" ? body.name.trim() : "";
    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";
    const service =
      typeof body.service === "string" ? body.service.trim() : "";
    const budget =
      typeof body.budget === "string"
        ? body.budget.trim()
        : "Not specified";
    const details =
      typeof body.details === "string" ? body.details.trim() : "";

    if (!name || !email || !service) {
      return NextResponse.json(
        { success: false, message: "Name, email, and service are required." },
        { status: 400 }
      );
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      service.length > 100 ||
      budget.length > 100 ||
      details.length > 2000
    ) {
      return NextResponse.json(
        { success: false, message: "One or more fields are too long." },
        { status: 400 }
      );
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!validEmail) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("Supabase environment variables are missing.");
      return NextResponse.json(
        { success: false, message: "Server configuration error." },
        { status: 500 }
      );
    }

    const response = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/rest/v1/leads`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name,
          email,
          service,
          budget: budget || "Not specified",
          details,
        }),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Supabase insert failed:", response.status, errorText);

      return NextResponse.json(
        { success: false, message: "Unable to save your inquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been saved successfully!",
    });
  } catch (error) {
    console.error("Lead submission error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to process your inquiry." },
      { status: 500 }
    );
  }
}
