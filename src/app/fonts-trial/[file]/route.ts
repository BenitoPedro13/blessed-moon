import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Serves personal-use font demos from the gitignored `fonts-trial/` folder to
 * the /system type lab, in development only (TASK-illuminated-foundations.md).
 * Demo licences allow personal evaluation, not publishing: in a production
 * build this route always 404s, and the folder is never committed, so a demo
 * can't reach the deployed site by accident.
 */
const TYPES: Record<string, string> = {
  ".otf": "font/otf",
  ".ttf": "font/ttf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  const { file } = await params;
  const name = path.basename(decodeURIComponent(file));
  const type = TYPES[path.extname(name).toLowerCase()];
  if (!type) return new Response(null, { status: 404 });
  try {
    const data = await readFile(path.join(process.cwd(), "fonts-trial", name));
    return new Response(data, { headers: { "Content-Type": type, "Cache-Control": "no-store" } });
  } catch {
    return new Response(null, { status: 404 });
  }
}
