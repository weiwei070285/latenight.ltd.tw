/*
   Project Page — Late Night Ltd.
   片單式清單：平常 #8a8a8a，滑到的那行變亮＋主視覺跟著游標浮現（手機改縮圖）
   分類篩選有重新排列動畫；點開為全螢幕輪播，所有案子串在一起，可左右切換
   ============================================================ */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Layout from "@/components/Layout";
import { asset } from "@/lib/asset";

const projects: any[] = [
  {
    id: 16,
    title: "楊乃文 - JAM JAM ASIA 亞洲音樂節",
    category: "Visual Media",
    images: [asset("images/project-jja-yang-naiwen.webp")],
    link: "https://www.instagram.com/p/DcvZaGEh7We/",
    description: "2026.08.29 @ JAM JAM ASIA 亞洲音樂節\n視訊設計製作與現場執行",
    sortDate: 20260829,
    shortDesc: "視訊設計製作與現場執行"
  },
  {
    id: 15,
    title: "JAM JAM ASIA 亞洲音樂節 視訊執行",
    category: "Visual Media",
    images: [asset("images/project-jja-2026.webp")],
    link: "https://www.instagram.com/p/Dc3H02lCFGQ/",
    description: "2026.08.29-30 @ 台北流行音樂中心\n【2026 TRENDY TAIPEI 潮臺北 – JAM JAM ASIA亞洲音樂節 】\nBig Wave Stage @ 表演廳 Concert Hall\nEcho Stage @ 戶外表演空間 Plaza\n官方設計後期協助與現場執行",
    sortDate: 20260830,
    shortDesc: "官方視訊設計與現場執行"
  },
  {
    id: 14,
    title: "回聲樂團《靈魂的回聲》專輯首演",
    category: "Visual Media",
    images: [asset("images/project-echo-2026.webp")],
    link: "https://www.instagram.com/p/DcqEdCmoAfb/?img_index=1",
    description: "2026.08.29 @ Legacy Taipei\n【 回聲樂團《靈魂的回聲》專輯首演 】\n視訊製作、現場執行",
    sortDate: 20260829,
    shortDesc: "視訊製作、現場執行"
  },
  {
    id: 11,
    title: "2024 LITE 視訊合作",
    category: "Visual Media",
    images: [asset("images/project-lite-2024.webp")],
    link: "https://www.instagram.com/p/DCt0HlYTC7W/",
    description: "2024.11.24 @ THE WALL LIVE HOUSE\n【 cinema staff x LITE Coupling Tour in Taipei \"Strike Zone\" 】\nLITE（JP）日本數搖樂團現場即時互動視訊",
    sortDate: 20241124,
    shortDesc: "日本數搖樂團現場即時互動視訊"
  },
  {
    id: 9,
    title: "2026 浮現祭 視訊執行",
    category: "Visual Media",
    cover: asset("images/project-emerge-2026-misio-03.webp"),
    images: [
      asset("images/project-emerge-2026-01.webp"),
      asset("images/project-emerge-2026-02.webp"),
      asset("images/project-emerge-2026-03.webp"),
      asset("images/project-emerge-2026-04.webp"),
      asset("images/project-emerge-2026-05.webp")
    ],
    link: "https://www.instagram.com/p/DVf-LKeDrF5/",
    description: "2026.02.28-03.01 @ 台中清水鰲峰山運動公園\n【 浮現祭 𝐄𝐌𝐄𝐑𝐆𝐄 𝐅𝐄𝐒𝐓 𝟐𝟎𝟐𝟔：冒險新基地 】\n浮現舞台／光景舞台 官方視訊設計與現場執行",
    sortDate: 20260301,
    shortDesc: "官方視訊設計與現場執行"
  },
  {
    id: 10,
    title: "灣島皇后【 阮趴 】",
    category: "Visual Media",
    images: [asset("images/project-wanisland-sonia.webp")],
    link: "https://www.vogue.com.tw/article/lifestyle/%E9%98%AE%E8%B6%B4%E7%81%A3%E5%B3%B6%E7%9A%87%E5%90%8E%E6%B4%BE%E5%B0%8D",
    description: "2025.10.11 @ 臺北流行音樂中心 LIVE HOUSE D\n【 阮趴 】變裝皇后 x 對嘴對決 x 派對音樂\nDJ Sonia Calico 視訊設計與活動現場執行",
    sortDate: 20251011,
    shortDesc: "視訊設計與活動現場執行"
  },
  {
    id: 8,
    title: "2025 美秀集團TOUR 視訊統籌",
    category: "Visual Media",
    images: [asset("images/project-misio-tour-2025.webp")],
    link: "https://www.facebook.com/share/p/18gHgD3PHp/",
    description: "2025.11-12月 @ 中國巡迴\n廣州/深圳/長沙/青島/杭州/南京/鄭州/廈門/上海/北京\n【 美秀集團《AS= =》TOUR 】\n視訊統籌、設計製作、現場執行",
    sortDate: 20251130,
    shortDesc: "視訊統籌、設計製作、現場執行"
  },
  {
    id: 13,
    title: "2025搖滾台中 視訊執行",
    category: "Visual Media",
    images: [asset("images/project-rock-taichung-2025.webp")],
    link: "https://www.instagram.com/p/DPthqCHCYLG/",
    description: "2025.10.11-12 @ 台中文心森林公園\n【 搖滾台中 𝘙𝘖𝘊𝘒 𝘐𝘕 𝘛𝘈𝘐𝘊𝘏𝘜𝘕𝘎 】\n能量舞台（主舞台）官方視訊設計與現場執行",
    sortDate: 20251012,
    shortDesc: "官方視訊設計與現場執行"
  },
  {
    id: 12,
    title: "2025美秀集團香港專場視訊統籌",
    category: "Visual Media",
    images: [asset("images/project-misio-hk-2025.webp")],
    link: "https://www.facebook.com/share/p/18gHgD3PHp/",
    description: "2025.09.29-30 @ 麥花臣場館\n【 美秀集團《AS= =》巡迴香港站 】\n視訊統籌、設計製作、現場執行",
    sortDate: 20250930,
    shortDesc: "視訊統籌、設計製作、現場執行"
  },
  {
    id: 5,
    title: "2025浮現祭 視訊統籌",
    category: "Visual Media",
    images: [asset("images/project-emerge-2025-03.webp"), asset("images/project-emerge-2025-01.webp"), asset("images/project-emerge-2025-02.webp"), asset("images/project-emerge-2025-04.webp"), asset("images/project-emerge-2025-05.webp"), asset("images/project-emerge-2025-06.webp")],
    link: "https://www.instagram.com/p/DHYHV7EOiK8/?img_index=1",
    description: "2025.02.22-23 @ 台中清水鰲峰山運動公園\n【 浮現祭EMERGE FEST 2025：冒險遊樂園 】\n主舞台視訊統籌與執行",
    sortDate: 20250223,
    shortDesc: "主舞台視訊統籌與執行"
  },
  {
    id: 6,
    title: "LEIGHT NINE",
    category: "Music Production",
    images: [asset("images/leight-nine-performance.webp")],
    link: asset("discography"),
    description: "LEIGHT NINE 音樂製作\n《 AREA NIGHT 》ALBUM, 2026\n《 LATENIGHT2024 》EP, 2025\n《 RED SIDE 》EP, 2024\n〈 Walden 〉Single, 2024\n〈 Don't Say Goodnight Girl 〉Single, 2024\n〈 NAI HE 〉Single, 2024",
    sortDate: 20260101,
    shortDesc: "音樂製作"
  },
  {
    id: 4,
    title: "塔音澀谷 台灣音市  活動統籌",
    category: "Project Management",
    images: [asset("images/project-tower-shibuya-2024.webp")],
    link: "https://towershibuya.jp/history/news/2024/8/16/202618",
    description: "2024.09.06-08 @JAPAN TOKYO Tower Records Shibuya\n【 塔音澀谷 台灣音市 音樂祭 Vol.1 】\n活動統籌，含演出邀約、現場規劃、唱片上架聯繫等",
    sortDate: 20240908,
    shortDesc: "活動統籌、演出邀約、現場規劃"
  }
];


