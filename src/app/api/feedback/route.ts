import { getService } from "@/data";
import { addFeedback, getFeedbackStats } from "@/lib/feedback";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!getService(slug)) return Response.json({ error: "Unknown service" }, { status: 404 });
  return Response.json(await getFeedbackStats(slug));
}

export async function POST(request: Request) {
  let body: { slug?: unknown; helpful?: unknown; comment?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const slug = typeof body.slug === "string" ? body.slug : "";
  if (!getService(slug)) return Response.json({ error: "Unknown service" }, { status: 404 });
  if (typeof body.helpful !== "boolean") {
    return Response.json({ error: "'helpful' must be a boolean" }, { status: 400 });
  }
  const comment = typeof body.comment === "string" ? body.comment.slice(0, 500) : undefined;
  await addFeedback(slug, body.helpful, comment);
  return Response.json(await getFeedbackStats(slug), { status: 201 });
}
