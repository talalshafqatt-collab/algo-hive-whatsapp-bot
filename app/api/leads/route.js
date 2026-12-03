
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    const { name, email, service, budget, details } = body;

    if (!name || !email || !service) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, email, and service are required.",
        },
        { status: 400 }
      );
    }

    const validEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!validEmail) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    const lead = {
      id: crypto.randomUUID(),
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      service: String(service).trim(),
      budget: budget ? String(budget).trim() : "Not specified",
      details: details ? String(details).trim() : "",
      createdAt: new Date().toISOString(),
    };

    console.log("New Algo Hive lead:", lead);

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been received!",
      leadId: lead.id,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Unable to process your inquiry." },
      { status: 500 }
    );
  }
}
