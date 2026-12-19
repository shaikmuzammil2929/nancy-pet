import { NextResponse, type NextRequest } from "next/server";
import crypto from "crypto";
import { requireServerAdmin } from "@/lib/supabase/adminAuth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const admin = await requireServerAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { public_id, secure_url, force } = await request.json();
    if (!public_id) {
      return NextResponse.json(
        { error: "public_id is required" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    // Prevent accidental deletion if asset is still referenced unless force=true
    if (!force && secure_url) {
      const [{ count: svcCount }, { count: galCount }, { count: pkgCount }] =
        await Promise.all([
          supabase
            .from("services")
            .select("id", { count: "exact", head: true })
            .eq("image_url", secure_url),
          supabase
            .from("gallery_items")
            .select("id", { count: "exact", head: true })
            .or(
              `url.eq.${secure_url},before_url.eq.${secure_url},after_url.eq.${secure_url}`
            ),
          supabase
            .from("packages")
            .select("id", { count: "exact", head: true })
            .eq("image_url", secure_url),
        ]);

      const totalRefs = (svcCount || 0) + (galCount || 0) + (pkgCount || 0);
      if (totalRefs > 0) {
        return NextResponse.json(
          {
            error: `Asset is currently used in ${totalRefs} active item(s). Replace it there first before deleting.`,
          },
          { status: 409 }
        );
      }
    }

    const cloudName =
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "na3x887f";
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (apiKey && apiSecret) {
      const timestamp = Math.round(Date.now() / 1000);
      const signature = crypto
        .createHash("sha1")
        .update(`public_id=${public_id}&timestamp=${timestamp}${apiSecret}`)
        .digest("hex");

      const form = new FormData();
      form.append("public_id", public_id);
      form.append("timestamp", String(timestamp));
      form.append("api_key", apiKey);
      form.append("signature", signature);

      await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
        {
          method: "POST",
          body: form,
        }
      );
    }

    const { error } = await supabase
      .from("media_assets")
      .delete()
      .eq("public_id", public_id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
