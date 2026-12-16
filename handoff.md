# 交接说明 Handoff.md

> 项目：朱悦欣个人网站（assignment5）
> 版本：v1.9（2026-12-16）
> 用途：交给下一个 Agent（WorkBuddy / 豆包工作 / Codex / ds harness）或本人继续迭代、部署与汇报。

## 1. 当前状态（2026-12-15）

- **站点已成型**：`assignment5/` 下含首页 `index.html`、4 个作品详情页 `index01~04.html`、`images/`（头像、favicon、作品 01/02/03 封面、作品 04 配图）、`other/`（`style.css` 详情页样式、`style-nanyang.css` 首页 3D 皮肤、`main.js`、`papercraft/` 3D 引擎）。
- **本轮补充（v1.9）已完成 —— 社交账号做成村里可点的红书与豆子**：
  1. `index.html` 联系区新增小红书 / 抖音两个按钮（可见账号 ID、`target="_blank" rel="noopener noreferrer"`），并加说明「社交按钮会在新窗口打开平台搜索页；手机端可选择在 App 中打开」；底部场景提示补「红书与豆子直达社交平台」。
  2. `scene-nanyang.js` 新增 `buildRedBook`（红色封面 / 书页 / 书脊 / 书名签 / 书签带，`P.text` 写「小红书」与 ID）与 `buildBeanPile`（6 颗深色豆子，青 / 玫红高光呼应抖音）；位置 `SPOTS.xhs=(-9,-4)`、`SPOTS.dy=(-11.2,-4)`，已避开前景叶与 Hero 卡，实测两者清晰可见。
  3. `addTarget` 新增 `href`：有链接时标签渲染为 `<a target="_blank" rel="noopener noreferrer">`，`pointerup` 命中物件后 `window.open(href, "_blank", "noopener,noreferrer")`；无链接仍走原灯箱。标签 `kind=xhs/dy` 有专属配色。
  4. 链接口径：只有账号 ID，平台官网无法可靠拼出个人主页；因此小红书用 `https://www.xiaohongshu.com/search_result?keyword=3863687885&source=web_explore_feed`，抖音用 `https://www.douyin.com/search/1457869871`。如本人后续提供主页分享链接，替换 `SOCIAL_LINKS` 与 `index.html` 两个按钮 `href` 即可。
  5. 资源 `?v=20`。实测：8 个标签齐全，红书 / 豆子标签与物件本体点击均打开正确平台；联系面板两个按钮正确；390 降级可见且无横向溢出；0 报错。
- **本轮补充（v1.8）已完成 —— 首屏不再先闪平面纸卡（加载幕 + 预加载）**：
  1. `index.html` `<head>` 新增内联 `<style id="c3d-boot-css">` 与同步 `<script>`：按与 `scene-nanyang.js` 完全一致的条件（非 file://、`min-width:901px`、非 `prefers-reduced-motion`、有 WebGL，探测后立即 `loseContext()` 释放）给 `<html>` 加 `c3d-pending`，显示 `#c3d-boot` 纸质加载卡（不依赖外部 CSS，内联在页面里）。
  2. `scene-nanyang.js` 在 `has-css3d` 置位处调用 `window.__c3dBootDone()` 撤幕（CSS 0.55s 淡出），`catch` 与「未启用 CSS3D」分支同样撤幕；`index.html` 的 `import().catch` 与 error 监听也撤幕；另有 12 秒兜底定时器。
  3. `index.html` 新增 12 条 `<link rel="modulepreload">`（与场景静态 import 一一对应，带同样 `?v=19` 的场景文件），实测本地模块下载 44ms 内全部完成（原先 2s+ 瀑布）；**import map 必须在所有 `modulepreload` / module 脚本之前**，否则裸路径 `three` 解析失败整站降级。
  4. 资源版本 `?v=19`。实测本地：加载幕正常显示→淡出→村庄与 6 个标签可用；阻断场景脚本时 200ms 内撤幕显示平面流；390 / reduced-motion 从不加幕；6 个标签点开内容全对，0 报错。
