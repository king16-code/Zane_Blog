import { useEffect, useState, type ChangeEvent, type CSSProperties, type FormEvent, type ReactNode } from "react";
import CursorGrid from "./components/CursorGrid";
import { GRID_FX } from "./gridConfig";

type PageProps = { view: "works" | "notes" | "growth" | "about" | "contact" };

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
      <PageHeader kicker="COLLECTION / 作品牌组" title="作品牌组" en="SELECTED WORKS · 03">
        三张牌，三件真实做过的事。只公开能核对的三个作品；草稿和已删除的闪避肉鸽不进入列表。
      </PageHeader>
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
      <div className="page-note">
        <span>RULES / 收录规则</span>
        <p>只放作品、职责、AI 参与方式和证据都能核对的三件作品。项目具体数据见作品详情页（下一步接入）。</p>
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
      <PageHeader kicker="FIELD NOTES / 手记牌组" title="手记" en="FIELD NOTES · MY OWN DRAFTS">
        在这里写制作手记、学习小记和生活随想。内容保存在本机浏览器里，暂不对外发布。
      </PageHeader>
      <div className="notes-toolbar">
        <div>
          <strong>{notes.length ? `${notes.length} 篇手记` : "还没有手记"}</strong>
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
          <h2>这里还没有手记。</h2>
          <p>点「写一篇手记」写下第一篇。</p>
          <button className="note-btn primary" type="button" onClick={startNew}>＋ 写第一篇手记</button>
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
      <div className="page-note">
        <span>保存 / LOCAL</span>
        <p>手记以 localStorage 草稿存在这台设备的当前浏览器中，不会上传或自动发布。更换浏览器 / 设备前可先「导出备份 JSON」，之后用「导入备份」恢复。</p>
      </div>
      <PageFoot />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* GROWTH                                                             */
/* ------------------------------------------------------------------ */
const heat = Array.from({ length: 84 }, (_, i) => {
  if (i < 28) return 0;
  const k = (i * 7 + Math.floor(i / 7) * 3) % 13;
  return k > 10 ? 3 : k > 7 ? 2 : k > 3 ? 1 : 0;
});
const weeks = [60, 90, 45, 120, 75, 150, 105, 135];
const topics = [
  { name: "C 语言", v: 35, c: "#ffd58b" },
  { name: "数据结构", v: 25, c: "#ffb36a" },
  { name: "前端基础", v: 23, c: "#dcb8ff" },
  { name: "Vibe Coding", v: 17, c: "#8fe8df" },
];
const recent = [
  { d: "DEC 24", min: "90 分钟", title: "C 语言 · 数据结构", desc: "整理 C 语言文件部分笔记；做链表练习。" },
  { d: "DEC 23", min: "60 分钟", title: "前端基础", desc: "复习 HTML 结构与页面布局。" },
  { d: "DEC 22", min: "45 分钟", title: "Vibe Coding", desc: "给《问津》的玩法复盘写一段草稿。" },
];

