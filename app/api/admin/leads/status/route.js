
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  verifyAdminToken,
} from "../../../../../lib/admin-auth";

export const runtime = "nodejs";

const allowedStatuses = [
  "New",
  "Contacted",
  "In Progress",
  "Converted",
  "Rejected",
];

export async function PATCH(request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE)?.value;

    if (!verifyAdminToken(token)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { id, status } = body;

    if (
      typeof id !== "string" ||
      !allowedStatuses.includes(status)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid lead or status." },
        { status: 400 }
      );
    }

    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;

    const response = await fetch(
      `${url.replace(/\/$/, "")}/rest/v1/leads?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({ status }),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error("Status update failed:", await response.text());

      return NextResponse.json(
        { success: false, message: "Could not update lead status." },
        { status: 500 }
      );
    }

    const updated = await response.json();

    if (!updated.length) {
      return NextResponse.json(
        { success: false, message: "Lead not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      lead: updated[0],
    });
  } catch (error) {
    console.error("Lead status API error:", error);

    return NextResponse.json(
      { success: false, message: "Server error." },
      { status: 500 }
    );
  }
}