- **本轮（v1.7）已完成 —— 作品集 / 简历 / 联系方式全部收进首页 3D 村庄，做成可点击的物件（仅首页）**：
  1. 按本人想法「把作品集、简历、如何联系都放进首页（沿用嵌入式样式）；作品集改成散落在村里的可点击宝箱；村里放一只可点击的小猪，点它获得个人信息；放不下要告知」：
     - **作品集 = 4 个宝箱**（`buildChest`）：木箱体 + 穹顶盖 + 金箍 + 双肩带 + 锁扣 + 编号吊牌（01~04），纸雕 7 层浮雕，分别散落在村庄右中（01）、右后（02）、中前（03）、左后（04），避开树 / 叶 / 小屋（`SPOTS` 坐标 + `mark()` 植被避让）。
     - **简历 = 一只小猪**（`buildPig` / `pigPiece`）：浅粉正面剪纸猪（卷尾、四蹄、垂耳、大鼻头、腮红），头顶名牌「脆皮烤乳朱 · 看简历」，点击弹出宽版「小猪的悄悄话 · 个人简历」（基本信息 / 专业技能 / 3 段实践 / 6 项竞赛荣誉，全部内容）。
     - **联系 = 一间小信箱**（`buildMailbox`）：陶土红圆顶邮筒 + 木座 + 金箍 + 奶白面板 + 信封与探出的信，立在木屋门前右侧，点击弹出「村口信箱 · 联系我」（邮箱 `mailto:` 可见、可复制、GitHub 按钮）。
  2. 三个区块从首页正文收进场景：`body.has-css3d` 下 `#works / #resume / #contact / .site-footer / .scroll-cue / .stage-grid` 隐藏，首页只有一屏 3D 村庄（scrollHeight ≈ 一屏）；源 DOM（`#c3d-works-all`、`#c3d-resume`、`#c3d-contact`）原样保留作为灯箱克隆源与降级内容，**未删减任何事实**（4 作品卡、简历全部信息、6 奖项、邮箱都还在，只是要点开放大阅读）。
  3. 交互：每个物件上方有一枚可键盘聚焦的纸标签（`.scene-tag`，普通 HTML 按钮，每帧用相机投影定位，比贴进场景更清晰）；**点标签或点物件本体都能打开灯箱**（`THREE.Raycaster` 对物件 group 求交、向上找 `userData.c3dId`；悬停变手型；位移 > 6px 视为拖拽不触发）；灯箱标题按物件区分（`ZOOM_META`：✦ 宝箱 01～04 / ✦ 小猪的悄悄话 · 个人简历 / ✦ 村口信箱 · 联系我 / ✦ 作品集 · 四个作品）；导航「作品集 / 简历 / 联系我」与面板内 `#works / #resume / #contact` 链接在 3D 模式下改为直接打开对应面板；带 `#works` 等锚点进入首页会自动弹出对应面板（`openC3dHashIfAny`）。
  4. 防误触：去掉 `autoOpen`，由 `H.cue(0.08, () => H.setOpen(true))` 打开纸艺开合，点空白画布不会把场景误折叠；点遮罩 / × / Esc 关闭并恢复焦点。
  5. 降级不变：≤900px、`prefers-reduced-motion`、无 WebGL 时不启用 CSS3D，`#works / #resume / #contact` 照旧以普通纸卡在正文流中展示（无横向溢出、无报错）；资源引用升到 `?v=19`。
  6. 验收（1280×800）：6 个标签 + 6 个物件像素点击全部打开正确面板，标题与内容正确（作品卡 4 张、简历含 6 奖项、联系含邮箱 `2461118562@qq.com`），Esc / 遮罩 / 拖拽不误触 / 导航 / `#works` 直达均通过；390 / 320 / 减弱动效降级为普通流，无溢出、无报错、外链 rel 合规。
