import { readdir } from "node:fs/promises";
import path from "node:path";

import { GildedFrame } from "@/components/ornament";

const FONT_FILE = /\.(otf|ttf|woff2?)$/i;

const DEMOS = [
  { name: "Dreams Mount (Alit Design)", url: "https://www.1001fonts.com/dreams-mount-font.html", note: "Nouveau decorative; free personal-use demo; full licence ~US$24 on MyFonts." },
  { name: "NEWMOON DEMO", url: "https://www.fontspace.com/newmoon-font-f105112", note: "Star-countered caps; personal use only, limited glyphs." },
  { name: "Regalia Monarch Art Nouveau", url: "https://www.fontspace.com/regalia-monarch-art-nouveau-font-f160611", note: "Personal use only. Not the same Regalia as the one in the refs." },
];

async function trialFiles() {
  if (process.env.NODE_ENV !== "development") return null;
  try {
    return (await readdir(path.join(process.cwd(), "fonts-trial"))).filter((f) => FONT_FILE.test(f)).sort();
  } catch {
    return [];
  }
}

/**
 * Paid-font trial lab (TASK-illuminated-foundations.md). Sets the headline in
 * every demo font Benito drops into the gitignored `fonts-trial/` folder,
 * served by the dev-only `/fonts-trial/[file]` route. In production it shows
 * only where to get the demos, because their licences don't allow publishing.
 */
export async function FontTrialLab() {
  const files = await trialFiles();
  return (
    <GildedFrame as="section" crest>
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="font-caps text-[11.5px] tracking-[0.18em] text-primary uppercase">Type · paid-font trials</p>
          <h2 className="font-display text-3xl font-light">Try the licensed faces before buying</h2>
          <p className="max-w-prose text-[13.5px] leading-relaxed text-muted-foreground">
            Download a personal-use demo, put the font file in <code className="font-mono text-[12px] text-foreground/80">fonts-trial/</code> at
            the repo root and reload <code className="font-mono text-[12px] text-foreground/80">pnpm dev</code>. Demo files stay out of git and out of every build.
          </p>
        </div>

        {files === null && <p className="text-[13px] text-muted-foreground">Specimens render in development only.</p>}
        {files?.length === 0 && <p className="text-[13px] text-muted-foreground">No demo files in <code className="font-mono">fonts-trial/</code> yet.</p>}
        {files && files.length > 0 && (
          <ul className="space-y-6">
            {files.map((file, i) => {
              const family = `trial-${i}`;
              return (
                <li key={file} className="space-y-2 border-t border-border/60 pt-5">
                  <style>{`@font-face{font-family:"${family}";src:url("/fonts-trial/${encodeURIComponent(file)}");font-display:swap}`}</style>
                  <p className="font-mono text-[10.5px] text-muted-foreground">{file}</p>
                  <p className="text-5xl leading-tight text-foreground sm:text-6xl" style={{ fontFamily: `"${family}", serif` }}>
                    Art, engineered <span className="text-primary">for the web.</span>
                  </p>
                  <p className="text-2xl tracking-[0.2em] text-primary" style={{ fontFamily: `"${family}", serif` }}>BLESSED MOON · I II III IV</p>
                </li>
              );
            })}
          </ul>
        )}

        <ul className="grid gap-3 sm:grid-cols-3">
          {DEMOS.map((d) => (
            <li key={d.name} className="border border-border/60 p-4 text-[12.5px] leading-relaxed">
              <a href={d.url} target="_blank" rel="noreferrer" className="font-display text-lg text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">
                {d.name}
              </a>
              <p className="mt-1 text-muted-foreground">{d.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </GildedFrame>
  );
}
