"use client";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatePresence, m } from "motion/react";
import { hero, type Lang, type MapNode, type TubeMap } from "@/content/site";
import { t } from "@/lib/i18n";
import { byId, edgePath, labelLayout, radius } from "@/lib/tube";
import { nowInParis } from "./useParisTime";

/* One run: the question is dropped off, the orchestrator routes it, the
   capsule splits and the branches run in parallel at their own pace, then
   every capsule lands at the answer. Each arrival stamps its bureau and
   prints a line on the trace receipt. */

type Stamp = { id: string; time: string; run: number };
type Line = { key: string; time: string; id: string; text: string; seeded?: boolean };

const TRAVEL = 1050; // ms per tube
const DWELL = 650; // ms a capsule rests in a bureau
const STAGGER = 260; // ms between parallel branches
const REST = 2600; // ms the finished run stays on screen
const RECEIPT_LINES = 5;
const arrive = (x: number) => 1 - Math.pow(1 - x, 3.4); // sharp dispatch, soft arrival
const tilt = (id: string) => ((id.charCodeAt(0) * 7 + id.length * 13) % 9) * 1.7 - 6.8;
const ids = { h: "h", v: "v" } as const;

export default function HeroNetwork({ lang }: { lang: Lang }) {
  const [layout, setLayout] = useState<"h" | "v" | null>(null);
  const [reduced, setReduced] = useState(false);
  const [stamps, setStamps] = useState<Stamp[]>([]);
  const [lines, setLines] = useState<Line[]>([]);
  const [targets, setTargets] = useState<string[]>([]);
  const [arrived, setArrived] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const selectedRef = useRef<string | null>(null);
  const svgs = { h: useRef<SVGSVGElement>(null), v: useRef<SVGSVGElement>(null) };
  selectedRef.current = selected;

  const nodeText = (id: string, branches?: string[]) => {
    const n = hero.desktop.nodes.find((x) => x.id === id)!;
    const note = t(n.note, lang);
    if (id === "orch" && branches) {
      const names = branches.map((b) => t(hero.mobile.nodes.find((x) => x.id === b)!.label, lang));
      return `${t(n.label, lang)} ${note} ${names.join(" + ")}`;
    }
    return `${t(n.label, lang)} · ${note}`;
  };

  useEffect(() => {
    const small = matchMedia("(max-width: 640px)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setLayout(small.matches ? "v" : "h");
      setReduced(calm.matches);
    };
    sync();
    small.addEventListener("change", sync);
    calm.addEventListener("change", sync);
    return () => {
      small.removeEventListener("change", sync);
      calm.removeEventListener("change", sync);
    };
  }, []);

  // Reduced motion: no capsules; one complete run is already stamped and printed.
  useEffect(() => {
    if (!layout || !reduced) return;
    const time = nowInParis().hms;
    // the settled run is five lines, so it fits the receipt whole: drop-off, route, two branches, answer
    const all = ["rag", "sql"];
    setStamps(hero.desktop.nodes.map((n) => ({ id: n.id, time, run: 0 })));
    setLines(["user", "orch", ...all, "ans"].map((id) => ({ key: id, time, id, text: nodeText(id, id === "orch" ? all : undefined) })).slice(-RECEIPT_LINES));
    setTargets([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layout, reduced, lang]);

  useEffect(() => {
    if (!layout || reduced) return;
    const svg = svgs[layout].current;
    if (!svg) return;
    const map: TubeMap = layout === "h" ? hero.desktop : hero.mobile;
    const nodes = byId(map);
    const caps = [...svg.querySelectorAll<SVGGElement>("[data-capsule]")];
    const seg = (a: string, b: string) => {
      const path = svg.querySelector<SVGPathElement>(`[data-edge="${a}-${b}"] .t-in`)!;
      return { path, len: path.getTotalLength() };
    };
    const put = (cap: SVGGElement, s: { path: SVGPathElement; len: number }, x: number) => {
      const d = s.len * arrive(Math.min(1, Math.max(0, x)));
      const p = s.path.getPointAtLength(d);
      const ahead = d + 2 <= s.len;
      const q = s.path.getPointAtLength(ahead ? d + 2 : Math.max(0, d - 2));
      const a = ahead ? Math.atan2(q.y - p.y, q.x - p.x) : Math.atan2(p.y - q.y, p.x - q.x);
      cap.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${(a * 180) / Math.PI})`);
      cap.style.opacity = "1";
    };
    const hide = (cap: SVGGElement) => (cap.style.opacity = "0");
    const atNode = (cap: SVGGElement, id: string) => {
      cap.setAttribute("transform", `translate(${nodes[id].x} ${nodes[id].y}) rotate(${layout === "h" ? 0 : 90})`);
      cap.style.opacity = "1";
    };

    let run = 0;
    let branches: string[] = [];
    let legs: { b: string; d1: number; up: ReturnType<typeof seg>; down: ReturnType<typeof seg>; at: boolean; done: boolean }[] = [];
    let phase: "drop" | "trunk" | "route" | "fan" | "rest" = "drop";
    let start = performance.now();
    let last = start;
    let trunk = seg("user", "orch");
    let visible = true;
    let raf = 0;

    const land = (id: string, extra?: string[]) => {
      const time = nowInParis().hms;
      setStamps((s) => [...s, { id, time, run }]);
      setLines((l) => [...l, { key: `${run}-${id}`, time, id, text: nodeText(id, extra) }].slice(-RECEIPT_LINES));
      if (id === "ans") setArrived((n) => n + 1);
    };
    const begin = () => {
      branches = hero.fanouts[run % hero.fanouts.length];
      setStamps([]);
      caps.forEach(hide);
      atNode(caps[0], "user");
      land("user");
      phase = "drop";
    };

    // the receipt never loads empty: it already holds the previous run's full trace
    const seedTime = nowInParis().hms;
    const prev = hero.fanouts[hero.fanouts.length - 1];
    setLines(
      ["user", "orch", ...prev, "ans"]
        .map((id) => ({ key: `seed-${id}`, time: seedTime, id, text: nodeText(id, id === "orch" ? prev : undefined), seeded: true }))
        .slice(-RECEIPT_LINES),
    );

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.1 });
    io.observe(svg);
    begin();

    const frame = (now: number) => {
      const paused = !!selectedRef.current || !visible || document.hidden;
      if (paused) start += now - last;
      last = now;
      const el = now - start;

      if (!paused) {
        if (phase === "drop" && el > DWELL) {
          trunk = seg("user", "orch");
          setTargets(["orch"]);
          phase = "trunk";
          start = now;
        } else if (phase === "trunk") {
          put(caps[0], trunk, el / TRAVEL);
          if (el >= TRAVEL) {
            atNode(caps[0], "orch");
            setTargets([]);
            land("orch", branches);
            phase = "route";
            start = now;
          }
        } else if (phase === "route" && el > DWELL) {
          hide(caps[0]);
          legs = branches.map((b, k) => ({ b, d1: TRAVEL + k * STAGGER, up: seg("orch", b), down: seg(b, "ans"), at: false, done: false }));
          setTargets(branches);
          phase = "fan";
          start = now;
        } else if (phase === "fan") {
          legs.forEach((g, k) => {
            const cap = caps[k + 1];
            if (el < g.d1) put(cap, g.up, el / g.d1);
            else if (el < g.d1 + DWELL) {
              if (!g.at) {
                g.at = true;
                atNode(cap, g.b);
                land(g.b);
                setTargets((ts) => [...ts.filter((x) => x !== g.b), "ans"]);
              }
            } else if (el < g.d1 + DWELL + TRAVEL) put(cap, g.down, (el - g.d1 - DWELL) / TRAVEL);
            else if (!g.done) {
              g.done = true;
              hide(cap);
            }
          });
          if (legs.every((g) => g.done)) {
            setTargets([]);
            land("ans");
            phase = "rest";
            start = now;
          }
        } else if (phase === "rest" && el > REST) {
          run += 1;
          begin();
          start = now;
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      caps.forEach(hide);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layout, reduced, lang]);

  // Escape closes the explanation card.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selected]);

  // Bureaux lean toward the cursor.
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    if (e.pointerType !== "mouse" || reduced) return;
    const svg = e.currentTarget;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    svg.querySelectorAll<SVGGElement>("[data-node]").forEach((g) => {
      const p = Math.max(0, 1 - Math.hypot(pt.x - Number(g.dataset.x), pt.y - Number(g.dataset.y)) / 170);
      g.style.setProperty("--p", p.toFixed(3));
    });
  };
  const onLeave = (e: PointerEvent<SVGSVGElement>) =>
    e.currentTarget.querySelectorAll<SVGGElement>("[data-node]").forEach((g) => g.style.setProperty("--p", "0"));

  const toggle = (id: string) => setSelected((s) => (s === id ? null : id));
  const onKey = (id: string) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle(id);
    }
  };

  const draw = (map: TubeMap, kind: "h" | "v") => {
    const nodes = byId(map);
    const live = layout === kind;
    return (
      <svg
        ref={svgs[kind]}
        className={`tube ${kind}`}
        viewBox={`0 0 ${map.w} ${map.h}`}
        role="group"
        aria-label={t(hero.mapCaption, lang)}
        onPointerMove={kind === "h" ? onMove : undefined}
        onPointerLeave={kind === "h" ? onLeave : undefined}
      >
        {map.edges.map((e) => {
          const d = edgePath(nodes[e.from], nodes[e.to], e.axis ?? map.axis);
          return (
            <g key={`${e.from}-${e.to}`} data-edge={`${e.from}-${e.to}`} aria-hidden="true">
              <path className="t-out" d={d} />
              <path className="t-in" d={d} />
            </g>
          );
        })}

        {live &&
          kind === "h" &&
          stamps.map((s) => {
            const n = nodes[s.id];
            const [dx, dy] = n.stamp ?? [0, -64];
            const text = `${s.time} ${t(n.hop, lang).toUpperCase()}`;
            const w = text.length * 7.9 + 22;
            return (
              <g key={`${s.run}-${s.id}`} className="hopstamp" transform={`translate(${n.x + dx} ${n.y + dy}) rotate(${tilt(n.id)})`} aria-hidden="true">
                <g className="inked">
                  <rect x={-w / 2} y={-15} width={w} height={30} rx={3} />
                  <text textAnchor="middle" y={5}>
                    {text}
                  </text>
                </g>
              </g>
            );
          })}

        {map.nodes.map((n: MapNode) => {
          const r = radius(n);
          const L = labelLayout(n);
          const cls = ["node", selected === n.id && "on", targets.includes(n.id) && "target"].filter(Boolean).join(" ");
          return (
            <g
              key={n.id}
              className={cls}
              data-node={n.id}
              data-x={n.x}
              data-y={n.y}
              role="button"
              tabIndex={live || layout === null ? 0 : -1}
              aria-pressed={selected === n.id}
              aria-label={`${t(n.label, lang)}${n.sub ? `, ${t(n.sub, lang)}` : ""}`}
              onClick={() => toggle(n.id)}
              onKeyDown={onKey(n.id)}
            >
              {n.id === "ans" && live && arrived > 0 && (
                <circle key={arrived} className="arrival" cx={n.x} cy={n.y} r={r} aria-hidden="true" />
              )}
              <g className="scale">
                <circle className="bureau" cx={n.x} cy={n.y} r={r} />
                {n.big && <circle className="bureau-ring" cx={n.x} cy={n.y} r={r - 7} />}
              </g>
              <text className="lbl" x={L.label[0]} y={L.label[1]} textAnchor={L.anchor}>
                {t(n.label, lang)}
              </text>
              {n.sub && (
                <text className="sub" x={L.sub[0]} y={L.sub[1]} textAnchor={L.anchor}>
                  {t(n.sub, lang)}
                </text>
              )}
            </g>
          );
        })}

        {[0, 1, 2, 3].map((i) => (
          <g key={i} data-capsule={i} style={{ opacity: 0 }} aria-hidden="true" pointerEvents="none">
            <rect className="capsule" x={-19} y={-11} width={38} height={22} rx={10} />
            <rect className="capsule-band" x={5} y={-11} width={3} height={22} />
          </g>
        ))}
      </svg>
    );
  };

  const sel = selected ? hero.desktop.nodes.find((n) => n.id === selected) : null;

  return (
    <>
      <div className="stage">
        {draw(hero.desktop, ids.h)}
        {draw(hero.mobile, ids.v)}
        <AnimatePresence>
          {sel && (
            <m.div
              key={sel.id}
              className="explain"
              role="region"
              aria-live="polite"
              aria-label={t(sel.label, lang)}
              initial={{ opacity: 0, y: 18, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3>{t(sel.label, lang)}</h3>
              <span className="mono">{t(sel.sub, lang)}</span>
              <p>{t(sel.explain, lang)}</p>
              <button type="button" onClick={() => setSelected(null)} aria-label={t(hero.close, lang)}>
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {/* the trace receipt: one printed line per hop, Paris time */}
      <div className="receipt mono" aria-label={t(hero.receiptTitle, lang)}>
        <ol>
          {lines.map((l) => (
            <li key={l.key} className={l.seeded ? "seeded" : undefined}>
              <b>{l.time}</b>
              <span className="hop">{t(hero.desktop.nodes.find((n) => n.id === l.id)!.hop, lang)}</span>
              <span className="txt">{l.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