- **上轮（v1.6）已完成 —— 内容缩成场景微缩纸牌 + 点击放大（仅首页）**：
  1. 按本人反馈「首页内容缩小进场景、尽量适配环境、点击可放大」，把首屏 Hero/数据/头像三张 CSS3D 卡缩小并贴地嵌进雨林（下缘加「点击放大」角标、整卡 pointer-events 放开、放大提示样式）。
  2. 新增点击放大灯箱：点小卡 → `window.openC3dZoom(id)` 把源卡克隆进 `#zoom-modal` 完整展示（链接可点）；点遮罩/× /Esc 关闭并解锁滚动、恢复焦点；放大面板内源卡 visibility 覆盖为可见。
  3. 小卡内部按钮/链接在小卡态不响应，避免误触跳转；`paper-music.js`（无引用）与两份 `.miora` 临时文件清理。
  4. 内容与验收不变：Hero 原话、4 外链、6 奖项、邮箱齐备；1280 实测点击放大/关闭均正常、390/320 降级无溢出无报错；同步全部 8 份文档。

- **v1.5 已完成 —— 文字真正进入 3D 空间（仅首页，详情页仍 v1.3）**：
  1. 按本人反馈「文字不要浮于动画之上、要融进动画空隙、整体 3D 立体、之前太平」，把 v1.4 的「固定 3D 背景 + HTML 浮层」架构重做为「文字进入同一 3D 空间」。
  2. 本地化 three.js 官方 `CSS3DRenderer`（`other/papercraft/three/addons/renderers/CSS3DRenderer.js`），在 `scene-nanyang.js` 中创建 CSS3D 层与 WebGL **共用 `H.camera`**；import map 新增 `three/addons/` 映射。
  3. 把 Hero 文案、数据条、头像卡做成 `CSS3DObject` 按 3D 坐标摆放（透视倾斜、纸艺厚度、深度错落）；前景纸叶也用 CSS3D 对象按深度夹在相机与文字卡之间，实现**穿插遮挡**。卡片是真实 DOM，外链/按钮可点、文字可选、无障碍。
  4. `#css3d-layer` 随滚动在 `onStep` 每帧淡出（`1 - scrollY/(0.62vh)`），滚入正文后完全透明且穿透，不遮挡作品/简历/奖项；源卡 `#c3d-hero / #c3d-stats / #c3d-note` 在 `body.has-css3d` 下隐藏但保留舞台高度。
  5. 降级：≤900px / `prefers-reduced-motion` / 无 WebGL 不启用 CSS3D，显示普通纸卡 Hero；修复 320px `.scroll-cue` 溢出（`.stage` 改 column flex）；联系区新增可见邮箱文字（`mailto:`）。
  6. 内容与验收不变：Hero 原话、4 外链（`.github.io` 路径原样）、6 奖项、邮箱齐备，无手机号/求职意向；1280/390/320 + 减弱动效四档验证无溢出、无报错、外链 rel 合规；同步全部 8 份文档到 v1.5。
- **上轮（v1.4）已完成 —— 首页改为南洋复古森系 3D 风格（仅首页，详情页仍 v1.3）**：
  1. 依据开源 skill `xikhar/papercraft`（MIT）把 `index.html` 改为**整页 3D 热带雨林树屋纸艺世界**：#world 固定全屏画布 + 内容层 `.page` 浮于其上，纸质卡片面板承载信息。
  2. 自定义场景 `other/papercraft/templates/scene-nanyang.js`：经典南洋配色（墨绿/藤黄/做旧米/木棕/陶土红），box-fold 南洋木屋 + 十字雨林大树 + 龟背竹/芭蕉/棕榈叶 + 苔石 + 暖灯 + 飘叶飞鸟，纸片切边/纤维/柔和有色投影/铰链弹出。
  3. **three.js r187 与 6 份纸艺库全部本地化**到 `other/papercraft/`（无 CDN，课堂离线可渲染）；import map 映射 `three` 与 `papercraft/`（值以 `./` 开头）。
  4. 主色由朱砂红改为**墨绿**，昵称高亮改**陶土红**，全站首页不再出现 `#a63a2c`；新增 `other/style-nanyang.css`；Hero/区块标题加半透明纸卡衬底保证在 3D 上可读。
  5. 降级与无障碍：无 WebGL → `#world-fallback` 静态渐变；`prefers-reduced-motion` → 纸片不弹出、无漂浮物、CSS 动效全关；移动端 canvas 固定背景、无横向溢出。
  6. 内容事实全部保留：Hero 原话、4 作业外链（含 `.github.io` 路径原样）、6 奖项、邮箱、无手机号、无求职意向；同步全部 8 份文档到 v1.4。
  7. 验收：1280/390/360/320 及减弱动效五档均 canvas 正常渲染、无降级、无横向溢出、无控制台报错、无失败请求。