function GrowthPage() {
  return (
    <>
      <PageTop />
      <PageHeader kicker="GROWTH LOG / 成长档案" title="成长记录" en="GROWTH · PLAYER LOG">
        把每天的学习时长和做题数记下来，把走过的路画成看得见的轨迹。
      </PageHeader>
      <p className="sample-badge">版式样张 · 时长为示例数据 · LeetCode 为 2026-12-24 真实快照</p>
      <div className="stats-grid">
        <div className="stat-card"><small>累计学习时长 / 示例</small><strong>14.5<em>小时</em></strong><span>由本人手动记录</span></div>
        <div className="stat-card"><small>连续记录 / 示例</small><strong>7<em>天</em></strong><span>每天留一点痕迹</span></div>
        <div className="stat-card"><small>已记录天数 / 示例</small><strong>12<em>天</em></strong><span>记录从 11 月开始</span></div>
        <div className="stat-card gold"><small>LEETCODE 已解 / 真实快照</small><strong>6<em>题</em></strong><span>简单 6 · 中等 0 · 困难 0</span></div>
      </div>
      <div className="growth-grid">
        <div className="growth-main">
          <div className="data-card heat-card">
            <div className="data-head"><h2>学习热力图</h2><small>最近 12 周 · 颜色越深，时长越多（示例）</small></div>
            <div className="heat-wrap">
              <div className="heat-days" aria-hidden="true"><span>一</span><span /><span>三</span><span /><span>五</span><span /><span>日</span></div>
              <div className="heat-grid" aria-label="学习热力图，示例数据">
                {heat.map((v, i) => <i key={i} data-level={v} />)}
              </div>
              <div className="heat-legend"><span>少</span><i data-level="0" /><i data-level="1" /><i data-level="2" /><i data-level="3" /><i data-level="4" /><span>多</span></div>
            </div>
          </div>
          <div className="growth-two">
            <div className="data-card bar-card">
              <div className="data-head"><h2>每周学习时长</h2><small>分钟 · 示例</small></div>
              <div className="bars" aria-label="每周学习时长，示例数据">
                {weeks.map((v, i) => <div className="bar-col" key={i}><b>{v}</b><i style={{ height: `${Math.round(v / 150 * 100)}px` }} /><small>{i + 1}</small></div>)}
              </div>
            </div>
            <div className="data-card topic-card">
              <div className="data-head"><h2>学习主题分布</h2><small>示例</small></div>
              {topics.map((t) => <div className="topic-row" key={t.name}><span>{t.name}</span><i><b style={{ width: `${t.v}%`, background: t.c }} /></i><small>{t.v}%</small></div>)}
            </div>
          </div>
          <div className="data-card recent-card">
            <div className="data-head"><h2>最近的学习记录</h2><small>示例数据 · 非真实学习时长</small></div>
            {recent.map((r) => <div className="recent-row" key={r.d}><b>{r.d}</b><em>{r.min}</em><div><strong>{r.title}</strong><small>{r.desc}</small></div></div>)}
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
          <div className="data-card how-card"><small>HOW IT WORKS / 数据怎么来</small><p>学习时长、主题和复盘由我手动录入；LeetCode 累计解题数从公开主页读取。没有记录的日子留白，不补假数据。</p></div>
          <div className="quote-card"><span>“</span><p>记录不比谁更忙，只为看见昨天走到了哪里。</p></div>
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
      <PageHeader kicker="ABOUT / 角色档案" title="关于我" en="PLAYER FILE · 01">
        一个正在打基础的软件工程学生，想把想法做成作品。
      </PageHeader>
      <div className="about-grid">
        <aside>
          <div className="profile-card">
            <div className="profile-photo"><img src="/avatar.jpg" alt="Zane-Alpha 的头像" /><span>PLAYER FILE / 01</span></div>
            <h2>Zane-Alpha</h2>
            <p>软件工程 · 2030 届</p>
            <div className="profile-tags"><span>游戏与规则</span><span>交互作品</span><span>成长记录</span></div>
          </div>
          <blockquote>“不想只玩别人的游戏，<br />想让别人玩我的游戏。”</blockquote>
        </aside>
        <div className="about-body">
          <section>
            <h2><small>01</small>我想成为什么样的人</h2>
            <p>我是 Zane-Alpha，软件工程专业 2030 届学生。对游戏和交互作品有兴趣，也喜欢琢磨规则是怎么定出来的。比起只玩别人的游戏，我更想让别人来玩我做的东西——我来制定规则。</p>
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
            <p>我想做的是完整项目：从需求、程序实现到界面展示、部署上线，而不是只交一段代码。</p>
          </section>
          <section>
            <h2><small>04</small>游戏之外，我还想留下什么</h2>
            <p>喜欢游戏，也喜欢琢磨规则；也希望通过手记和成长记录，留下学习中的小发现、踩过的坑和每天的轨迹。</p>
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
      <PageHeader kicker="OPEN CHANNEL / 联系" title="说个“你好”" en="CONTACT · OPEN CHANNEL">
        也许就是下一次交流的开始。
      </PageHeader>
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
          <a href="#/works"><i>W</i><span><small>WORK / 先看看我做过什么</small><b>三个作品 · 从作品开始认识我</b></span><em>→</em></a>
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
        {view === "contact" && <ContactPage />}
      </div>
    </main>
  );
}
