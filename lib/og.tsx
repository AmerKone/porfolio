import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

async function font(pkg: string, file: string) {
  return readFile(join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));
}

/** A petit-bleu card: big title, one line, a red cancel, and the tube motif. */
export async function ogCard({ title, line, number }: { title: string; line: string; number: string }) {
  const [zilla, courier] = await Promise.all([
    font("zilla-slab", "zilla-slab-latin-700-normal.woff"),
    font("courier-prime", "courier-prime-latin-700-normal.woff"),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#cfdae6", padding: 48, fontFamily: "Zilla Slab" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#e6edf4", border: "2px solid #9fb0c4", padding: "48px 56px", position: "relative" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, lineHeight: 0.95, color: "#13213a", letterSpacing: -2, maxWidth: 860 }}>{title}</div>
            <div style={{ fontSize: 34, lineHeight: 1.3, color: "#13213a", marginTop: 26, maxWidth: 820 }}>{line}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} style={{ display: "flex", alignItems: "center" }}>
                <div style={{ width: 34, height: 34, borderRadius: 34, border: "4px solid #13213a", background: "#e6edf4" }} />
                {i < 3 && (
                  <div style={{ width: 120, height: 16, background: "#13213a", display: "flex", alignItems: "center" }}>
                    <div style={{ width: 120, height: 6, background: "#e6edf4" }} />
                  </div>
                )}
              </div>
            ))}
            <div style={{ marginLeft: 36, fontFamily: "Courier Prime", fontSize: 26, color: "#4d5d74" }}>{`AMEURKAOUANE.COM · N° ${number}`}</div>
          </div>
          <div style={{ position: "absolute", right: 48, top: 44, width: 150, height: 150, borderRadius: 150, border: "5px solid #c8361f", color: "#c8361f", display: "flex", alignItems: "center", justifyContent: "center", transform: "rotate(-12deg)", fontFamily: "Courier Prime", fontSize: 26 }}>
            PARIS
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Zilla Slab", data: zilla, weight: 700, style: "normal" },
        { name: "Courier Prime", data: courier, weight: 700, style: "normal" },
      ],
    },
  );
}