- **上轮（v1.3）已完成**：
  1. 合并素材包新增的作品 01/02/03 AI 生成封面（`images/work1-cover.jpg`、`work2-cover.jpg`、`work3-cover.jpg`，1280×720，红金国风 / 墨绿书桌 / 深蓝传播概念）；首页三张作品卡与 `index01/02/03.html` 详情页封面由 CSS 渐变兜底替换为 `<img>`，四张作品卡封面全部齐备。
  2. 新增内联 SVG 可爱小猪装饰：Hero 头像旁贴纸 `.pig-sticker`（轻微浮动）与联系区点缀 `.contact-pig`，呼应昵称「脆皮烤乳朱」；无版权风险，`prefers-reduced-motion` 下静止，移动端缩小不溢出。
  3. 联系区新增「GitHub 仓库」按钮（新窗口跳转）；**当前 href 指向 GitHub 主页 `https://github.com/zhuzzz1/` 作占位，待本人提供准确仓库地址后替换**（`index.html` 内有 TODO 注释）。
  4. 同步全部 8 份文档到 v1.3（保留 v1.2 的隐私脱敏与文案修正，只合并素材包封面，未回退）。
- **上轮（v1.2）已完成**：
  1. 修正首页 Hero 主标题缺失的逗号，文案与本人原话逐字一致（昵称朱红高亮）。
  2. 基本信息改为仅「姓名 / 昵称 / 专业 / 院校」，移除出生、现居城市、民族、政治面貌；实践经历精简为 3 段并修正政府见习日期为 2026.01.26–2026.02.28。
  3. 竞赛与荣誉 6 项文案与本人原文对齐（作品名单破折号、技术创新创业大赛角色为「参赛选手」、西咸赛事角色为「五人团队（文案 / 媒体运营）」）。
  4. 4 个详情页新增侧栏目录（h2 锚点跳转），按钮文案统一为「在新窗口查看原作业」。
  5. `style.css` 新增目录样式、`:focus-visible` 键盘聚焦描边、`prefers-reduced-motion` 下关闭全部过渡与位移；`main.js` 导航高亮改为首页高亮「首页」、详情页高亮「作品集」。
- **上上轮（v1.1）已完成**：Hero 昵称文案、删除求职意向、新增 6 项竞赛荣誉、补齐 8 份文档。
- **已通过的基础验收（v1.0）**：HTML 标签配对、本地资源存在、外链带 `rel`、四个外链 HTTP 200、390/360/320px 无横向溢出、控制台无报错；v1.3 改动后需按第 5 节复测。
- **尚未完成**：本人后续部署到 GitHub Pages（子路径 `https://zhuzzz1.github.io/assignment5/`；根站已被作业 1 占用）、课堂汇报材料（PDF 下载按本人要求不做）。

## 2. 文件清单

```
assignment5/
├── index.html        # 首页（Hero/数据/作品/简历/竞赛荣誉/联系）
├── index01.html      # 作品 01《西游记》名著鉴赏
├── index02.html      # 作品 02 个人博客
├── index03.html      # 作品 03 传播学三理论交互讲解
├── index04.html      # 作品 04 流言与乡村舆论场
├── images/
│   ├── avatar.jpg    # 头像 720×992（由简历照片裁剪）
│   ├── favicon.svg   # 朱红底「朱」字图标
│   ├── work1-cover.jpg / work2-cover.jpg / work3-cover.jpg  # 作品 01/02/03 封面（AI 生成，1280×720）
│   ├── work4-0.jpg / work4-1.jpg / work4-2.jpg  # 作品 04 封面与配图
├── other/
│   ├── style.css       # 详情页样式（index01~04，v1.3 纸感风）
│   ├── style-nanyang.css # 首页南洋纸艺皮肤（v1.4；v1.7 起含场景标签 .scene-tag / 底部提示条 / 灯箱宽版与内嵌区块复位）
│   ├── main.js         # 入场动画 / 导航高亮 / 点击放大灯箱（v1.7 支持场景物件标题、宽版、#works|#resume|#contact 拦截）/ 外链 rel
│   └── papercraft/     # 首页 3D 引擎（v1.4，全部本地化，部署须一并上传）
│       ├── three/      # three.js r187：three.module.js + three.core.js + addons/renderers/CSS3DRenderer.js
│       ├── lib/        # paperkit-2d/3d.js、paper-motion.js、paper-sound.js、paper-life.js、paper-music.js
│       ├── examples/   # countryside.js、built-ground.js（通用绘图工具）
│       └── templates/  # harness.js（固定框架）、scene-nanyang.js（自定义南洋雨林树屋场景）
├── readme.md         # 说明书
├── brief.md          # 任务书
├── prd.md            # 产品需求文档
├── plan.md           # 项目计划
├── design.md         # 设计规范
├── skills.md         # 技能
├── agent.md          # Agent 行为准则
└── handoff.md        # 本文件
```

