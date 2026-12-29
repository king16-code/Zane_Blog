import { useEffect, useState, type CSSProperties } from "react";
import HoloCard from "./components/HoloCard";
import CrystalizedBall from "./components/CrystalizedBall";
import CursorGrid from "./components/CursorGrid";
import PageView from "./Pages";
import { GRID_FX } from "./gridConfig";

// 亮粉给卡面加质感，但不能盖住标题和说明。本轮再对半降低。
const HOLO_FX = {
  intensity: 0.24,
  edgeSparkle: 0.19,
  glare: 0.13,
} as const;

type View = "home" | "games" | "non-games" | "notes" | "about" | "friends" | "contact";
type NoteSection = "study" | "life";
type RouteState = { view: View; noteSection: NoteSection };

type Section = {
  label: string;
  en: string;
  kind: string;
  sub: string;
  image: string;
  accent: string;
  deep: string;
  view: Exclude<View, "home">;
  href: string;
  cardClass?: string;
};

// 删掉成长、把原来的作品拆成游戏 / 非游戏后，牌组仍是六张。
const sections: Section[] = [
  { label: "游戏作品", en: "GAMES", kind: "GAME WORKS · 游戏牌组", sub: "问津 · 雷霆战机 · 交互与实验", image: "/cards/games.png", accent: "#ff9c87", deep: "#3b1624", view: "games", href: "#/games" },
  { label: "非游戏作品", en: "BUILD", kind: "NON-GAME · 造物牌组", sub: "51 点阵温度表情系统 · 课程设计", image: "/cards/non-games.png", accent: "#ffd58b", deep: "#2b1a2f", view: "non-games", href: "#/non-games", cardClass: "card-label-long" },
  { label: "手记", en: "NOTES", kind: "SPELL · 秘典书阁", sub: "学习手记 · 生活随想", image: "/cards/notes.png", accent: "#dcb8ff", deep: "#1d184b", view: "notes", href: "#/notes/study" },
  { label: "关于我", en: "ABOUT", kind: "HERO · 英雄档案", sub: "角色档案 · 能力事实与方向", image: "/cards/about.png", accent: "#ffd09a", deep: "#32182e", view: "about", href: "#/about" },
  { label: "友链", en: "FRIENDS", kind: "ALLIANCE · 旅人契约", sub: "朋友的小站 · 去更大的世界看看", image: "/cards/friends.png", accent: "#ffd58b", deep: "#192447", view: "friends", href: "#/friends" },
  { label: "联系", en: "CONTACT", kind: "SIGNAL · 信使徽记", sub: "邮箱 · GitHub · B站 · LeetCode", image: "/cards/contact.png", accent: "#d3ccff", deep: "#1a1e4c", view: "contact", href: "#/contact" },
];

function replaceHash(hash: string) {
  window.history.replaceState(null, "", hash);
}

function readRoute(): RouteState {
  const hash = window.location.hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  if (hash === "works") {
    replaceHash("#/games");
    return { view: "games", noteSection: "study" };
  }
  if (hash === "growth") {
    replaceHash("#/home");
    return { view: "home", noteSection: "study" };
  }
  if (hash === "notes" || hash === "") {
    if (hash === "notes") replaceHash("#/notes/study");
    return { view: hash === "notes" ? "notes" : "home", noteSection: "study" };
  }
  if (hash === "notes/study") return { view: "notes", noteSection: "study" };
  if (hash === "notes/life") return { view: "notes", noteSection: "life" };
  if (hash === "games" || hash === "non-games" || hash === "about" || hash === "friends" || hash === "contact") {
    return { view: hash, noteSection: "study" };
  }
  return { view: "home", noteSection: "study" };
}

