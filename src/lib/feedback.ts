import { getDb } from "@/db";
import { serviceFeedback, serviceViews } from "@/db/schema";
import { and, desc, eq, isNotNull, sql } from "drizzle-orm";

let ready: Promise<void> | null = null;

// Makes sure tables exist even on a fresh database (idempotent).
export function ensureTables(): Promise<void> {
  if (!ready) {
    ready = (async () => {
      const db = getDb();
      await db.execute(sql`
        create table if not exists service_feedback (
          id serial primary key,
          slug text not null,
          helpful boolean not null,
          comment text,
          created_at timestamptz not null default now()
        )`);
      await db.execute(sql`
        create table if not exists service_views (
          slug text primary key,
          views integer not null default 0
        )`);
    })().catch((err) => {
      ready = null;
      throw err;
    });
  }
  return ready;
}

export async function recordView(slug: string) {
  await ensureTables();
  const db = getDb();
  await db
    .insert(serviceViews)
    .values({ slug, views: 1 })
    .onConflictDoUpdate({ target: serviceViews.slug, set: { views: sql`${serviceViews.views} + 1` } });
}

export async function getFeedbackStats(slug: string) {
  await ensureTables();
  const db = getDb();
  const [row] = await db
    .select({
      yes: sql<number>`count(*) filter (where ${serviceFeedback.helpful})::int`,
      no: sql<number>`count(*) filter (where not ${serviceFeedback.helpful})::int`,
    })
    .from(serviceFeedback)
    .where(eq(serviceFeedback.slug, slug));
  const [v] = await db.select().from(serviceViews).where(eq(serviceViews.slug, slug));
  const comments = await db
    .select({ id: serviceFeedback.id, comment: serviceFeedback.comment, createdAt: serviceFeedback.createdAt })
    .from(serviceFeedback)
    .where(and(eq(serviceFeedback.slug, slug), isNotNull(serviceFeedback.comment)))
    .orderBy(desc(serviceFeedback.createdAt))
    .limit(5);
  return {
    yes: row?.yes ?? 0,
    no: row?.no ?? 0,
    views: v?.views ?? 0,
    comments: comments
      .filter((c) => c.comment && c.comment.trim())
      .map((c) => ({ id: c.id, comment: c.comment as string, createdAt: c.createdAt.toISOString() })),
  };
}

export async function addFeedback(slug: string, helpful: boolean, comment?: string) {
  await ensureTables();
  const db = getDb();
  await db.insert(serviceFeedback).values({ slug, helpful, comment: comment?.trim() || null });
}
