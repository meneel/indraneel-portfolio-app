import { readFileSync } from "node:fs";
import path from "node:path";

const source = path.join(process.cwd(), "src/app/home.html");
let snapshot: string | undefined;

export function readHomeMarkup(): string {
  // Edits to the standalone HTML don’t invalidate Next’s module cache in dev.
  if (process.env.NODE_ENV === "development") return readFileSync(source, "utf8");
  return (snapshot ??= readFileSync(source, "utf8"));
}
