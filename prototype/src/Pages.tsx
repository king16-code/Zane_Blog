import { useCallback, useEffect, useRef, useState, type ChangeEvent, type CSSProperties, type FormEvent, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import CursorGrid from "./components/CursorGrid";
import { GRID_FX } from "./gridConfig";
import { KAPREKAR_6174_CODE } from "./noteCode";

type NoteSection = "study" | "life";
type PageProps = { view: "games" | "non-games" | "notes" | "about" | "friends" | "contact"; noteSection: NoteSection };

function PageTop() {
  return (
    <div className="page-top">
      <a className="page-brand" href="#/home" aria-label="回到首页">
        <span>Z</span>
        <b>ZANE-ALPHA</b>
        <small>PLAYER PAGES</small>
      </a>
      <a className="return-card" href="#portal">← 返回牌组</a>
    </div>
  );
}

function PageHeader({ kicker, title, en, children }: { kicker: string; title: string; en: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      <p className="page-kicker">{kicker}</p>
      <h1>{title}</h1>
      <span className="page-en" aria-hidden="true">{en}</span>
      {children ? <p className="page-lead">{children}</p> : null}
    </header>
  );
}

function PageFoot() {
  return (
    <footer className="page-foot">
      <span>© 2026 ZANE-ALPHA</span>
      <span>用 AI 和代码把想法做成能玩的作品</span>
      <a href="#portal">回到牌组 ↑</a>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* WORKS · split into two independent boards                               */
/* ------------------------------------------------------------------ */
type Work = { no: string; kind: string; emblem: string; accent: string; title: string; lead: string; role: string; tags: string[]; points: string[]; foot: string; link?: string };

const gameWorks: Work[] = [
  {
    no: "01", kind: "TEAM QUEST · 网页游戏", emblem: "津", accent: "#ff9c87",
    title: "问津",
    lead: "静态交互解谜网页游戏 · 2026 · 三人团队。校级赛晋级、进入省赛，未获奖；公开截图与试玩链接尚缺。",
    role: "参与策划 · 玩法微调建议 · 剧情完善",
    tags: ["网页游戏", "交互解谜", "三人团队"],
    points: [
      "我在团队里的位置：参与策划、提出玩法微调建议、把剧情改得更合理、更完整。",
      "另外两位队友：一位负责总策划与答辩视频，一位参与答辩 PPT。",
      "不把“校赛晋级、进入省赛”写成获奖；也不虚构试玩地址。",
    ],
    foot: "公开状态：作品说明可公开 · 截图 / 试玩待补",
  },
  {
    no: "02", kind: "AI LINK TEST · 接入实验", emblem: "雷", accent: "#ffa985",
    title: "雷霆战机",
    lead: "Unity × DeepSeek 接入测试。代码由 DeepSeek 生成，我负责把生成的部分接进 Unity，并完成联调。",
    role: "Unity 与 DeepSeek 的接入 / 联调",
    tags: ["Unity", "C#", "DeepSeek"],
    points: [
      "角色是“中间那个媒婆”：负责接入与联调，不冒充手写代码主角。",
      "这是一次 AI 接入实验，不包装成成熟上线游戏。",
      "仓库公开：Three_Zhuge_Liangs（C# / Unity），含「雷霆战机初版」提交。",
    ],
    foot: "公开仓库：github.com/king16-code/Three_Zhuge_Liangs",
    link: "https://github.com/king16-code/Three_Zhuge_Liangs",
  },
];

const nonGameWorks: Work[] = [
  {
    no: "01", kind: "COURSE BUILD · 硬件装置", emblem: "51", accent: "#ffb36a",
    title: "基于 8×8 点阵与 DS18B20 的温度表情显示系统",
    lead: "C 语言课程设计 · 2026.12.21 当天开始并完成。用 DS18B20 读温度，8×8 点阵显示表情，三位数码管同步报数。",
    role: "独立完成 · AI 辅助",
    tags: ["STC89C52RC", "DS18B20", "8×8 点阵", "三位共阴数码管", "C 语言"],
    points: [
      "低于 22℃ 雪花 v7 两帧循环；22–26℃ 笑脸 v2；高于 26℃ 火焰 v25 十帧循环。",
      "加入 0.2℃ 回差，避免温度在阈值附近时表情来回跳。",
      "等待 DS18B20 约 750ms 转换时不用空等：主循环 70 遍 ShowStep() 继续扫描；整帧重复扫描 12 次解决最后一列偏亮。",
      "AI 辅助，不写成“纯手写”：我下指令，并按自己的审美优化显示效果。",
    ],
    foot: "证据状态：已收到报告 + 视频 · 待脱敏公开",
  },
];

function WorkBoard({ title, kicker, en, items, layout }: { title: string; kicker: string; en: string; items: Work[]; layout: "games" | "non-games" }) {
  return (
    <>
      <PageTop />
      <PageHeader kicker={kicker} title={title} en={en} />
      <div className={`works-grid works-grid-${layout}`}>
        {items.map((w) => (
          <article className="work-card" key={w.title} style={{ "--accent": w.accent } as CSSProperties}>
            <div className="work-top">
              <span className="work-no">{w.no}</span>
              <span className="work-kind">{w.kind}</span>
            </div>
            <div className="work-emblem" aria-hidden="true">{w.emblem}</div>
            <h2>{w.title}</h2>
            <p className="work-lead">{w.lead}</p>
            <div className="work-facts">
              <span>MY ROLE / 我的位置</span>
              <strong>{w.role}</strong>
            </div>
            <ul className="work-points">
              {w.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="tag-row">{w.tags.map((t) => <span key={t}>{t}</span>)}</div>
            <div className="work-foot">
              {w.link ? <a href={w.link} target="_blank" rel="noreferrer">{w.foot} ↗</a> : <span>{w.foot}</span>}
            </div>
          </article>
        ))}
      </div>
      <PageFoot />
    </>
  );
}

function GamesPage() {
  return <WorkBoard title="游戏作品" kicker="GAME WORKS / 游戏牌组" en="PLAYABLE WORLDS · COLLECTION" items={gameWorks} layout="games" />;
}

function NonGamesPage() {
  return <WorkBoard title="非游戏作品" kicker="NON-GAME WORKS / 造物牌组" en="OTHER BUILDS · COLLECTION" items={nonGameWorks} layout="non-games" />;
}

/* ------------------------------------------------------------------ */
/* NOTES                                                              */
/* ------------------------------------------------------------------ */
type NoteCategory = "学习手记" | "生活随想";
type Note = { id: string; title: string; category: NoteCategory; body: string; createdAt: string; updatedAt: string };
type NoteDraft = { id: string | null; title: string; category: NoteCategory; body: string };

const NOTE_CATS: NoteCategory[] = ["学习手记", "生活随想"];
const NOTE_COLOR: Record<NoteCategory, string> = { "学习手记": "#ffd58b", "生活随想": "#ffc3ee" };
const NOTE_SECTIONS: { key: NoteSection; category: NoteCategory; en: string }[] = [
  { key: "study", category: "学习手记", en: "STUDY NOTES" },
  { key: "life", category: "生活随想", en: "LIFE NOTES" },
];
const NOTE_KEY = "zane-alpha-notes-v1";

type PublishedNote = {
  id: string;
  category: string;
  date: string;
  accent: string;
  title: string;
  paragraphs: string[];
  code?: string;
  fullCode?: string;
  codeFile?: string;
};

const publishedNotes: PublishedNote[] = [
  {
    id: "cuxin-is-not-an-accident",
    category: "学习手记",
    date: "2026.10.22",
    accent: "#ffd58b",
    title: "粗心从来不是借口",
    paragraphs: [
      "很多人把粗心当成单纯的运气不好、偶然失误，并且认为它和真正的能力无关。",
      "我认为粗心从来不是单独的缺点，它是个人综合总能力输出的最终结果。粗心和细心不是对立关系，它们只是个人稳定度与自我调控能力的连续状态。",
      "没有人可以完全不犯错，出错是人类认知的固有属性。每个人都有自己的容错空间，而容错本身，也是能力的一部分。",
      "我们所有的练习、努力、积累，从来不是为了彻底消灭错误——没有人能永远零失误。我们真正在做的，是不断缩小自己的容错范围，降低粗心而失误的发生概率。",
      "哪怕是瞬时走神、疲惫失误、瞬间笔误，都不是纯粹的随机意外。它反映了你专注力、状态调控、快速回稳的内在能力。考满分的人，不是脑子里从没出错，而是在思考过程中，提前发现、修正、拦截了自己的错误。",
      "所以，粗心从来不是借口，它是真实的能力反馈。成长，就是不断稳定心态、优化思维习惯、一点点压缩自己的容错空间。",
    ],
  },
  {
    id: "courage-creates-opportunity",
    category: "生活随想",
    date: "2026.12.16",
    accent: "#ffc3ee",
    title: "勇气创造机遇",
    paragraphs: [
      "大多数人失败，并不是因为能力不足，而是因为缺少勇气。",
      "课堂上，我们都见过这样的场景：老师给出取得好成绩、获得奖励或展示自己的宝贵机会。风险很小，回报也很明确，但几乎没有人举手。",
      "为什么？",
      "不是因为我们答不出问题，而是因为我们害怕。我们害怕被注视，害怕犯错，害怕在众人面前感到尴尬。于是，我们选择待在舒适区里。不被注意，似乎很安全。但安全永远不会带来成长。",
      "很多人一辈子都在等待自己“准备充分”。他们等到自己完美无缺，等到没有人能够批评自己。但事实是，你永远不会觉得自己完全准备好了。",
      "能力并不是在你变得优秀之后才显现出来的。只有当你选择展现自己时，别人才会看到你的能力。",
      "如果你有实力，却从不展示，就不会有人知道你有多优秀。如果你总是保持低调，就只会被淹没在人群中。你可能不得不付出极大的努力，远比其他人更加努力，才能获得一点点关注。这是成长最缓慢、最被动的方式。",
      "当别人犹豫时，你向前一步；当别人沉默时，你选择发声；当别人拒绝挑战时，你接受挑战。",
      "当然我们不会盲目追逐机会。我们会客观地审视自己，清楚自己能够做什么。然后，我们抓住机会，在实践中锻炼，变得更加强大。",
      "不愿走出舒适区的人，终将被自己限制。他们会不断后悔：为什么当时没有尝试？为什么错过了机会？为什么选择沉默？",
      "勇气并不是毫无畏惧，而是即使感到紧张，也依然采取行动。",
      "展现你的能力，抓住你的机会。不要等待别人发现你，要在众人面前发现自己。",
    ],
  },
  {
    id: "kaprekar-6174-black-hole",
    category: "学习手记",
    date: "2026.12.28",
    accent: "#ffb36a",
    title: "6174 数字黑洞：用 qsort 模拟卡普雷卡尔变换",
    paragraphs: [
      "今天做的是「6174 数字黑洞」，也叫卡普雷卡尔变换。题意：给 k 组四位数，把四个数字分别排成降序与升序，用大数减小数，再把差按同样的方法继续算，直到得到 6174，输出需要多少次。",
      "用程序核对了几组：1234 → 3 次；3524 → 3 次；2111 → 5 次。",
      "我用的是直接模拟。用 char s[5] 保存四位数字并多留一个位置放 '\\0'，这样就可以用 strcmp(s, \"6174\") 判断是否结束。读取每组前先用一个字符吃掉上一行留下的换行，否则 %c 会把换行也当成数字读进去。",
      "每一轮都要准备两份数组 a[4] 和 b[4]。数组不能直接赋值——char a = s 既不是拷贝，类型也不对应，要用循环逐位复制。然后用 qsort(a, 4, sizeof(char), L321) 排成降序，qsort(b, 4, sizeof(char), L123) 排成升序。L123 和 L321 只是函数名，比较函数里 return 的方向要和升降序一致。",
      "差值用 c_to_c 拆回四个字符：从个位开始取 '0' + jian % 10，再 jian /= 10。这样差不足四位时也会补上前导零（例如 0999），下一轮仍然按四位数处理。",
      "我在注释里记下了几种错法：是 char a = s 而不是逐位复制；qsort 的元素大小写成 sizeof(int) 而不是 sizeof(char)；还有写 jian /= 10 时漏掉等号。这些细节会直接让结果出错。",
    ],
    code: "while (strcmp(s, \"6174\") != 0) {\n    cnt++;\n    char a[4] = {0}, b[4] = {0};\n    for (int y = 0; y < 4; y++) {\n        a[y] = s[y];\n        b[y] = s[y];\n    }\n    qsort(a, 4, sizeof(char), L321); // 降序\n    qsort(b, 4, sizeof(char), L123); // 升序\n    c_to_c(a, b, s);\n}",
    fullCode: KAPREKAR_6174_CODE,
    codeFile: "main.c",
  },
];

// Read both the new categories and the old ones. Old local drafts are kept, never discarded:
// 学习小记 → 学习手记, and 制作手记 is folded into 学习手记 as the two-board taxonomy.
function normalizeCategory(value: unknown): NoteCategory | null {
  if (value === "生活随想") return "生活随想";
  if (value === "学习手记" || value === "学习小记" || value === "制作手记") return "学习手记";
  return null;
}

function normalizeNote(value: unknown): Note | null {
  if (typeof value !== "object" || value === null) return null;
  const n = value as Partial<Note>;
  const category = normalizeCategory(n.category);
  if (!category || typeof n.id !== "string" || typeof n.title !== "string" || typeof n.body !== "string"
    || typeof n.createdAt !== "string" || typeof n.updatedAt !== "string") return null;
  return { id: n.id, title: n.title, category, body: n.body, createdAt: n.createdAt, updatedAt: n.updatedAt };
}

function readNotes(): Note[] {
  try {
    const raw = window.localStorage.getItem(NOTE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(normalizeNote).filter((n): n is Note => n !== null) : [];
  } catch {
    return [];
  }
}

function FullCodeDialog({ note, onClose, triggerRef }: { note: PublishedNote; onClose: () => void; triggerRef: RefObject<HTMLButtonElement | null> }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const [copied, setCopied] = useState<"ok" | "error" | null>(null);
  const source = note.fullCode ?? "";
  const lines = source.split("\n");
  const file = note.codeFile ?? "main.c";

  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);

  useEffect(() => {
    const previousBody = document.body.style.overflow;
    const previousHtml = document.documentElement.style.overflow;
    const pageRoot = document.querySelector<HTMLElement>(".page");
    const rail = document.querySelector<HTMLElement>(".side-directory");
    const railWasHidden = rail?.getAttribute("aria-hidden");
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    pageRoot?.setAttribute("inert", "");
    rail?.setAttribute("aria-hidden", "true");
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const nodes = Array.from(root.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'))
        .filter((el) => el.getClientRects().length > 0);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !root.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousBody;
      document.documentElement.style.overflow = previousHtml;
      pageRoot?.removeAttribute("inert");
      if (rail) {
        if (railWasHidden == null) rail.removeAttribute("aria-hidden");
        else rail.setAttribute("aria-hidden", railWasHidden);
      }
      window.setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 0);
    };
  }, [triggerRef]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(source);
      setCopied("ok");
    } catch {
      try {
        const box = document.createElement("textarea");
        box.value = source;
        box.style.position = "fixed";
        box.style.opacity = "0";
        document.body.appendChild(box);
        box.select();
        const ok = document.execCommand("copy");
        box.remove();
        setCopied(ok ? "ok" : "error");
      } catch {
        setCopied("error");
      }
    }
    window.setTimeout(() => setCopied(null), 1800);
  };

  return createPortal(
    <div className="code-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onCloseRef.current(); }}>
      <div className="code-window" role="dialog" aria-modal="true" aria-labelledby="full-code-title" ref={dialogRef}>
        <div className="code-window-bar">
          <div className="code-window-dots" aria-hidden="true"><i /><i /><i /></div>
          <div className="code-window-title">
            <span className="code-window-glyph" aria-hidden="true">{"</>"}</span>
            <strong id="full-code-title">{file}</strong>
            <small>C · {lines.length} 行</small>
          </div>
          <div className="code-window-actions">
            <button type="button" className={`code-copy${copied === "ok" ? " is-copied" : ""}`} onClick={copyCode}>
              {copied === "ok" ? "已复制 ✓" : copied === "error" ? "复制失败" : "复制代码"}
            </button>
            <button type="button" className="code-close" ref={closeRef} onClick={() => onCloseRef.current()} aria-label="关闭代码窗口">×</button>
          </div>
        </div>
        <pre className="code-scroll" tabIndex={0} aria-label={`${file} 完整代码，共 ${lines.length} 行`}>
          <code>
            {lines.map((line, i) => (
              <span className="code-line" key={i}>
                <span className="code-line-no" aria-hidden="true">{i + 1}</span>
                <span className="code-line-text">{line || " "}</span>
              </span>
            ))}
          </code>
        </pre>
        <div className="code-window-foot">
          <span>READ ONLY · 完整源代码</span>
          <span><kbd>Esc</kbd> 关闭 · 可滚动查看</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function NotesPage({ noteSection }: { noteSection: NoteSection }) {
  const [notes, setNotes] = useState<Note[]>(readNotes);
  const [draft, setDraft] = useState<NoteDraft | null>(null);
  const [storageOk, setStorageOk] = useState(true);
  const [openCodeId, setOpenCodeId] = useState<string | null>(null);
  const codeTriggerRef = useRef<HTMLButtonElement>(null);
  const activeCategory: NoteCategory = noteSection === "study" ? "学习手记" : "生活随想";
  const visiblePublished = publishedNotes.filter((n) => n.category === activeCategory);
  const visibleDrafts = notes.filter((n) => n.category === activeCategory);
  const activeDraft = draft && draft.category === activeCategory ? draft : null;
  const openCodeNote = publishedNotes.find((n) => n.id === openCodeId && n.fullCode);
  const closeCode = useCallback(() => setOpenCodeId(null), []);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTE_KEY, JSON.stringify(notes));
      setStorageOk(true);
    } catch {
      setStorageOk(false);
    }
  }, [notes]);

  const startNew = () => setDraft({ id: null, title: "", category: activeCategory, body: "" });
  const startEdit = (note: Note) => setDraft({ id: note.id, title: note.title, category: note.category, body: note.body });

  const saveDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft) return;
    const title = draft.title.trim();
    if (!title) return;
    const now = new Date().toISOString();
    if (draft.id) {
      setNotes((prev) => prev.map((n) => n.id === draft.id
        ? { ...n, title, category: draft.category, body: draft.body.trim(), updatedAt: now }
        : n));
    } else {
      const id = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `note-${Date.now()}`;
      setNotes((prev) => [{ id, title, category: draft.category, body: draft.body.trim(), createdAt: now, updatedAt: now }, ...prev]);
    }
    setDraft(null);
  };

  const removeNote = (note: Note) => {
    if (!window.confirm(`删除《${note.title}》？删除后不能撤销。`)) return;
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
    if (draft?.id === note.id) setDraft(null);
  };

  const exportNotes = () => {
    const blob = new Blob([JSON.stringify(notes, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "zane-alpha-notes-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importNotes = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!Array.isArray(parsed)) throw new Error("not an array");
      const incoming = parsed.map(normalizeNote).filter((n): n is Note => n !== null);
      if (incoming.length !== parsed.length) throw new Error("invalid note");
      if (notes.length && !window.confirm("导入会替换当前所有手记，继续？")) return;
      setNotes(incoming);
      setDraft(null);
    } catch {
      window.alert("导入失败：请选择由「导出备份」生成的 JSON 文件。");
    } finally {
      event.target.value = "";
    }
  };

  return (
    <>
      <PageTop />
      <PageHeader kicker="FIELD NOTES / 手记牌组" title="手记" en="FIELD NOTES · ESSAYS & DRAFTS" />
      <nav className="notes-switch" aria-label="手记分类">
        {NOTE_SECTIONS.map((section, i) => {
          const active = section.key === noteSection;
          const count = publishedNotes.filter((n) => n.category === section.category).length;
          return (
            <a key={section.key} href={`#/notes/${section.key}`} className={`notes-switch-btn${active ? " is-active" : ""}`} aria-current={active ? "page" : undefined}>
              <span className="notes-switch-no">0{i + 1}</span>
              <span className="notes-switch-copy"><small>{section.en}</small><b>{section.category}</b></span>
              <span className="notes-switch-count">{String(count).padStart(2, "0")}</span>
            </a>
          );
        })}
      </nav>
      {visiblePublished.map((n) => (
        <article className="published-note" key={n.id} style={{ "--accent": n.accent } as CSSProperties}>
          <div className="published-head">
            <span>{n.category}</span>
            <time dateTime={n.date.replaceAll(".", "-")}>{n.date}</time>
            <i>ESSAY / 手记</i>
          </div>
          <h2>{n.title}</h2>
          <div className="published-body">
            {n.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          {n.code ? <pre className="published-code"><code>{n.code}</code></pre> : null}
          {n.fullCode ? (
            <button ref={codeTriggerRef} type="button" className="code-launcher" aria-haspopup="dialog" onClick={() => setOpenCodeId(n.id)}>
              <span className="code-launcher-glyph" aria-hidden="true">{"</>"}</span>
              <span className="code-launcher-copy"><small>FULL SOURCE / 只读源文件</small><b>查看完整代码</b></span>
              <span className="code-launcher-file">{n.codeFile} · {n.fullCode.split("\n").length} 行</span>
              <span className="code-launcher-arrow" aria-hidden="true">→</span>
            </button>
          ) : null}
          <footer>— Zane-Alpha</footer>
        </article>
      ))}
      <div className="notes-toolbar">
        <div>
          <strong>{visibleDrafts.length ? `${visibleDrafts.length} 篇本机草稿` : "还没有本机草稿"}</strong>
          <small>{storageOk ? `当前小板块：${activeCategory} · 仅保存在本机浏览器 · 未发布` : "浏览器禁用了本地存储，仅本会话有效"}</small>
        </div>
        <div className="notes-actions">
          <button className="note-btn primary" type="button" onClick={startNew}>＋ 写一篇手记</button>
          <button className="note-btn" type="button" onClick={exportNotes}>导出备份 JSON</button>
          <label className="note-btn">导入备份<input type="file" accept="application/json,.json" onChange={importNotes} /></label>
        </div>
      </div>

      {activeDraft ? (
        <form className="note-editor" onSubmit={saveDraft}>
          <div className="note-editor-head">
            <h2>{activeDraft.id ? "编辑手记" : "写一篇新手记"}</h2>
            <button type="button" onClick={() => setDraft(null)}>取消</button>
          </div>
          <div className="note-editor-row">
            <label>分类
              <select value={activeDraft.category} onChange={(e) => setDraft({ ...activeDraft, category: e.target.value as NoteCategory })}>
                {NOTE_CATS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="grow">标题
              <input autoFocus required maxLength={80} value={activeDraft.title} placeholder="给这篇手记起个标题"
                onChange={(e) => setDraft({ ...activeDraft, title: e.target.value })} />
            </label>
          </div>
          <label className="note-body-label">正文
            <textarea rows={9} maxLength={20000} value={activeDraft.body} placeholder="写想法、踩过的坑、做过的小实验……"
              onChange={(e) => setDraft({ ...activeDraft, body: e.target.value })} />
          </label>
          <div className="note-editor-foot">
            <small>保存后只在这个浏览器里；不会自动公开。建议定期导出备份。</small>
            <button className="note-btn primary" type="submit">{activeDraft.id ? "保存修改" : "保存手记"}</button>
          </div>
        </form>
      ) : null}

      {visibleDrafts.length === 0 && !activeDraft ? (
        <div className="notes-empty">
          <span>EMPTY · {NOTE_SECTIONS.find((s) => s.key === noteSection)?.en}</span>
          <h2>这里还没有本机草稿。</h2>
          <p>点「写一篇手记」写下当前小板块的草稿，或导出 JSON 备份。</p>
          <button className="note-btn primary" type="button" onClick={startNew}>＋ 写一篇草稿</button>
        </div>
      ) : null}

      {visibleDrafts.length ? (
        <div className="notes-grid">
          {visibleDrafts.map((n) => (
            <article className="note-card note-entry" key={n.id} style={{ "--accent": NOTE_COLOR[n.category] } as CSSProperties}>
              <div className="note-top"><span>{n.category}</span><time dateTime={n.updatedAt}>{n.updatedAt.slice(0, 10).replaceAll("-", ".")}</time></div>
              <h2>{n.title}</h2>
              <p>{n.body.trim() ? n.body.replace(/\s+/g, " ").slice(0, 120) : "还没有正文，点「编辑」继续写。"}</p>
              <div className="note-foot note-entry-actions">
                <button type="button" onClick={() => startEdit(n)}>编辑</button>
                <button type="button" className="danger" onClick={() => removeNote(n)}>删除</button>
              </div>
            </article>
          ))}
        </div>
      ) : null}
      {openCodeNote ? <FullCodeDialog note={openCodeNote} onClose={closeCode} triggerRef={codeTriggerRef} /> : null}
      <PageFoot />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* ABOUT                                                              */
/* ------------------------------------------------------------------ */
function AboutPage() {
  return (
    <>
      <PageTop />
      <PageHeader kicker="ABOUT / 角色档案" title="关于我" en="PLAYER FILE · 01" />
      <div className="about-grid">
        <aside>
          <div className="profile-card">
            <div className="profile-photo"><img src="/avatar.jpg" alt="Zane-Alpha 的头像" /><span>PLAYER FILE / 01</span></div>
            <h2>Zane-Alpha</h2>
            <p>软件工程 · 2030 届</p>
            <div className="profile-tags"><span>交互作品</span></div>
          </div>
        </aside>
        <div className="about-body">
          <section>
            <h2><small>01</small>我想成为什么样的人</h2>
            <p>我是 Zane-Alpha，软件工程专业 2030 届学生。对交互作品和 AI 辅助开发有兴趣。</p>
            <p>现在正在学习 C 语言、数据结构、前端基础和 Vibe Coding；未来希望成为能独立完成前后端开发的全栈开发者。先从基础和完整的小项目开始。</p>
          </section>
          <section>
            <h2><small>02</small>现在学到哪了</h2>
            <p className="muted">不用星级或百分比包装自己。只写现在能做什么、还在学什么。</p>
            <ul className="skill-list">
              <li><b>C 语言</b><span>有基础开发能力；文件部分还没怎么学</span></li>
              <li><b>数据结构</b><span>学过线性结构；题做得不多，还不算熟练</span></li>
              <li><b>Python</b><span>目标是能读懂代码；想为学 Agent 打基础</span></li>
              <li><b>前端基础</b><span>正在学；在 AI 小游戏里接触过 HTML 与 JS</span></li>
              <li><b>Vibe Coding</b><span>用 DeepSeek 做过小游戏与 Unity 接入测试</span></li>
            </ul>
          </section>
          <section>
            <h2><small>03</small>我怎么看 AI 和作品</h2>
            <p>我不把 AI 生成的东西冒充成自己手写的。用过 DeepSeek 做游戏，也测试过把它和 Unity 接起来；在 51 点阵项目里，我负责下指令，并按自己的审美调显示效果。哪些是 AI 做的、我又做了什么，都会在作品里写清楚。</p>
          </section>
          <section>
            <h2><small>04</small>我还想留下什么</h2>
            <p>希望通过手记，留下学习中的小发现、踩过的坑和每天的轨迹。</p>
            <p className="about-sign">这就是现在的我。 — Zane-Alpha</p>
          </section>
        </div>
      </div>
      <PageFoot />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* CONTACT                                                            */
/* ------------------------------------------------------------------ */
const EMAIL = "2141911338@qq.com";

function ContactPage() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const box = document.createElement("textarea");
      box.value = EMAIL;
      document.body.appendChild(box);
      box.select();
      document.execCommand("copy");
      box.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <>
      <PageTop />
      <PageHeader kicker="OPEN CHANNEL / 联系" title="说个“你好”" en="CONTACT · OPEN CHANNEL" />
      <div className="contact-grid">
        <div className="email-card">
          <small>EMAIL / 最直接的方式</small>
          <a href={`mailto:${EMAIL}`}>{EMAIL} <span>↗</span></a>
          <div className="email-row">
            <button type="button" onClick={copy}>{copied ? "已复制 ✓" : "复制邮箱"}</button>
            <span>点击地址即可打开邮件客户端</span>
          </div>
        </div>
        <div className="contact-links">
          <a href="https://github.com/king16-code" target="_blank" rel="noreferrer"><i>GH</i><span><small>GITHUB / 代码与仓库</small><b>github.com/king16-code</b></span><em>↗</em></a>
          <a href="https://space.bilibili.com/2027916632" target="_blank" rel="noreferrer"><i>B</i><span><small>BILIBILI / 哔哩哔哩</small><b>space.bilibili.com/<wbr />2027916632</b></span><em>↗</em></a>
          <a href="https://leetcode.cn/u/6racious-yonathxgy/" target="_blank" rel="noreferrer"><i>LC</i><span><small>LEETCODE / 做题记录</small><b>6racious-yonathxgy</b></span><em>↗</em></a>
          <a href="#/games"><i>G</i><span><small>GAME WORKS / 游戏作品</small><b>问津 · 雷霆战机</b></span><em>→</em></a>
          <a href="#/non-games"><i>N</i><span><small>NON-GAME / 非游戏作品</small><b>51 点阵温度表情系统</b></span><em>→</em></a>
        </div>
      </div>
      <div className="page-note">
        <span>WELCOME / 欢迎交流</span>
        <p>项目交流 · 学习心得 · 游戏制作 · 一起做点东西</p>
      </div>
      <PageFoot />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* FRIENDS                                                            */
/* ------------------------------------------------------------------ */
function FriendsPage() {
  return (
    <>
      <PageTop />
      <PageHeader kicker="ALLIANCE / 友链" title="友链" en="FRIENDS · ALLIANCE" />
      <div className="friends-wrap">
        <a className="friend-card" href="http://qa621.github.io" target="_blank" rel="noreferrer">
          <div className="friend-seal" aria-hidden="true"><span>Q</span></div>
          <div className="friend-copy">
            <small>FRIEND 01 / QIU'S STATION</small>
            <h2>Qiu 的小站</h2>
            <p>记录学习，收藏灵感，做喜欢的游戏。</p>
            <b>qa621.github.io <span>↗</span></b>
          </div>
          <div className="friend-visit">VISIT <span>→</span></div>
        </a>
      </div>
      <PageFoot />
    </>
  );
}

export default function PageView({ view, noteSection }: PageProps) {
  return (
    <main className={`page page-${view}`}>
      <div className="page-grid" aria-hidden="true">
        <CursorGrid {...GRID_FX} />
      </div>
      <div className="page-shell">
        {view === "games" && <GamesPage />}
        {view === "non-games" && <NonGamesPage />}
        {view === "notes" && <NotesPage noteSection={noteSection} />}
        {view === "about" && <AboutPage />}
        {view === "friends" && <FriendsPage />}
        {view === "contact" && <ContactPage />}
      </div>
    </main>
  );
}