function SideDirectory({ view, noteSection }: { view: View; noteSection: NoteSection }) {
  return (
    <nav className="side-directory" aria-label="页面目录">
      {sections.map((s) => {
        const active = s.view === view;
        const href = s.view === "notes" ? `#/notes/${view === "notes" ? noteSection : "study"}` : s.href;
        return (
          <a
            key={s.view}
            href={href}
            className={active ? "is-current" : undefined}
            aria-current={active ? "page" : undefined}
            aria-label={active ? `当前目录：${s.label}` : `跳转到${s.label}`}
          >
            <span className="side-directory-tag" aria-hidden="true">{s.label}</span>
            <span className="side-directory-line" aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(readRoute);
  useEffect(() => {
    const onHash = () => {
      const next = readRoute();
      setRoute(next);
      if (window.location.hash === "#portal") {
        window.setTimeout(() => document.getElementById("portal")?.scrollIntoView({ behavior: "smooth" }), 60);
      } else {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const view = route.view;
  return (
    <>
      <div className="world-backdrop" aria-hidden="true">
        <img src="/landing.png" alt="" />
      </div>
      {view === "home" ? (
        <>
      <section className="landing" id="top" aria-label="Zane-Alpha 首页封面">
        <div className="landing-grid" aria-hidden="true">
          <CursorGrid {...GRID_FX} />
        </div>
        <div className="landing-stage">
          <img
            className="landing-foreground"
            src="/landing-foreground.png"
            alt="你好，我是 Zane-Alpha。软件工程 2030 届。正在学习 C 语言、数据结构与前端基础，用 AI 和代码把想法做成能玩的作品。"
          />
          <div className="mobile-hero">
            <p className="mh-kicker">SOFTWARE ENGINEERING / CLASS OF 2030</p>
            <p className="mh-hello">你好，我是</p>
            <h1 className="mh-title"><span>Zane</span><strong>-Alpha</strong><i>.</i></h1>
            <img className="mh-avatar" src="/avatar.jpg" alt="Zane-Alpha 的头像" />
            <p className="mh-role">软件工程 · 2030 届</p>
            <p className="mh-copy">正在学习 C 语言、数据结构与前端基础，<br />用 AI 和代码把想法做成能玩的作品。</p>
          </div>
          <div
            className="orb-mount"
            role="img"
            aria-label="绿色全息晶球：移动鼠标会带动粒子，点击晶球会触发一次能量脉冲"
          >
            <CrystalizedBall
              color="#0ce42d"
              particleShape="round"
              size={0.82}
              speed={1}
              interactive
              hoverStrength={0.9}
              intro
            />
          </div>
          <a className="scroll-hint" href="#portal">
            <span>向下翻 · 选一张牌</span>
            <i aria-hidden="true">↓</i>
          </a>
        </div>
      </section>

      <section id="portal" className="portal" aria-label="选择一张牌">
        <CursorGrid className="portal-grid" {...GRID_FX} />
        <div className="portal-inner">
          <p className="eyebrow">CHOOSE A CARD / 选择一张牌</p>
          <div className="deck">
            {sections.map((s, i) => (
              <a
                className="nav-card"
                key={s.label}
                style={{ "--accent": s.accent, "--deep": s.deep } as CSSProperties}
                href={s.href}
                aria-label={`进入${s.label}板块`}
              >
                <HoloCard
                  image={s.image}
                  preset="glitter"
                  radius={22}
                  tiltMax={24}
                  width={300}
                  intensity={HOLO_FX.intensity}
                  edgeSparkle={HOLO_FX.edgeSparkle}
                  glare={HOLO_FX.glare}
                  hoverScale={1.05}
                  foilColor={s.accent}
                  alt=""
                >
                  {/* 外框、名称牌、说明全部作为 HoloCard 的 children 放进转动层，
                      指针倾斜时与牌身一起旋转，不再各转各的。 */}
                  <span className={`battle-frame${s.cardClass ? ` ${s.cardClass}` : ""}`} aria-hidden="true">
                    <span className="card-cost">{String(i + 1).padStart(2, "0")}</span>
                    <span className="card-nameplate">
                      <b>{s.label}</b>
                      <small>{s.en}</small>
                      <i>✦</i>
                    </span>
                    <span className="card-bottom">
                      <span className="card-kind">{s.kind}</span>
                      <span className="card-desc">{s.sub}</span>
                      <span className="card-action">
                        <span>选择此牌</span>
                        <b>PLAY  →</b>
                      </span>
                    </span>
                    <i className="corner tl" />
                    <i className="corner tr" />
                    <i className="corner bl" />
                    <i className="corner br" />
                  </span>
                </HoloCard>
              </a>
            ))}
          </div>
        </div>
      </section>
        </>
      ) : (
        <>
          <PageView view={view} noteSection={route.noteSection} />
          <SideDirectory view={view} noteSection={route.noteSection} />
        </>
      )}
    </>
  );
}