/* 照片來源註記（依案子 id） */
const CREDITS: Record<number, string> = { 9: "照片來源 浮現祭官方Facebook" };

const CSS = `
.pj-filters{display:flex;flex-wrap:wrap;gap:6px 22px;margin:0 0 22px;font-size:12px;letter-spacing:1px}
.pj-filters button{background:none;border:0;border-bottom:1px solid transparent;color:#6f6f6f;padding:8px 0;cursor:pointer;min-height:40px;transition:color .3s,border-color .3s}
.pj-filters button:hover{color:#bbb}
.pj-filters button[aria-pressed=true]{color:#f2f0ec;border-bottom-color:#f2f0ec}
.pj-filters sup{font-size:9px;margin-left:3px;color:#555}
.pj-rows{list-style:none;margin:0;padding:0;border-top:1px solid #1c1c1c}
.pj-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:baseline;gap:4px 24px;padding:16px 2px;border-bottom:1px solid #1c1c1c;cursor:pointer;outline:none;opacity:0;transform:translateY(24px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
.pj-row.seen{opacity:1;transform:none}
.pj-row[hidden]{display:none!important}
.pj-row h2,.pj-row .pj-meta,.pj-row .pj-sd{transition:color .45s,transform .45s}
.pj-row h2{margin:0;font-weight:500;font-size:22px;line-height:1.3;letter-spacing:1px;color:#8a8a8a}
.pj-row .pj-meta{display:flex;gap:18px;font-size:12px;color:#8a8a8a;letter-spacing:1px;white-space:nowrap}
.pj-row .pj-sd{grid-column:1/-1;font-size:12px;letter-spacing:1px;color:#8a8a8a;margin-top:0}
.pj-row:hover h2,.pj-row:focus-visible h2,.pj-row.lit h2{color:#f2f0ec;transform:translateX(8px)}
.pj-row:hover .pj-sd,.pj-row:focus-visible .pj-sd,.pj-row.lit .pj-sd{color:#cfcfcf;transform:translateX(8px)}
.pj-row:hover .pj-meta,.pj-row:focus-visible .pj-meta,.pj-row.lit .pj-meta{color:#f2f0ec}
.pj-row:hover .pj-meta span,.pj-row.lit .pj-meta span{color:#8a8a8a}
.pj-thumb{display:none}
.pj-peek{position:fixed;left:0;top:0;width:min(26vw,340px);aspect-ratio:3/2;pointer-events:none;z-index:40;opacity:0;transition:opacity .3s;overflow:hidden}
.pj-peek img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .25s}
.pj-peek img.on{opacity:1}
@media (hover:none),(max-width:700px){
 .pj-peek{display:none}
 .pj-row{grid-template-columns:96px minmax(0,1fr);align-items:center;padding:14px 0}
 .pj-row h2{font-size:16px}
 .pj-thumb{display:block;grid-row:1/4;width:96px;aspect-ratio:3/2;overflow:hidden;background:#111}
 .pj-thumb img{width:100%;height:120%;object-fit:cover;transform:translateY(var(--py,0));filter:brightness(.52) grayscale(.6);transition:filter .6s}
 .pj-row.lit .pj-thumb img{filter:none}
 .pj-row .pj-meta{grid-column:2;order:3}.pj-row .pj-sd{grid-column:2;margin:0}.pj-row h2{grid-column:2}
 .pj-row:hover h2,.pj-row.lit h2,.pj-row:hover .pj-sd,.pj-row.lit .pj-sd{transform:none}
}
.pj-box{position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.96);display:grid;grid-template-rows:auto minmax(0,1fr) auto auto auto;opacity:0;visibility:hidden;transition:opacity .4s,visibility .4s}
.pj-box.open{opacity:1;visibility:visible}
.pj-top{display:flex;justify-content:space-between;align-items:center;padding:14px max(4vw,16px);font-size:12px;letter-spacing:1px;color:#6f6f6f}
.pj-close{background:none;border:1px solid #333;color:#f2f0ec;width:44px;height:44px;font-size:20px;cursor:pointer}
.pj-stage{position:relative;min-height:0;display:grid}
.pj-slides{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.pj-slides::-webkit-scrollbar{display:none}
.pj-slide{flex:0 0 100%;scroll-snap-align:center;display:flex;align-items:center;justify-content:center;padding:0 max(4vw,16px)}
.pj-slide img{max-width:100%;max-height:100%;object-fit:contain}
.pj-nav{position:absolute;top:50%;transform:translateY(-50%);display:flex;align-items:center;justify-content:center;width:48px;height:48px;background:rgba(0,0,0,.45);border:1px solid #3a3a3a;color:#f2f0ec;cursor:pointer;transition:border-color .3s,background .3s}
.pj-nav:hover{border-color:#bbb;background:rgba(0,0,0,.7)}
.pj-nav.prev{left:max(2vw,8px)}.pj-nav.next{right:max(2vw,8px)}
.pj-dots{display:flex;justify-content:center;gap:6px;padding:12px 0 0;min-height:20px}
.pj-dots i{width:18px;height:2px;background:#333;transition:background .3s}.pj-dots i.on{background:#f2f0ec}
.pj-info{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 30px;padding:18px max(4vw,16px) 22px;max-width:1240px;width:100%;margin:auto;transition:opacity .35s}
.pj-info.fade{opacity:0}
.pj-info h3{margin:0;font-weight:500;font-size:22px;line-height:1.3;letter-spacing:1px;color:#f2f0ec}
.pj-info p{margin:0;font-size:12px;line-height:1.7;letter-spacing:1px;color:#9a9a9a;white-space:pre-line;grid-column:1}
.pj-info .pj-credit{font-size:10px;color:#666;letter-spacing:1px}
.pj-info a{grid-row:1/4;grid-column:2;align-self:end;color:#f2f0ec;font-size:13px;letter-spacing:.1em;text-decoration:none;border-bottom:1px solid #555;padding:10px 0;white-space:nowrap;font-size:12px;letter-spacing:1px}
.pj-info .pj-cat{color:#ff0000;font-size:10px;letter-spacing:1px}
.pj-pnav{display:flex;justify-content:space-between;gap:16px;border-top:1px solid #1c1c1c;padding:0 max(4vw,16px);max-width:1240px;width:100%;margin:auto}
.pj-pnav button{display:flex;align-items:center;gap:14px;background:none;border:0;color:#6f6f6f;cursor:pointer;padding:14px 0 18px;min-height:56px;text-align:left;max-width:48%;transition:color .3s}
.pj-pnav button.nx{text-align:right;margin-left:auto}
.pj-pnav button:hover{color:#f2f0ec}
.pj-pnav .ar{font-size:18px;transition:transform .3s}
.pj-pnav .pv:hover .ar{transform:translateX(-4px)}.pj-pnav .nx:hover .ar{transform:translateX(4px)}
.pj-pnav small{display:block;font-size:10px;letter-spacing:1px;color:#555}
.pj-pnav b{display:block;font-weight:500;font-size:14px;letter-spacing:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (max-width:600px){.pj-info{grid-template-columns:1fr}.pj-info a{grid-row:auto;grid-column:1;justify-self:start}.pj-nav{width:40px;height:40px}.pj-pnav b{font-size:12px}.pj-info h3{font-size:18px}.pj-info p{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}}
@media (prefers-reduced-motion:reduce){.pj-row,.pj-row *,.pj-box,.pj-info{transition:none!important}.pj-row{opacity:1;transform:none}}
`;

