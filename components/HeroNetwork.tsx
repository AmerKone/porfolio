"use client";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatePresence, m } from "motion/react";
import { hero, type Lang, type MapNode, type TubeMap } from "@/content/site";
import { t } from "@/lib/i18n";
import { byId, edgePath, labelLayout, radius } from "@/lib/tube";
import { nowInParis } from "./useParisTime";

type Stamp = { id: string; time: string; run: number };

/* The capsule's timing: a sharp dispatch, a long soft arrival. */
const TRAVEL = 1100;
const DWELL = 720;
const REST = 2000;
const arrive = (x: number) => 1 - Math.pow(1 - x, 3.4);

const tilt = (id: string) => ((id.charCodeAt(0) * 7 + id.length * 13) % 9) * 1.7 - 6.8;

export default function HeroNetwork({ lang }: { lang: Lang }) {
  const [layout, setLayout] = useState<"h" | "v" | null>(null);
  const [reduced, setReduced] = useState(false);
  const [stamps, setStamps] = useState<Stamp[]>([]);
  const [current, setCurrent] = useState<{ id: string; time: string } | null>(null);
  const [target, setTarget] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const selectedRef = useRef<string | null>(null);
  const svgs = { h: useRef<SVGSVGElement>(null), v: useRef<SVGSVGElement>(null) };
  const capsules = { h: useRef<SVGGElement>(null), v: useRef<SVGGElement>(null) };

  selectedRef.current = selected;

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

  // Reduced motion: no capsule, every bureau already stamped.
  useEffect(() => {
    if (!layout || !reduced) return;
    const time = nowInParis().hms;
    setStamps(hero.desktop.nodes.map((n) => ({ id: n.id, time, run: 0 })));
    setCurrent(null);
    setTarget(null);
  }, [layout, reduced]);

  // The run: drop-off, route, one branch, delivery, rest, next branch.
  useEffect(() => {
    if (!layout || reduced) return;
    const svg = svgs[layout].current;
    const cap = capsules[layout].current;
    if (!svg || !cap) return;
    const map = layout === "h" ? hero.desktop : hero.mobile;
    const nodes = byId(map);

    let run = 0;
    let step = 0;
    let route = hero.routes[0];
    let phase: "dwell" | "travel" | "rest" = "dwell";
    let phaseStart = performance.now();
    let last = phaseStart;
    let path: SVGPathElement | null = null;
    let len = 0;
    let visible = true;
    let raf = 0;

    const place = (x: number, y: number, a: number) => cap.setAttribute("transform", `translate(${x} ${y}) rotate(${a})`);
    const land = (id: string) => {
      const time = nowInParis().hms;
      setStamps((s) => [...s, { id, time, run }]);
      setCurrent({ id, time });
    };
    const begin = () => {
      route = hero.routes[run % hero.routes.length];
      step = 0;
      setStamps([]);
      const n = nodes[route[0]];
      place(n.x, n.y, layout === "h" ? 0 : 90);
      land(route[0]);
      phase = "dwell";
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.1 });
    io.observe(svg);
    cap.style.opacity = "1";
    begin();

    const frame = (now: number) => {
      const paused = !!selectedRef.current || !visible || document.hidden;
      if (paused) phaseStart += now - last;
      last = now;
      const elapsed = now - phaseStart;

      if (!paused) {
        if (phase === "dwell" && elapsed > DWELL) {
          if (step === route.length - 1) {
            phase = "rest";
          } else {
            const from = route[step];
            const to = route[step + 1];
            path = svg.querySelector<SVGPathElement>(`[data-edge="${from}-${to}"] .t-in`);
            len = path ? path.getTotalLength() : 0;
            setTarget(to);
            phase = "travel";
          }
          phaseStart = now;
        } else if (phase === "travel" && path) {
          const x = Math.min(elapsed / TRAVEL, 1);
          const d = len * arrive(x);
          const p = path.getPointAtLength(d);
          const q = path.getPointAtLength(Math.min(len, d + 2));
          const back = d + 2 > len ? path.getPointAtLength(Math.max(0, d - 2)) : p;
          const a = d + 2 > len ? Math.atan2(p.y - back.y, p.x - back.x) : Math.atan2(q.y - p.y, q.x - p.x);
          place(p.x, p.y, (a * 180) / Math.PI);
          if (x >= 1) {
            step += 1;
            setTarget(null);
            land(route[step]);
            phase = "dwell";
            phaseStart = now;
          }
        } else if (phase === "rest" && elapsed > REST) {
          run += 1;
          begin();
          phaseStart = now;
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      cap.style.opacity = "0";
    };
    // svgs and capsules are stable refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layout, reduced]);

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
      const x = Number(g.dataset.x);
      const y = Number(g.dataset.y);
      const p = Math.max(0, 1 - Math.hypot(pt.x - x, pt.y - y) / 170);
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
                <g>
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
          const cls = ["node", selected === n.id && "on", target === n.id && "target"].filter(Boolean).join(" ");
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

        <g ref={capsules[kind]} style={{ opacity: 0 }} aria-hidden="true" pointerEvents="none">
          <rect className="capsule" x={-19} y={-11} width={38} height={22} rx={10} />
          <rect className="capsule-band" x={5} y={-11} width={3} height={22} />
        </g>
      </svg>
    );
  };

  const sel = selected ? hero.desktop.nodes.find((n) => n.id === selected) : null;
  const cur = current ? hero.desktop.nodes.find((n) => n.id === current.id) : null;

  return (
    <>
      <div className="stage">
        {draw(hero.desktop, "h")}
        {draw(hero.mobile, "v")}
        <AnimatePresence>
          {sel && (
            <m.div
              key={sel.id}
              className="explain"
              role="dialog"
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
      <p className="caption">
        {cur && current ? (
          <>
            <b>{current.time}</b>
            {t(cur.label, lang)}
            {lang === "fr" ? " : " : ": "}
            {t(cur.explain, lang)}
          </>
        ) : (
          t(hero.mapCaption, lang)
        )}
      </p>
    </>
  );
}