## 3. 本地预览与校验

**Windows 最省事**：双击 `START-PREVIEW.bat`，自动起服务器、约 2 秒后自动打开 `http://127.0.0.1:8080/index.html`（黑色窗口保持开启，关闭即停）。

> 若本人反馈「点出来还是老的纸卡样式」：99% 是直接双击了 `index.html`（`file://`），浏览器拦了 ES module，场景整体降级。v1.7 起 `index.html` 在 `file://` 下会在底部弹出 `#file-notice` 纸条引导改用 `START-PREVIEW.bat`；`START-PREVIEW.bat` 也已改为先起服务、2 秒后再开浏览器（用 PYEXE 的 `webbrowser.open` 延迟打开）。

手动方式：

```bash
# 进入站点目录
cd assignment5

# 启动本地服务器（任选其一）
python3 -m http.server 8000
# 或 npx serve .

# 浏览器打开 http://localhost:8000
```

> ⚠️ **必须走 http(s)，不要双击 `index.html`（file://）**：file:// 下浏览器 CORS 会拦截 ES module / import map，首页 3D 场景与 CSS3D 微缩纸牌加载失败，会退回「大浮层卡片」的降级外观（无微缩纸牌、无宝箱/小猪/信箱、无点击放大）。若更新后仍看到旧样式，Ctrl+F5 强制刷新（资源已加 `?v=19` 版本号破缓存）。

校验要点：

1. **结构**：5 个 HTML 标签配对；`href/src` 本地资源全部存在；外链均含 `rel="noopener noreferrer"`。
2. **链接**：首页 4 张作品卡 → `index01~04.html`；详情页「访问原作品」与上下篇正确；4 个在线作品 URL 可打开。
3. **移动端**：用浏览器设备模拟或 Playwright 在 390 / 360 / 320px 检查 `document.documentElement.scrollWidth <= clientWidth`，重点看新增奖项卡 3→2→1 列堆叠与 Hero 昵称换行。
4. **控制台**：无 404、无 JS 报错；`prefers-reduced-motion` 下动画降级。
5. **内容**：Hero 文案与 6 项奖项正确；全站 HTML 无「求职意向」残留（Markdown 中说明性文字除外）。
6. **v1.7 场景交互（桌面 ≥901px 且未减弱动效）**：`document.body.classList.contains('has-css3d') === true`、首页 `scrollHeight` 约等于一屏、`#works/#resume/#contact` 为 `display:none`；6 个 `.scene-tag` 可见且文字分别为「作品 01~04 · 开启」「脆皮烤乳朱 · 看简历」「小信箱 · 联系我」；逐一点击标签与物件本体（宝箱 / 猪 / 信箱）→ `#zoom-modal.is-open`，`.zoom-bar-title` 为对应标题，内容完整；Esc / 点遮罩关闭；拖动后松手不触发；点空白画布不折叠场景；导航三项与 `#works` 直达均打开对应面板；390 / 320 / reduced-motion 下 `has-css3d` 为假且三个区块 `display:block`、无横向溢出。

## 4. 部署步骤

### 4.1 GitHub Pages（推荐）

