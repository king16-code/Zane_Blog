# Zane_Blog · Zane-Alpha 的个人站

一个以「绿色全息世界 + 对战收藏卡」为视觉方向的个人作品集网站。展示名为 **Zane-Alpha**，软件工程 · 2030 届。

![首页封面](./preview-home.png)

## 直接看

仓库根目录的 [`index.html`](./index.html) 是完整单文件站点：HTML、CSS、JS、头像、卡面与背景图全部内嵌，无外部资源请求，下载后双击即可在支持 WebGL2 的 Edge / Chrome 中打开。

GitHub Pages 从 `main` 分支根目录发布：<https://king16-code.github.io/Zane_Blog/>。

## 页面

牌组六个入口的顺序（`#/home` 仍是封面页，可从内容页左上角品牌回到首页）：

| 顺序 | 牌组入口 | 路由 | 内容 |
| --- | --- | --- | --- |
| 01 | 游戏作品 | `#/games` | 两张作品卡：问津、雷霆战机（游戏与游戏形态的交互实验） |
| 02 | 非游戏作品 | `#/non-games` | 一张作品卡：基于 8×8 点阵与 DS18B20 的温度表情显示系统 |
| 03 | 手记 | `#/notes/study` | 顶部双切换：**学习手记** 1 篇（6174 数字黑洞 2026.12.28）／**生活随想** 2 篇（粗心从来不是借口 2026.10.22；勇气创造机遇 2026.12.16）；下方保留本机草稿 |
| 04 | 关于我 | `#/about` | 真实头像角色卡 + 四段档案 + 五条能力事实 |
| 05 | 友链 | `#/friends` | Qiu 的小站 · <http://qa621.github.io> |
| 06 | 联系 | `#/contact` | 邮箱 mailto / 复制 / GitHub / 哔哩哔哩 / LeetCode / 两个作品牌组入口 |

- 「成长 / 学习时长统计」板块已整体删除，不再记录或展示学习时长等数据。
- 手记以「代码以外的文字归生活随想」为口径：两篇文字手记归入生活随想，只有 6174 代码手记在学习手记。
- `#/works` 会转到 `#/games`；`#/growth` 会回到 `#/home`；`#/notes` 会进入 `#/notes/study`。
- 旧的手记分类「学习小记 → 学习手记」「制作手记 → 学习手记」，旧本机草稿不丢失。

## 交互

- **HoloCard**：六张一级入口是真实的 React Bits HoloCard（`glitter`、圆角 22、最大倾角 24°）。外框、费用宝石、名称牌、说明文字是同一组 3D 旋转子层，随卡面一起倾斜；亮粉强度已为可读性下调。游戏作品、非游戏作品是两套独立原创暗金卡面。
- **手记切换**：手记页标题下方的双切换键在「学习手记 / 生活随想」之间切换；切换会更新 hash、过滤文章和本机草稿、支持刷新与浏览器前进后退。
- **6174 完整代码窗口**：在《6174 数字黑洞》手记里点「查看完整代码」，打开只读深色代码窗口，显示当前 `main.c` 全部 91 行（含注释与注释掉的旧错法）。支持行号、横纵滚动、复制代码、Esc／遮罩／× 关闭、焦点回收与背景滚动锁定；移动端为全屏窗口。
- **侧边目录轨**：除首页封面和牌组页外，所有内容页右侧都有 6 条水平线组成的一级目录。当前目录的线更长、略亮（暖金），其余更短、稍淡；悬停 / 键盘聚焦显示目录名，点击直达对应页面；手机端也保留并预留右侧安全区。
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

- 这是**静态托管的前端互动站点**，没有后端、数据库、账户或云端发布。手记页上方的三篇公开文章直接写在源码里，所有访客可见；下方编辑器里的草稿只保存在当前浏览器 `localStorage`（`zane-alpha-notes-v1`），换设备请用页面的 JSON 导出 / 导入。
- 没有学习时长仪表盘，也没有编造的学习数据；LeetCode 仍只作为联系页的外部链接保留。
- 关于我中的头像是真实头像；未公开学校、学号、班级或真实姓名。
- 作品事实、职责与 AI 参与口径来自个人 PRD V3.1 的事实表；未公开的内部报告、视频原件与设计过程文档不在仓库内。

## 第三方组件

React Bits 组件源码适配自 <https://reactbits.dev>：

- [Holo Card](https://www.reactbits.dev/components/holo-card)
- [Crystalized Ball](https://www.reactbits.dev/animations/crystalized-ball)
- [Cursor Grid](https://www.reactbits.dev/animations/cursor-grid)

六张 Holo Card 的卡面美术（含新增的游戏作品、非游戏作品）为本项目原创生成，见 `prototype/public/cards/`。
