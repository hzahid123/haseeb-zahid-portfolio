import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { getContent, saveContent } from "@/lib/store";
import type { SiteContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await getContent());
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as SiteContent | null;
  if (!body || !Array.isArray(body.services) || !Array.isArray(body.projects) || !Array.isArray(body.posts)) {
    return NextResponse.json({ error: "Invalid content." }, { status: 400 });
  }
  try {
    await saveContent(body);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Save failed." }, { status: 500 });
  }
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/services");
  revalidatePath("/portfolio");
  return NextResponse.json({ ok: true });
}