1. 账号 `zhuzzz1` 的根站 `zhuzzz1.github.io` 已被作业 1 占用（打开根地址即 assignment1），**作业 5 必须发到子路径 `https://zhuzzz1.github.io/assignment5/`**：在 GitHub 新建 Public 仓库 `assignment5`，把 `assignment5/` 内**全部内容**（不是外层文件夹）上传到仓库根目录；或把整个 `assignment5/` 文件夹拖进 `zhuzzz1.github.io` 仓库。**务必包含整个 `other/papercraft/` 文件夹**（three.js + 纸艺库 + `three/addons/renderers/CSS3DRenderer.js`，约 2.2 MB），否则线上首页 3D 村庄会降级为平面纸卡；不要只上传 HTML。
2. **Settings → Pages → Source = Deploy from a branch**，分支 `main`、目录 `/root`（或 `/docs`），保存。
3. 等待 1 分钟左右，访问 `https://<用户名>.github.io/assignment5/`；若仓库名即站点根，则为 `https://<用户名>.github.io/`。
4. 部署后用手机流量与课堂投影分别打开，记录最终 URL 并回填本文件与 `readme.md`。

### 4.2 Cloudflare Pages

1. Cloudflare → Workers & Pages → Create → Pages → Connect to Git（或 Direct Upload 上传 `assignment5` 文件夹）。
2. 构建命令留空；输出目录填 `assignment5`（若上传的是 `assignment5` 内文件则填 `.`）。
3. 部署后获得 `https://<项目名>.pages.dev`，同样做真机与投影验收。

> 课程统一展示入口（非本人站点）：https://nwu-newmedia-2026.pages.dev/ ，第 17～18 周课堂汇报使用。

## 5. 部署前确认（隐私 / 合规）——本人已确认

- [x] **邮箱** `2461118562@qq.com` 在公网首页以 `mailto:` 展示——本人已确认可公开。
- [x] **头像** `images/avatar.jpg` 公网展示——本人已确认可公开。
- [x] **出生年月 / 现居城市 / 民族 / 政治面貌**——本人要求移除，页面已不展示；保留姓名 / 昵称 / 学校专业 / 年级。
- [ ] **6 项奖项**赛事全称、等级、作品名是否与证书一致（文案已按本人 2026-12-15 原文逐字对齐；部署前如发现与证书不符，以证书为准并同步 `index.html` / `readme.md`）。
- [ ] **四个作品链接**是否仍为本人账号、是否可公开访问。
- [x] 页面底部版权与「仅用于课程学习与作品展示」说明保留；无未授权图片 / 字体。

## 6. 待办清单（按优先级）

- **P0** 本人部署到 GitHub Pages：`zhuzzz1.github.io` 根地址已被作业 1 占用，作业 5 需发到子路径 `https://zhuzzz1.github.io/assignment5/`（新建仓库 `assignment5` 上传内容，或把 `assignment5/` 文件夹放进 `zhuzzz1.github.io` 仓库），详见 `readme.md` 第六节；部署后回填最终 URL。联系区两个按钮 v1.7 已按此地址填好（部署前 404 属正常），若仓库名不同改这两个 `href`。
- **P0** 部署后用手机流量与课堂投影分别打开，记录最终 URL 并回填本文件与 `readme.md`。
- **P1** 真机（iOS/Android）与课堂投影（16:9）验收：字号、触控热区、外链跳转、吸顶导航遮挡。
- **P2** 作品 04 增加更多配图 / 轻量交互；视需要引入 Three.js 等增强，并更新 `plan.md`、`design.md` 与本文件。
- **P2** 准备 3–5 分钟课堂讲解词（建议路径：Hero → 数据 → 作品集 4 卡 → 简历与奖项 → 联系），并准备截图 / 录屏 / 离线副本兜底。

> 按本人 2026-12-15 决定，本期**不做**：简历 PDF 下载按钮（未提供 PDF）。作品 01–03 封面已在 v1.3 用 AI 生成封面补齐（非 CSS 兜底）。如后续改变主意见 `readme.md`「后续可优化」。

## 7. 给下一个 Agent 的可复制指令

> 直接复制以下内容发给 WorkBuddy / 豆包工作 / Codex / ds harness（可按实际情况删改）：

