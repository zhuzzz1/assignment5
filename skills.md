# 技能 Skills.md

> 版本：v1.9（2026-12-16）。本文件分两部分：**A. 本项目协作所需的 Agent / 工具技能**（供 WorkBuddy、豆包工作、Codex、ds harness 等读取）；**B. 站长本人可展示的专业技能**（与首页简历区一致）。

## A. 项目协作技能（Agent / 工具侧）

### A.1 必备能力

| 技能 | 在本项目中的用途 |
| --- | --- |
| 静态 HTML / CSS / 原生 JavaScript | 编写与维护 `index.html`、`index01~04.html`、`other/style.css`、`other/main.js` |
| 响应式布局 | 使用 Grid / Flex、媒体查询（900px / 640px）适配桌面与手机，避免横向滚动 |
| 交互与动效 | `IntersectionObserver` 滚动入场、悬停反馈、平滑锚点、`prefers-reduced-motion` 降级 |
| 3D 纸艺场景（v1.4～v1.7） | three.js r187 + `CSS3DRenderer` 共相机立体纸卡、`xikhar/papercraft` 纸艺库（纸雕分层 `layeredCard` / 剪纸 `drawnPiece`）、`Raycaster` 物件拾取、`Vector3.project` 相机投影纸标签、灯箱克隆放大 |
| 相对路径与子目录部署 | CSS / JS / 图片全部使用相对路径，保证 `/assignment5/` 子目录部署可用 |
| 外链安全 | 外部作品链接统一 `target="_blank" rel="noopener noreferrer"` |
| 内容审核与合规 | 隐私脱敏、真实信息核对、版权与肖像确认、链接有效性检查 |
| 本地校验 | HTML 标签配对、本地资源存在性、外链 HTTP 状态、移动端视口与控制台检查 |
| 静态部署 | GitHub Pages（`main` / `/root`）或 Cloudflare Pages（零构建、输出根目录） |
| 文档工程 | 维护 Readme / Brief / PRD / Plan / Design / Skills / Agent / Handoff 八份 Markdown |

### A.2 作业给定工具栈

- **模型 model**：deepseek v4.1 flash（作业指定，实际可由协作 Agent 在对应工具中选用）。
- **Agent**：workbuddy / 豆包工作 / codex / ds harness。
- **others（可选）**：node.js、three.js、React、Vue。
- **本项目实际选型**：详情页为原生 HTML + CSS + JavaScript，无构建链；**首页 3D 村庄使用作业可选栈中的 three.js r187**（`other/papercraft/` 整套本地化，含 `CSS3DRenderer` 与纸艺库，无 CDN、无 Node 构建步骤）；未使用 React / Vue。如再引入新的框架或库，需在 `plan.md`、`handoff.md` 说明构建与部署变化，并确认 GitHub Pages / Cloudflare Pages 配置。

### A.3 推荐工作流（Agent 执行顺序）

1. **先读现状**：读取 `readme.md`、`brief.md`、`prd.md`、`plan.md`、`design.md`、`agent.md`、`handoff.md` 与目标 HTML / CSS，不覆盖用户已有文件。
2. **明确目标**：一次只改一个明确目标（改文案 / 补封面 / 修移动端 / 加功能）。
3. **小步修改**：复用 `other/style.css` 设计变量与组件类名；详情页新增样式追加到 `style.css`，首页 3D 皮肤追加到 `style-nanyang.css`，场景物件改 `other/papercraft/templates/scene-nanyang.js`（物件坐标 `SPOTS`、灯箱标题 `ZOOM_META`）。
4. **同步文档**：改动结构、链接、素材、部署或内容时，同步更新对应 md。
5. **本地验证**：内部链接、四个外链、图片、桌面 / 手机布局、控制台无报错；3D 首页另测 6 个物件（标签 + 本体）点击开灯箱、Esc / 遮罩关闭、拖动不误触、导航与 `#works` 直达，以及 390 / 320 / 减弱动效降级。改过首页资源记得递增 `?v=`（当前 `18`）。
6. **交付说明**：说明改动文件、预览方式、部署方式与需本人确认的隐私 / 素材事项。

### A.4 常用命令

```bash
# 本地预览（Windows 可直接双击 START-PREVIEW.bat；或手动在 assignment5/ 目录）
python3 -m http.server 8000
# 或
npx serve .

# 打包交付（在 assignment5 的上一级目录；不含临时脚本与过程截图）
zip -r assignment5-个人网站-v1.9.zip assignment5 -x "*.DS_Store" -x "预览截图/_*" -x "_*.js"

# 校验外链（示例）
curl -I -L "https://zhuzzz1.github.io/"
```

## B. 站长专业技能（个人简历侧）

> 以下内容已在首页 `#resume` 专业技能卡片中展示，修改时保持一致、不虚构。

| 技能方向 | 具体内容 |
| --- | --- |
| 新媒体内容 | 公众号排版与后台运营、选题策划、采访报道与新闻敏感性、标题与文案写作 |
| 视觉与剪辑 | 短视频拍摄与剪辑（团队作品《一川渭水，万古风华》获区级三等奖）、基础图文排版 |
| 交互与前端 | 新媒体交互设计、HTML / CSS / 原生 JS 静态页面、响应式与基础动效（课程作业实践） |
| 数据与办公 | 运营数据分析、Word / Excel / PPT、普通话二甲 |
| 综合素养 | 沟通协调、社团统筹（300+ 成员）、学习能力强、踏实负责、思维活跃 |

### B.1 证书与语言

- 普通话水平测试二级甲等。
- 大学英语相关课程学习经历（以本人成绩单 / 证书为准，未取得的证书不填写）。

### B.2 技能使用边界（避免夸大）

- 首页的 3D 纸艺村庄（three.js、CSS3DRenderer、纸雕宝箱 / 小猪 / 信箱、灯箱）是在开源 skill `xikhar/papercraft`（MIT）基础上、借助协作 Agent 完成的课程作业级实现；本人能讲清设计思路与交互逻辑，但不据此声称具备 three.js 工程化能力。
- 获奖等级、赛事全称与作品名以本人证书 / 官方公示为准；若名称有误，以证书原件为准并同步修改 `index.html` 与本文件。
