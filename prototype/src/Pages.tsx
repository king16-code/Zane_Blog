import { useEffect, useState, type ChangeEvent, type CSSProperties, type FormEvent, type ReactNode } from "react";
import CursorGrid from "./components/CursorGrid";
import { GRID_FX } from "./gridConfig";

type PageProps = { view: "works" | "notes" | "growth" | "about" | "friends" | "contact" };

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
/* WORKS                                                              */
/* ------------------------------------------------------------------ */
const works = [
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
  {
    no: "02", kind: "TEAM QUEST · 网页游戏", emblem: "津", accent: "#ff9c87",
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
    no: "03", kind: "AI LINK TEST · 接入实验", emblem: "雷", accent: "#ffa985",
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

function WorksPage() {
  return (
    <>
      <PageTop />
      <PageHeader kicker="COLLECTION / 作品牌组" title="作品牌组" en="SELECTED WORKS · COLLECTION" />
      <div className="works-grid">
        {works.map((w) => (
          <article className="work-card" key={w.no} style={{ "--accent": w.accent } as CSSProperties}>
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

/* ------------------------------------------------------------------ */
/* NOTES                                                              */
/* ------------------------------------------------------------------ */
type NoteCategory = "制作手记" | "学习小记" | "生活随想";
type Note = { id: string; title: string; category: NoteCategory; body: string; createdAt: string; updatedAt: string };
type NoteDraft = { id: string | null; title: string; category: NoteCategory; body: string };

const NOTE_CATS: NoteCategory[] = ["制作手记", "学习小记", "生活随想"];
const NOTE_COLOR: Record<NoteCategory, string> = { "制作手记": "#dcb8ff", "学习小记": "#ffd58b", "生活随想": "#ffc3ee" };
const NOTE_KEY = "zane-alpha-notes-v1";

const publishedNotes = [
  {
    id: "cuxin-is-not-an-accident",
    category: "学习小记",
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
];

function isNote(value: unknown): value is Note {
  if (typeof value !== "object" || value === null) return false;
  const n = value as Partial<Note>;
  return typeof n.id === "string" && typeof n.title === "string" && typeof n.body === "string"
    && NOTE_CATS.includes(n.category as NoteCategory) && typeof n.createdAt === "string" && typeof n.updatedAt === "string";
}

function readNotes(): Note[] {
  try {
    const raw = window.localStorage.getItem(NOTE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isNote) : [];
  } catch {
    return [];
  }
}

function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(readNotes);
  const [draft, setDraft] = useState<NoteDraft | null>(null);
  const [storageOk, setStorageOk] = useState(true);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTE_KEY, JSON.stringify(notes));
      setStorageOk(true);
    } catch {
      setStorageOk(false);
    }
  }, [notes]);

  const startNew = () => setDraft({ id: null, title: "", category: "制作手记", body: "" });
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
      const incoming = parsed.filter(isNote);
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
      {publishedNotes.map((n) => (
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
          <footer>— Zane-Alpha</footer>
        </article>
      ))}
      <div className="notes-toolbar">
        <div>
          <strong>{notes.length ? `${notes.length} 篇本机草稿` : "还没有本机草稿"}</strong>
          <small>{storageOk ? "仅保存在本机浏览器 · 未发布" : "浏览器禁用了本地存储，仅本会话有效"}</small>
        </div>
        <div className="notes-actions">
          <button className="note-btn primary" type="button" onClick={startNew}>＋ 写一篇手记</button>
          <button className="note-btn" type="button" onClick={exportNotes}>导出备份 JSON</button>
          <label className="note-btn">导入备份<input type="file" accept="application/json,.json" onChange={importNotes} /></label>
        </div>
      </div>

      {draft ? (
        <form className="note-editor" onSubmit={saveDraft}>
          <div className="note-editor-head">
            <h2>{draft.id ? "编辑手记" : "写一篇新手记"}</h2>
            <button type="button" onClick={() => setDraft(null)}>取消</button>
          </div>
          <div className="note-editor-row">
            <label>分类
              <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value as NoteCategory })}>
                {NOTE_CATS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="grow">标题
              <input autoFocus required maxLength={80} value={draft.title} placeholder="给这篇手记起个标题"
                onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
            </label>
          </div>
          <label className="note-body-label">正文
            <textarea rows={9} maxLength={20000} value={draft.body} placeholder="写想法、踩过的坑、做过的小实验……"
              onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
          </label>
          <div className="note-editor-foot">
            <small>保存后只在这个浏览器里；不会自动公开。建议定期导出备份。</small>
            <button className="note-btn primary" type="submit">{draft.id ? "保存修改" : "保存手记"}</button>
          </div>
        </form>
      ) : null}

      {notes.length === 0 && !draft ? (
        <div className="notes-empty">
          <span>EMPTY DECK</span>
          <h2>这里还没有本机草稿。</h2>
          <p>点「写一篇手记」写下草稿，或导出 JSON 备份。</p>
          <button className="note-btn primary" type="button" onClick={startNew}>＋ 写一篇草稿</button>
        </div>
      ) : null}

      {notes.length ? (
        <div className="notes-grid">
          {notes.map((n) => (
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
      <PageFoot />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* GROWTH                                                             */
/* ------------------------------------------------------------------ */
// No learning-time data has been recorded. Only render neutral empty states; never invent numbers.
const emptyHeat = Array<number>(84).fill(0);

function GrowthPage() {
  return (
    <>
      <PageTop />
      <PageHeader kicker="GROWTH LOG / 成长档案" title="成长记录" en="GROWTH · PLAYER LOG" />
      <p className="sample-badge">目前还没有手动录入的学习记录 · 仅右侧 LeetCode 为真实快照（2026-12-24）</p>
      <div className="stats-grid">
        <div className="stat-card"><small>累计学习时长</small><strong>—<em>小时</em></strong><span>还没有录入真实数据</span></div>
        <div className="stat-card"><small>连续记录</small><strong>—<em>天</em></strong><span>还没有录入真实数据</span></div>
        <div className="stat-card"><small>已记录天数</small><strong>—<em>天</em></strong><span>还没有录入真实数据</span></div>
        <div className="stat-card gold"><small>LEETCODE 已解 / 真实快照</small><strong>6<em>题</em></strong><span>简单 6 · 中等 0 · 困难 0</span></div>
      </div>
      <div className="growth-grid">
        <div className="growth-main">
          <div className="data-card heat-card">
            <div className="data-head"><h2>学习热力图</h2><small>最近 12 周 · 暂无记录</small></div>
            <div className="heat-wrap">
              <div className="heat-days" aria-hidden="true"><span>一</span><span /><span>三</span><span /><span>五</span><span /><span>日</span></div>
              <div className="heat-grid" aria-label="学习热力图，暂无记录">
                {emptyHeat.map((v, i) => <i key={i} data-level={v} />)}
              </div>
            </div>
            <p className="empty-data">还没有学习时长记录，所以这里留空。</p>
          </div>
          <div className="growth-two">
            <div className="data-card bar-card">
              <div className="data-head"><h2>每周学习时长</h2><small>暂无记录</small></div>
              <p className="empty-data">还没有每周时长记录。</p>
            </div>
            <div className="data-card topic-card">
              <div className="data-head"><h2>学习主题分布</h2><small>暂无记录</small></div>
              <p className="empty-data">还没有主题记录。</p>
            </div>
          </div>
          <div className="data-card recent-card">
            <div className="data-head"><h2>最近的学习记录</h2><small>暂无记录</small></div>
            <p className="empty-data">还没有学习记录。</p>
          </div>
        </div>
        <aside className="growth-side">
          <div className="data-card leet-card">
            <small>LEETCODE / 公开账号</small>
            <div className="leet-total"><strong>6</strong><span>累计已解</span></div>
            <div className="leet-parts"><div><span>简单</span><b>6</b></div><div><span>中等</span><b>0</b></div><div><span>困难</span><b>0</b></div></div>
            <p>更新于 2026.12.24 · 读取自公开主页</p>
            <a href="https://leetcode.cn/u/6racious-yonathxgy/" target="_blank" rel="noreferrer">查看主页 ↗</a>
          </div>
          <div className="data-card how-card"><small>HOW IT WORKS / 数据怎么来</small><p>目前还没有手动录入的学习数据；LeetCode 累计解题数从公开主页读取。没有记录就留白，不补假数据。</p></div>
        </aside>
      </div>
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
            <div className="profile-tags"><span>交互作品</span><span>成长记录</span></div>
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
            <p>希望通过手记和成长记录，留下学习中的小发现、踩过的坑和每天的轨迹。</p>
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
          <a href="#/works"><i>W</i><span><small>WORK / 先看看我做过什么</small><b>作品收藏 · 从作品开始认识我</b></span><em>→</em></a>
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

export default function PageView({ view }: PageProps) {
  return (
    <main className={`page page-${view}`}>
      <div className="page-grid" aria-hidden="true">
        <CursorGrid {...GRID_FX} />
      </div>
      <div className="page-shell">
        {view === "works" && <WorksPage />}
        {view === "notes" && <NotesPage />}
        {view === "growth" && <GrowthPage />}
        {view === "about" && <AboutPage />}
        {view === "friends" && <FriendsPage />}
        {view === "contact" && <ContactPage />}
      </div>
    </main>
  );
}