```text
你正在接手一个课程作业静态个人网站，目录在 assignment5/，技术栈为原生 HTML+CSS+JS，无构建。请先完整阅读 readme.md、brief.md、prd.md、plan.md、design.md、skills.md、agent.md、handoff.md，再动手。

【站点目标】个人简历 + 作品集，首页 index.html，二级页 index01~04.html，公共样式 other/style.css、脚本 other/main.js，素材在 images/。严格保持 assignment5/ 目录结构与作业要求的 8 份 Markdown 文档。

【本轮任务】
1. 保持首页 Hero 文案为：“你好呀～我是脆皮烤乳朱，跟我一起用内容与交互，来记录传播的样子吧”；全站不要出现“求职意向：新媒体运营实习生”。
2. 保留“竞赛与荣誉”板块 6 项奖项（2026.09 财经素养一等奖；2026.10 宝鸡渭滨短视频三等奖《一川渭水，万古风华》；2026.11 新文科校金奖《劳育聚善，逐梦童行—义卖助学实践项目》、校银奖《小红帽大学游—乡村教育研学的数字公益创新路径》；2026.11 技术创新创业二等奖《“青禾乡野”—岚皋县枣树村农林牧副渔旅全产业链赋能计划》；2025.12 西咸短视频三等奖《风雅千年》），信息以本人证书为准，不得编造。
3. 四个作品链接原样保留并新窗口跳转（target="_blank" rel="noopener noreferrer"）：
   - https://zhuzzz1.github.io/
   - https://zhuzzz1.github.io/assignment2.github.io/
   - https://zhuzzz1.github.io/assignment3/
   - https://zhuzzz1.github.io/assignment4.github.io/
4. 所有样式优先追加到 other/style.css，复用现有设计变量与组件类；新增组件必须适配 900px/640px 断点，禁止横向滚动；动效支持 prefers-reduced-motion。
5. 基本信息只保留姓名/昵称/专业/院校，不展示手机号、出生日期、现居城市、民族、政治面貌；邮箱与头像本人已确认可公开。实践经历 3 段，政府见习日期为 2026.01.26–2026.02.28。作品 01–03 封面已用 AI 生成图（v1.3），暂不加载简历 PDF 下载按钮。联系区「GitHub 仓库」按钮当前指向 GitHub 主页占位，待本人提供准确地址后替换。
6. 详情页保留侧栏目录与「在新窗口查看原作业」按钮；导航高亮首页为「首页」、详情页为「作品集」。可爱小猪装饰为内联 SVG，遵循 prefers-reduced-motion。改动后同步更新对应 Markdown（至少 readme.md 与 handoff.md），并做本地校验：HTML 标签配对、本地资源存在、外链带 rel、390/360/320px 无横向溢出、控制台无报错。
7. 最后告诉我：改了哪些文件、如何本地预览、如何部署到 GitHub Pages、还有哪些需要我本人确认的事项。本人后续自行部署，不要替我声称已经部署。
```

## 8. 课堂汇报建议（第 17～18 周）

- **演示路径（约 3–5 分钟）**：首页 3D 村庄（点开左下角「你好呀～我是脆皮烤乳朱」卡 → 右下角数据条「3500+ / 300+ / 4 / 6」→ 头像卡）→ 散落村里的 4 个宝箱（逐个开启，展示作业 01～04）→ 点击村里的小猪看简历与 6 项竞赛荣誉 → 木屋前的小信箱联系我。
- **话术要点**：强调「一人一站、内容真实、可玩可点、移动端适配」；说明作品集 / 简历 / 联系都做成村庄里的可点物件（宝箱、小猪、信箱），点开即放大阅读完整内容，移动端则退回普通卡片流。
- **兜底**：提前 `python3 -m http.server` 本地打开；准备首页与各作品截图 / 录屏；若教室网络受限，用本地副本或手机热点演示。

## 9. 版本记录

