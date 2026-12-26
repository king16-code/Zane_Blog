# Zane_Blog · Zane-Alpha 的个人站

一个以「绿色全息世界 + 对战收藏卡」为视觉方向的个人作品集网站。展示名为 **Zane-Alpha**，软件工程 · 2030 届。

![首页封面](./preview-home.png)

## 直接看

仓库根目录的 [`index.html`](./index.html) 是完整单文件站点：HTML、CSS、JS、头像、卡面与背景图全部内嵌，无外部资源请求，下载后双击即可在支持 WebGL2 的 Edge / Chrome 中打开。

GitHub Pages 可从 `main` 分支根目录直接发布（仓库已带 `.nojekyll`）。

## 页面

牌组六个入口的顺序（`#/home` 仍是封面页，可从内容页左上角品牌回到首页）：

| 顺序 | 牌组入口 | 路由 | 内容 |
| --- | --- | --- | --- |
| 01 | 作品 | `#/works` | 三张真实作品资料卡：51 温度表情系统、问津、雷霆战机 |
| 02 | 成长 | `#/growth` | 暂无手动录入的学习数据（空状态）；仅 LeetCode 6 题真实快照 |
| 03 | 手记 | `#/notes` | 2 篇公开文章：《粗心从来不是借口》2026.10.22、《勇气创造机遇》2026.12.16；下方保留可编辑的本机草稿 |
| 04 | 关于我 | `#/about` | 真实头像角色卡 + 四段档案 + 五条能力事实 |
| 05 | 友链 | `#/friends` | Qiu 的小站 · <http://qa621.github.io> |
| 06 | 联系 | `#/contact` | 邮箱 mailto / 复制 / GitHub / 哔哩哔哩 / LeetCode |

## 交互

- **HoloCard**：六张一级入口是真实的 React Bits HoloCard（`glitter`、圆角 22、最大倾角 24°）。外框、费用宝石、名称牌、说明文字是同一组 3D 旋转子层，随卡面一起倾斜；亮粉强度已为可读性下调。
- **CrystalizedBall**：第一屏是实时 WebGL 晶球，鼠标经过会牵动光尘，点击触发脉冲。第一屏左侧文案用独立前景层（名字下为真实头像），不挡背景网格；≤620px 时使用真正 HTML 文案重新排版。
- **CursorGrid**：每个视图的背景层各自挂载同一份官方组件 / 同一组参数，覆盖整页，鼠标移动点亮、离开渐隐、点击扩散；位于所有内容之下。
- 全站共用一张绿色光池背景（fixed + `object-fit: cover`），任意窗口比例不会露底、切开背景。

## 本地开发

源码在 [`prototype/`](./prototype)。

```powershell
cd prototype
pnpm install
pnpm dev
```

构建与预览：

```powershell
pnpm build
pnpm preview
```

技术栈：React 19、Vite 8、TypeScript、Tailwind CSS 4、`ogl`（WebGL）。

## 说明

- 这是**静态托管的前端互动站点**，没有后端、数据库、账户或云端发布。手记页上方的两篇公开文章直接写在源码里，所有访客可见；下方编辑器里的草稿只保存在当前浏览器 `localStorage`（`zane-alpha-notes-v1`），换设备请用页面的 JSON 导出 / 导入。
- 成长页没有编造学习数据：学习时长、连续记录、热力图、周柱状、主题分布和最近记录全部是「暂无记录」空状态；仅 LeetCode 6 题（简单 6 / 中等 0 / 困难 0）是 2026-12-24 的真实快照。
- 关于我中的头像是真实头像；未公开学校、学号、班级或真实姓名。
- 作品事实、职责与 AI 参与口径来自个人 PRD V3.1 的事实表；未公开的内部报告、视频原件与设计过程文档不在仓库内。

## 第三方组件

React Bits 组件源码适配自 <https://reactbits.dev>：

- [Holo Card](https://www.reactbits.dev/components/holo-card)
- [Crystalized Ball](https://www.reactbits.dev/animations/crystalized-ball)
- [Cursor Grid](https://www.reactbits.dev/animations/cursor-grid)

六张 Holo Card 的卡面美术为本项目原创生成，见 `prototype/public/cards/`。
