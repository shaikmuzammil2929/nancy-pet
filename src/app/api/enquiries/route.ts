import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Simple in-memory rate limit per IP (max 6 submissions per 10 minutes)
const ipRateMap = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    const now = Date.now();
    const record = ipRateMap.get(ip);

    if (record && record.resetAt > now) {
      if (record.count >= 6) {
        return NextResponse.json(
          { error: "Too many enquiries. Please try again in a few minutes." },
          { status: 429 }
        );
      }
      record.count += 1;
    } else {
      ipRateMap.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    }

    const body = await request.json();
    const customer_name = String(body.customer_name || body.name || "").trim();
    const mobile_number = String(body.mobile_number || body.phone || "").trim();
    const pet_type = String(body.pet_type || body.petType || "Dog").trim();
    const pet_breed = String(body.pet_breed || body.petBreed || "").trim();
    const interested_service = String(
      body.interested_service || body.service || "General Enquiry"
    ).trim();
    const message = String(body.message || "").trim();

    if (customer_name.length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid name." },
        { status: 400 }
      );
    }

    const digits = mobile_number.replace(/[^0-9]/g, "");
    if (digits.length < 8 || digits.length > 15) {
      return NextResponse.json(
        { error: "Please enter a valid mobile number." },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("enquiries")
      .insert({
        customer_name,
        mobile_number,
        pet_type,
        pet_breed,
        interested_service,
        message,
        status: "New",
      })
      .select("id, created_at")
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message || "Failed to save enquiry." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, enquiry: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Invalid request." },
      { status: 400 }
    );
  }
}
