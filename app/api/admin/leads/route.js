
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  verifyAdminToken,
} from "../../../../lib/admin-auth";

export const runtime = "nodejs";

export async function GET() {
  try {
    // Verify the admin session first
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE)?.value;

    if (!verifyAdminToken(token)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Read Supabase credentials on the server only
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { success: false, message: "Database is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/rest/v1/leads?select=id,name,email,service,budget,details,created_at,status&order=created_at.desc`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error("Supabase leads error:", await response.text());

      return NextResponse.json(
        { success: false, message: "Could not load leads." },
        { status: 500 }
      );
    }

    const leads = await response.json();

    return NextResponse.json({
      success: true,
      leads,
    });
  } catch (error) {
    console.error("Admin leads API error:", error);

    return NextResponse.json(
      { success: false, message: "Server error." },
      { status: 500 }
    );
  }
}
