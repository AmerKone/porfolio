"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const NS = "http://www.w3.org/2000/svg";

/** The dispatch header. On load the system's network assembles (tubes draw,
 *  bureaux arrive). On wide screens the header then pins briefly and the
 *  scroll carries a capsule along the system's route, ringing each bureau red
 *  as it passes. Reduced motion: the map is simply there, no capsule. */
export default function CaseHeader({ children, route }: { children: ReactNode; route?: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const svg = root.querySelector<SVGSVGElement>(".plate svg");
    if (!svg) return;
    const tubes = svg.querySelectorAll<SVGPathElement>("[data-edge] path");
    const nodes = svg.querySelectorAll<SVGGElement>("[data-node]");

    // automated browsers (audits, screenshots) get the settled map, no entrance
    const settled = navigator.webdriver;

    const ctx = gsap.context(() => {
      if (!settled) gsap.fromTo(tubes, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, stagger: 0.07, ease: "power3.out", delay: 0.15 });
      if (!settled) gsap.fromTo(nodes, { opacity: 0, scale: 0.6, transformOrigin: "center", transformBox: "fill-box" }, { opacity: 1, scale: 1, duration: 0.45, stagger: 0.05, ease: "back.out(2)", delay: 0.5 });

      if (!route || route.length < 2) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1101px)", () => {
        // the route's tubes, end to end
        const segs = route.slice(1).map((to, i) => svg.querySelector<SVGPathElement>(`[data-edge="${route[i]}-${to}"] .t-in`));
        if (segs.some((s) => !s)) return;
        const lens = segs.map((s) => s!.getTotalLength());
        const total = lens.reduce((a, b) => a + b, 0);

        const cap = document.createElementNS(NS, "g");
        cap.setAttribute("aria-hidden", "true");
        cap.innerHTML = `<rect class="capsule" x="-19" y="-11" width="38" height="22" rx="10"/><rect class="capsule-band" x="5" y="-11" width="3" height="22"/>`;
        svg.appendChild(cap);

        const place = (p: number) => {
          let d = p * total;
          let i = 0;
          while (i < segs.length - 1 && d > lens[i]) d -= lens[i++];
          const s = segs[i]!;
          const a = s.getPointAtLength(Math.min(d, lens[i]));
          const b = s.getPointAtLength(Math.min(d + 2, lens[i]));
          const ang = b.x === a.x && b.y === a.y ? 0 : (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
          cap.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${ang})`);
          // ring every bureau the capsule has reached
          let acc = 0;
          route.forEach((id, k) => {
            if (k > 0) acc += lens[k - 1];
            svg.querySelector(`[data-node="${id}"]`)?.classList.toggle("passed", p * total >= acc - 1);
          });
        };
        place(0);

        const st = ScrollTrigger.create({
          trigger: root,
          start: "top top+=60",
          end: "+=55%",
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => place(self.progress),
        });
        return () => {
          st.kill();
          cap.remove();
          route.forEach((id) => svg.querySelector(`[data-node="${id}"]`)?.classList.remove("passed"));
        };
      });
    }, root);
    return () => ctx.revert();
  }, [route]);

  return (
    <div ref={ref} className="dispatch wrap">
      {children}
    </div>
  );
}
