// app/api/revalidate/route.ts
import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

export async function GET(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");
  const tag = request.nextUrl.searchParams.get("tag");

  // 1. Validasi Secret
  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  // 2. Validasi Tag agar dipastikan string (menghindari null)
  if (!tag || typeof tag !== "string") {
    return NextResponse.json({ message: "Tag is required" }, { status: 400 });
  }

  try {
    // 3. Memanggil revalidateTag dengan penegasan tipe data
    revalidateTag(tag, "max");

    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch (err) {
    return NextResponse.json(
      { message: "Error revalidating" },
      { status: 500 },
    );
  }
}