| 版本 | 日期 | 变更 |
| --- | --- | --- |
| v1.0 | 2026-12-15 | 搭建首页 + 4 详情页 + 公共资源 + 5 份基础文档，完成基础校验 |
| v1.1 | 2026-12-15 | Hero 昵称文案、删除求职意向、新增 6 项竞赛荣誉与样式、补齐 Brief/PRD/Skills，同步全部文档 |
| v1.2 | 2026-12-15 | Hero 逗号修正；基本信息精简（移除出生/现居/民族/政治面貌）、实践经历精简为 3 段并修正见习日期；奖项文案对齐本人原文；详情页新增侧栏目录与新窗口按钮；键盘聚焦与完整减弱动效；隐私确认结果回填；同步全部 8 份文档 |
| v1.3 | 2026-12-15 | 合并素材包新增的作品 01/02/03 AI 封面并接入首页卡片与详情页；新增内联 SVG 可爱小猪装饰（Hero 贴纸 + 联系区）；联系区新增「GitHub 仓库」按钮（当前指向 GitHub 主页占位，待本人提供准确地址后替换）；保留 v1.2 隐私/文案修正，同步全部 8 份文档 |
| v1.4 | 2026-12-15 | 首页改为南洋复古森系 3D 纸艺风格（基于 xikhar/papercraft MIT skill）：整页热带雨林树屋 3D 世界、three.js r187 + 纸艺库本地化、墨绿主色 + 陶土红高亮、style-nanyang.css、3D 降级与减弱动效、移动端适配；内容与链接事实不变；仅改首页（详情页仍 v1.3）；同步全部 8 份文档 |
| v1.5 | 2026-12-15 | 文字真正进入 3D 空间：本地化 CSS3DRenderer，与 WebGL 共用相机，Hero/数据/头像做成立体纸卡并按深度被前景叶穿插遮挡；滚动淡出不挡正文；窄屏/减弱动效降级；修复 320px 溢出、联系区补可见邮箱；事实/外链/奖项不变；同步全部 8 份文档 |
| v1.6 | 2026-12-15 | **内容缩成场景微缩纸牌 + 点击放大**：首屏 Hero/数据/头像三张 CSS3D 卡缩小、贴地嵌进雨林场景并加「点击放大」角标；点击弹出居中放大灯箱展示完整内容（链接可点、Esc/遮罩关闭、锁定滚动、焦点管理）；小卡内链接不误触跳转；`paper-music.js` 等无用文件清理；新增 `START-PREVIEW.bat` 一键本地预览、资源引用加 `?v=16` 防缓存、文档注明「必须走 http(s)，勿双击 file://」；正文/事实/外链/奖项不变；同步全部 8 份文档 |
| v1.9 | 2026-12-16 | **社交账号进村**：红色小书本＝小红书 3863687885，散落豆子＝抖音 1457869871；点物件或纸标签新窗口打开平台官方搜索页；联系面板与手机降级版同步加入账号按钮；`addTarget` 支持 `href` 直达；`?v=20`；同步 8 份文档 |
| v1.8 | 2026-12-15 | **首屏加载幕 + 模块并行预加载**：桌面首次打开先显示内联纸质加载卡「南洋小村落正在搭起来」，3D 就绪后淡出，消除「先平面几秒后立体的闪跳」；12 条 `modulepreload` 并行下载场景模块；import map 前置；失败 / 超时自动撤幕；`?v=19`；事实与降级不变；同步 8 份文档 |
| v1.7 | 2026-12-15 | **作品集 / 简历 / 联系收进首页 3D 村庄，变成可点击物件**：4 个纸雕宝箱散落村庄（点开＝作品 01～04 卡，含「查看作品」外链）；门口粉色剪纸小猪「脆皮烤乳朱」点开＝完整个人简历（宽版灯箱，含 6 奖项）；木屋前小信箱点开＝联系我（邮箱可见、`mailto:`、GitHub 按钮）；每件物件配可键盘聚焦的纸标签（相机投影定位），标签与物件本体皆可点（Raycaster 求交、拖动不误触）；`has-css3d` 下三区块与页脚/滚动提示收起，首页单屏，源 DOM 保留作克隆源与降级内容；灯箱支持按物件标题与宽版、导航与 `#works|#resume|#contact` 拦截为开面板、带锚点进入自动弹面板；资源 `?v=18`；390 / 320 / 减弱动效仍为普通卡片流；事实、外链 rel、隐私不变；同步全部 8 份文档 |
