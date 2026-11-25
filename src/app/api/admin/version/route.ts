import { GameDataRepo } from "@/app/lib/GameDataRepo";
import { GameVersion } from "@/app/lib/GameVersion";
import { Version } from "@/app/lib/Version";
import { NextResponse } from "next/server";

import { z } from "zod";

const CreateVersionRequestSchema = z.object({
  game: z.string(),
  major: z.boolean().default(false),
  baseVersion: z.string().optional()
});
type CreateVersionRequest = z.infer<typeof CreateVersionRequestSchema>;

export async function POST(request: Request) {
  const json = await request.json();
  const { game, major, baseVersion } = CreateVersionRequestSchema.parse(json);

  const repo = GameDataRepo.getInstance();
  // && should just work but JS sucks
  const maybeBase = baseVersion != undefined ? Version.fromString(baseVersion) : undefined
  const done = await repo.makeNextVersion(game, major, maybeBase);

  return NextResponse.json({
    files: done,
  });
}