const sorted = [...projects].sort((a, b) => b.sortDate - a.sortDate);
const coverOf = (p: any) => p.cover ?? p.images[0];
const yearOf = (p: any) => String(p.sortDate).slice(0, 4);
const isTouch = () => window.matchMedia("(hover:none),(max-width:700px)").matches;

type Slide = { pi: number; o: number; k: number; src: string };

export default function Project() {
  const cats = useMemo(() => ["ALL", ...Array.from(new Set(sorted.map((p) => p.category as string)))], []);
  const [cat, setCat] = useState("ALL");
  const [hidden, setHidden] = useState<Set<number>>(new Set());
  const [open, setOpen] = useState(false);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [order, setOrder] = useState<number[]>([]);
  const [cur, setCur] = useState(0); // 目前第幾張（整條輪播）
  const [infoP, setInfoP] = useState(0); // 下方說明顯示的案子
  const [fade, setFade] = useState(false);

  const rowsRef = useRef<HTMLUListElement>(null);
  const peekRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const lastFocus = useRef<HTMLElement | null>(null);

  const rowEls = () => Array.from(rowsRef.current?.querySelectorAll<HTMLLIElement>(".pj-row") ?? []);

  /* 捲動進場 */
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const r = e.target as HTMLElement;
      r.style.transitionDelay = `${Math.min(6, Number(r.dataset.q)) * 60}ms`;
      r.classList.add("seen");
      io.unobserve(r);
      window.setTimeout(() => { r.style.transitionDelay = ""; }, 900);
    }), { threshold: 0.15 });
    rowEls().forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  /* 主視覺跟著游標；手機：中間那行變亮＋縮圖視差 */
  useEffect(() => {
    let mx = 0, my = 0, px = 0, py = 0, pv = 0, shown = false, raf = 0;
    const peek = peekRef.current!;
    const imgs = Array.from(peek.querySelectorAll("img"));
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    const over = (e: PointerEvent) => {
      if (isTouch()) return;
      const r = (e.target as HTMLElement).closest<HTMLElement>(".pj-row"); if (!r) return;
      imgs.forEach((im) => im.classList.toggle("on", im.dataset.i === r.dataset.i));
      if (!shown) { px = mx; py = my; }
      shown = true; peek.style.opacity = "1";
    };
    const leave = () => { shown = false; peek.style.opacity = "0"; };
    const loop = () => {
      const nx = px + (mx - px) * 0.14, ny = py + (my - py) * 0.14;
      pv += ((nx - px) * 0.6 - pv) * 0.2; px = nx; py = ny;
      peek.style.transform = `translate(${px + 40}px,${py}px) translate(0,-50%) rotate(${Math.max(-8, Math.min(8, pv)).toFixed(2)}deg) scale(${shown ? 1 : 0.85})`;
      raf = requestAnimationFrame(loop);
    };
    const onScroll = () => {
      const rows = rowEls();
      if (!isTouch()) { rows.forEach((r) => r.classList.remove("lit")); return; }
      const mid = innerHeight * 0.5; let best: HTMLElement | null = null, bd = 1e9;
      rows.forEach((r) => {
        if (r.hidden) return;
        const b = r.getBoundingClientRect(), c = b.top + b.height / 2, d = Math.abs(c - mid);
        if (d < bd) { bd = d; best = r; }
        r.querySelector<HTMLElement>(".pj-thumb img")?.style.setProperty("--py", `${(((c - mid) / innerHeight) * -14 - 8).toFixed(1)}%`);
      });
      rows.forEach((r) => r.classList.toggle("lit", r === best));
    };
    const ul = rowsRef.current!;
    addEventListener("pointermove", move);
    ul.addEventListener("pointerover", over);
    ul.addEventListener("pointerleave", leave);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    raf = requestAnimationFrame(loop); onScroll();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      ul.removeEventListener("pointerover", over);
      ul.removeEventListener("pointerleave", leave);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  /* 分類篩選：離開的淡出、留下的滑到新位置、新出現的淡入 */
  const pick = (c: string) => {
    if (busy.current || c === cat) return;
    busy.current = true; setCat(c);
    const want = (i: number) => c === "ALL" || sorted[i].category === c;
    const rows = rowEls().filter((r) => !r.hidden);
    const first = new Map(rows.map((r) => [r, r.getBoundingClientRect().top]));
    const leaving = rows.filter((r) => !want(Number(r.dataset.i)));
    Promise.all(leaving.map((r) => r.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateX(-30px)" }], { duration: 260, easing: "ease-in", fill: "forwards" }).finished)).then(() => {
      const all = rowEls();
      all.forEach((r) => { r.hidden = !want(Number(r.dataset.i)); r.getAnimations().forEach((a) => a.cancel()); });
      setHidden(new Set(sorted.map((_, i) => i).filter((i) => !want(i))));
      all.filter((r) => !r.hidden).forEach((r, k) => {
        if (first.has(r)) {
          const dy = (first.get(r) ?? 0) - r.getBoundingClientRect().top;
          if (dy) r.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.7,.2,1)" });
        } else {
          r.classList.add("seen");
          r.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: k * 45, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" });
        }
      });
      window.setTimeout(() => { busy.current = false; dispatchEvent(new Event("scroll")); }, 560);
    });
  };

  /* 全螢幕輪播：所有（篩選中的）案子串成一條 */
  const openBox = (pi: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    const ord = sorted.map((_, i) => i).filter((i) => !hidden.has(i));
    const flat: Slide[] = [];
    ord.forEach((p, o) => sorted[p].images.forEach((src: string, k: number) => flat.push({ pi: p, o, k, src })));
    const start = Math.max(0, flat.findIndex((f) => f.pi === pi));
    setOrder(ord); setSlides(flat); setCur(start); setInfoP(pi); setFade(false); setOpen(true);
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const el = slidesRef.current; if (el) el.scrollTo({ left: el.clientWidth * start, behavior: "instant" as ScrollBehavior });
      document.getElementById("pj-close")?.focus();
    }));
  };
  const closeBox = useCallback(() => { setOpen(false); document.body.style.overflow = ""; lastFocus.current?.focus?.(); }, []);
  const goTo = (n: number, smooth = true) => { const el = slidesRef.current; if (el) el.scrollTo({ left: n * el.clientWidth, behavior: smooth ? "smooth" : ("instant" as ScrollBehavior) }); };
  const step = useCallback((d: number) => {
    const n = cur + d;
    if (n < 0) goTo(slides.length - 1, false); else if (n >= slides.length) goTo(0, false); else goTo(n);
  }, [cur, slides.length]);
  const jump = (d: number) => {
    const o = order.indexOf(slides[cur]?.pi), L = order.length; const t = order[(o + d + L) % L];
    const n = slides.findIndex((f) => f.pi === t); goTo(n, Math.abs(n - cur) <= 6);
  };
  const onSlidesScroll = () => {
    const el = slidesRef.current; if (!el || !slides.length) return;
    const n = Math.max(0, Math.min(slides.length - 1, Math.round(el.scrollLeft / el.clientWidth)));
    if (n !== cur) setCur(n);
  };
  /* 換到另一個案子時，說明淡出再淡入 */
  useEffect(() => {
    if (!open || !slides[cur]) return;
    const pi = slides[cur].pi; if (pi === infoP) return;
    setFade(true);
    const t = window.setTimeout(() => { setInfoP(pi); setFade(false); }, 220);
    return () => window.clearTimeout(t);
  }, [cur, open, slides, infoP]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") closeBox(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    const rs = () => goTo(cur, false);
    addEventListener("keydown", key); addEventListener("resize", rs);
    return () => { removeEventListener("keydown", key); removeEventListener("resize", rs); };
  }, [open, step, closeBox, cur]);

  const s = slides[cur];
  const p = sorted[infoP];
  const nImg = s ? sorted[s.pi].images.length : 0;
  const oIdx = order.indexOf(infoP), L = order.length || 1;
  const prevP = order.length ? sorted[order[(oIdx - 1 + L) % L]] : null;
  const nextP = order.length ? sorted[order[(oIdx + 1) % L]] : null;
  const chev = (d: string) => (<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d={d} /></svg>);

  return (
    <Layout>
      <style>{CSS}</style>
      {/* Page Header */}
      <section className="relative pt-32 pb-6 lg:pt-40 lg:pb-8 overflow-hidden bg-black">
        <div className="absolute inset-0 bg-black" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
          <p className="text-white/40 text-xs tracking-[0.4em] font-['ButlerCustom'] mb-4">
            PROJECT
          </p>
          <div className="w-16 h-px bg-[oklch(0.70_0.02_280)] mt-6" />
        </div>
      </section>

      {/* Project list */}
      <section className="page-section pt-6! lg:pt-8!">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="pj-filters" role="group" aria-label="分類篩選">
            {cats.map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => pick(c)}>
                {c}<sup>{c === "ALL" ? sorted.length : sorted.filter((x) => x.category === c).length}</sup>
              </button>
            ))}
          </div>
          <ul className="pj-rows" ref={rowsRef}>
            {sorted.map((pr, i) => (
              <li key={pr.id} className="pj-row" tabIndex={0} data-i={i} data-q={i}
                onClick={() => openBox(i)} onKeyDown={(e) => { if (e.key === "Enter") openBox(i); }}>
                <div className="pj-thumb"><img src={coverOf(pr)} alt="" loading="lazy" /></div>
                <h2>{pr.title}</h2>
                <div className="pj-meta"><b className="font-normal">{yearOf(pr)}</b><span>{pr.category}</span></div>
                <div className="pj-sd">{pr.shortDesc}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pj-peek" ref={peekRef} aria-hidden="true">
        {sorted.map((pr, i) => <img key={pr.id} src={coverOf(pr)} data-i={i} alt="" />)}
      </div>

      {/* 全螢幕輪播 */}
      <div className={`pj-box${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="案子詳情" aria-hidden={!open}>
        <div className="pj-top">
          <span>{s ? `${String(s.o + 1).padStart(2, "0")} / ${String(order.length).padStart(2, "0")}${nImg > 1 ? `　·　照片 ${s.k + 1} / ${nImg}` : ""}` : ""}</span>
          <button id="pj-close" className="pj-close" type="button" aria-label="關閉" onClick={closeBox}>×</button>
        </div>
        <div className="pj-stage">
          <div className="pj-slides" ref={slidesRef} onScroll={onSlidesScroll}
            onClick={(e) => { if ((e.target as HTMLElement).classList.contains("pj-slide")) closeBox(); }}>
            {slides.map((f, n) => (
              <div className="pj-slide" key={`${f.pi}-${f.k}`}>
                <img src={f.src} alt={sorted[f.pi].title} loading={Math.abs(n - cur) <= 2 ? "eager" : "lazy"} />
              </div>
            ))}
          </div>
          <button className="pj-nav prev" type="button" aria-label="上一張" onClick={() => step(-1)}>{chev("M15 5l-7 7 7 7")}</button>
          <button className="pj-nav next" type="button" aria-label="下一張" onClick={() => step(1)}>{chev("M9 5l7 7-7 7")}</button>
        </div>
        <div className="pj-dots">{nImg > 1 && Array.from({ length: nImg }, (_, j) => <i key={j} className={s && j === s.k ? "on" : ""} />)}</div>
        <div className={`pj-info${fade ? " fade" : ""}`}>
          <span className="pj-cat">{p?.category}</span>
          <h3>{p?.title}</h3>
          <p>{p?.description}</p>
          {p && CREDITS[p.id] && <p className="pj-credit">{CREDITS[p.id]}</p>}
          {p?.link && (
            <a href={p.link} target={String(p.link).includes("discography") ? undefined : "_blank"} rel="noopener noreferrer">
              {String(p.link).includes("discography") ? "前往 DISCOGRAPHY →" : "查看貼文 →"}
            </a>
          )}
        </div>
        <div className="pj-pnav">
          <button type="button" className="pv" onClick={() => jump(-1)}><span className="ar">←</span><span><small>上一個案子</small><b>{prevP?.title}</b></span></button>
          <button type="button" className="nx" onClick={() => jump(1)}><span><small>下一個案子</small><b>{nextP?.title}</b></span><span className="ar">→</span></button>
        </div>
      </div>
    </Layout>
  );
}
