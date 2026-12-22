import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getDashboardPath, type UserRole } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "ای میل اور پاس ورڈ درج کرنا ضروری ہے" },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      return NextResponse.json(
        { error: "ای میل یا پاس ورڈ غلط ہے" },
        { status: 401 }
      );
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role, is_active")
      .eq("id", data.user.id)
      .single();

    if (!profile || !profile.is_active) {
      await supabase.auth.signOut();
      return NextResponse.json(
        { error: "آپ کا اکاؤنٹ غیر فعال ہے۔ انتظامیہ سے رابطہ کریں۔" },
        { status: 403 }
      );
    }

    return NextResponse.json({
      redirectTo: getDashboardPath(profile.role as UserRole),
    });
  } catch {
    return NextResponse.json(
      { error: "لاگ ان کے دوران تکنیکی خرابی پیش آئی" },
      { status: 500 }
    );
  }
}
