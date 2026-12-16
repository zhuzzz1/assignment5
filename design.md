# 设计规范 Design.md

> 项目：朱悦欣个人网站（assignment5）
> 版本：v1.9（2026-12-16）
> 适用范围：`index.html`、`index01~04.html`、`other/style.css`

## 1. 设计定位

- **气质**：v1.4 起**首页**改为「南洋复古森系 · 立体纸艺（pop-up papercraft）」风格——整页是一个热带雨林树屋 3D 纸艺世界；v1.5 起文字不再浮于画布之上，而是以 CSS3D 立体纸卡**真正进入 3D 空间**，被前景纸叶穿插遮挡，融在动画空隙里；v1.6 起三张内容卡缩小为嵌进场景的微缩纸牌、点击弹出放大灯箱阅读；v1.7 起**作品集、简历、联系方式也离开正文、住进村里**——作品集＝散落村庄的 4 个纸雕宝箱、简历＝村中央一只会蹦跳的粉纸小猪「脆皮烤乳朱」、联系＝木屋门前的小信箱，桌面首页收成一屏可玩的立体村庄，点物件 / 纸标签即弹出放大灯箱阅读完整内容。**四个详情页 `index01~04.html` 仍保持 v1.3 的纸感杂志风**（按本人要求只改首页）。
- **首页关键词**：墨绿、藤黄、做旧米、木棕、陶土红；哑光卡纸、深棕切边+受光高光、纸纤维、柔和有色投影、纸片铰链弹出、衬线标题。
- **详情页关键词（未改）**：米白纸感、墨色文字、朱砂红点睛、金色点缀、衬线标题。
- **原则**：内容优先、可读性优先、移动端可用；动效服务于信息层级，不喧宾夺主。

> 首页风格依据开源 skill `xikhar/papercraft`（MIT）构建，3D 引擎 three.js r187 与纸艺库均下载到 `other/papercraft/` 本地，课堂离线可用；场景为自定义南洋雨林树屋，非复制示例内容。

## 2. 色彩系统（CSS 变量）

### 2a. 首页 v1.4（`other/style-nanyang.css`，南洋复古森系）

| 变量 | 色值 | 用途 |
| --- | --- | --- |
| `--paper` | `#e8dfc6` | 做旧米 · 页面底 |
| `--card` | `#f0e7d0` | 卡纸面（奶油纸白，非纯白） |
| `--core` | `#faf3e2` | 受光侧高光（仅高光，不做大填充） |
| `--ink` | `#332a1c` | 主文字（墨棕，非纯黑） |
| `--green` | `#2f5641` | **主色·墨绿**（替代原朱砂红主色） |
| `--gold` | `#c8a24a` | 藤黄点缀 |
| `--terra` | `#b9603f` | 陶土红（替代朱砂红，用于昵称高亮/数字/强调） |
| `--cut` / `--contact` / `--cast` | 内高光+深棕切边 / 接触阴影 / 投射阴影 | 纸艺厚度三件套 |
| `--fibre` | 内联 SVG turbulence | 纸纤维底纹（只压暗 3–6%） |

> 首页昵称「脆皮烤乳朱」高亮由朱砂红改为**陶土红 `--terra`**；全站首页不再出现朱砂红 `#a63a2c`。

### 2b. 详情页 v1.3（`other/style.css`，保持不变）

| 变量 | 色值 | 用途 |
| --- | --- | --- |
| `--paper` | `#f7f3ea` | 页面主背景（米白） |
| `--card` | `#fffdf8` | 卡片背景 |
| `--ink` | `#23201b` | 主文字（墨色） |
| `--red` | `#a63a2c` | 主强调色（朱砂） |
| `--gold` | `#b08d4f` | 点缀金 |

### 奖项等级徽章配色

| 等级 | 文字色 | 背景 | 描边 |
| --- | --- | --- | --- |
| 金奖 / 一等奖（`lv-gold`） | `#7a5a1e` | `rgba(176,141,79,.18)` | `rgba(176,141,79,.45)` |
| 银奖 / 二等奖（`lv-silver`） | `#46515c` | `rgba(120,134,148,.16)` | `rgba(120,134,148,.4)` |
| 铜奖 / 三等奖（`lv-bronze`） | `#8a4a2c` | `rgba(166,90,54,.13)` | `rgba(166,90,54,.38)` |

> 颜色仅用于等级识别，不代表奖项含金量的官方排序；展示以证书为准。

### 2c. 首页 3D 世界架构（v1.4 新增，v1.5 文字入景，v1.6 微缩纸牌，v1.7 单屏村庄）

- **视觉主体**：`#world` 固定全屏 3D 画布，承载南洋雨林木屋纸艺村庄（纸片切边/纤维/柔和投影/铰链弹出）：陶土红瓦顶木屋（藤黄窗光、暖灯）、十字雨林大树与红叶、龟背竹/芭蕉/棕榈、柏树、苔石、小路、前景虚化大叶。
- **单屏（v1.7）**：3D 模式（`body.has-css3d`）下 `#works / #resume / #contact / .site-footer / .scroll-cue / .stage-grid` 隐藏，`.stage` 高度 `calc(100vh - 59px)` 且 `padding:0`，整页只有一屏；`#css3d-layer` 不再随滚动淡出（没有下方正文可滚）。源 DOM 保留（隐藏）作为灯箱克隆源与降级内容。
- **文字真正进入 3D（v1.5 核心变更）**：不再把文字做成浮于画布之上的 HTML 层。`#css3d-layer`（z-index 3）用 three.js 官方 `CSS3DRenderer` 与 WebGL **共用同一相机**，把 Hero 主文案、数据条、头像卡作为 `CSS3DObject` 按 3D 坐标摆放，产生透视倾斜、纸艺厚度与深度错落；前景纸叶同为 CSS3D 对象，按深度排序夹在相机与文字卡之间 → **文字"融在动画空隙"、被叶片穿插遮挡**，而非浮于表面。卡片是真实 DOM，外链/按钮可点、文字可选、可访问。
- **卡片来源**：`#c3d-hero / #c3d-stats / #c3d-note` 为源卡；场景脚本克隆它们进 CSS3D 层，3D 启用时（`body.has-css3d`）源卡隐藏；克隆卡样式在 `style-nanyang.css` 的 `.c3d-card` 段。三张微缩纸牌位置：自我介绍左下、数据条右下、头像卡右侧（压在宝箱 01 与 02 之间）。
- **可点物件（v1.7，`scene-nanyang.js`）**：
  - 宝箱×4：`buildChest(num)` 7 层纸雕（箱体 / 穹顶盖 / 金箍 / 双肩带 / 锁扣 / 编号吊牌），宽 3.8 高 2.9、缩放 0.78，木棕箱体 + 藤黄铜件 + 奶白编号牌（`P.text(num)`），`layeredCard` 做浮雕。
  - 小猪：`pigPiece(h)` 浅粉 `#e7a79c` 正面剪纸猪（卷尾 / 四蹄 / 垂耳 / 大鼻头 / 腮红 / 鼻孔眼睛为平面印刷层），高 2.15、宽 1.45h，`sway:0.18`，`onStep` 中按 `|sin(t*1.35)|*0.07` 轻轻蹦跳（减弱动效时静止）。
  - 小信箱：`buildMailbox()` 6 层纸雕（木座 / 陶土红筒身+圆顶 / 金箍 / 顶珠 / 奶白面板 / 信封与投出的信），高 3.8、缩放 0.98。
  - 坐标集中在 `SPOTS`（`work1 5.8,-3.6`、`work2 11.2,-2.2`、`work3 3.4,1.0`、`work4 -12.6,-2.6`、`pig -0.4,0.2`、`mail 1.6,-4.6`），`buildWorld()` 开头 `mark()` 让植被避让。
- **纸标签 `.scene-tag`**：每件物件一枚普通 HTML 按钮（`#scene-labels` 固定层，`pointer-events:none`），每帧用 `Vector3.project(H.camera)` 投影到物件顶部并 `translate3d(x,y,0) translate(-50%,-100%)`；奶白纸底 + 墨棕描边的圆角小签，下缘小三角指向物件，左侧圆点按类型着色（作品＝藤黄、小猪＝柔粉、信箱＝墨绿）。悬停 `.is-hot` 高亮；`display:none` 时不可聚焦。
- **拾取**：`THREE.Raycaster` 对物件 `group` 求交，向上找 `userData.c3dId`；`pointermove` 悬停切 `cursor:pointer`，`pointerdown/up` 位移 ≤6px 才算点击；点击标签或物件本体都调用 `window.openC3dZoom(id, title)`。
- **放大灯箱（`#zoom-modal`，`main.js`）**：克隆源 DOM（去 `id`、`.reveal` 加 `in`），纸带标题栏按 `ZOOM_META` 显示「✦ 宝箱 01 · …」「✦ 小猪的悄悄话 · 个人简历」（宽版 `zoom-panel--wide`，`min(960px,94vw)`）「✦ 村口信箱 · 联系我」「✦ 作品集 · 四个作品」；`×` / 遮罩 / `Esc` 关闭，锁定背景滚动、焦点归还；灯箱内 `.sec-head / .work-card / .works-grid / .cover / .awards / .contact` 样式复位到纸感杂志风，640px 下作品单列。
- **底部提示条 `.scene-hint`**：仅 3D 模式显示，奶白纸签居中悬浮：「点击村里的小纸牌放大阅读 · 宝箱开启作品 · 小猪看简历 · 信箱联系我」+「© 2026 朱悦欣 · 课程作业 assignment5」。
- **技术**：`three.js r187`（`other/papercraft/three/`，含 `three/addons/renderers/CSS3DRenderer.js`）+ papercraft 纸艺库（`other/papercraft/lib/`）+ harness（`templates/harness.js`）+ 自定义场景 `templates/scene-nanyang.js`；import map 映射 `three`、`three/addons/`、`papercraft/`（值必须以 `./` 开头，裸路径会被浏览器忽略）。
- **降级**：屏宽 ≤900px、`prefers-reduced-motion: reduce` 或无 WebGL 时不启用 CSS3D 与场景物件，`.stage-*` / `#works` / `#resume` / `#contact` 以普通纸卡在正文流中依原顺序平铺（作品 4 卡 → 简历基本信息 / 技能 / 3 段实践 / 6 奖项 → 联系区），纸标签与底部提示条隐藏；无 WebGL 另显示 `#world-fallback` 静态渐变；减弱动效时纸片不弹出、无漂浮叶/鸟、小猪不蹦跳、CSS 动效全关。
- **纸艺开合**：`autoOpen:false`，由 `H.cue(0.08, () => H.setOpen(true))` 自动打开一次，点空白画布不会误折叠。
- **资源版本**：`index.html` 中 `style-nanyang.css`、`main.js`、`scene-nanyang.js` 及动态 `import()` 统一带 `?v=20`，避免浏览器缓存旧版。
- **加载幕（v1.8）**：`index.html` `<head>` 内联 `#c3d-boot-css` 与同步判定脚本——条件与场景启用 CSS3D 完全一致（非 `file:`、`min-width:901px`、非 `prefers-reduced-motion`、有 WebGL，探测上下文当即释放）；满足则给 `<html>` 加 `c3d-pending`：`#c3d-boot`（z 9998）淡入、锁滚动，显示纸质小卡（朱砂小标 + 墨绿宋体标题「南洋小村落正在搭起来」+ 金→陶土红进度条 + 说明 + 虚线内框）；`scene-nanyang.js` 置位 `has-css3d` 时调用 `__c3dBootDone()` 撤类，幕用 0.55s 淡出露出正在展开的村庄。失败 / 错误 / 12 秒超时同样撤幕回到普通纸卡流。因内联在 HTML，不依赖外部样式缓存。
- **预加载（v1.8）**：12 条 `<link rel="modulepreload">` 对应场景的全部静态依赖（模板、harness、three 及 core、CSS3DRenderer、paperkit-2d/3d、paper-life、paper-motion、paper-sound、countryside、built-ground）；**`<script type="importmap">` 必须排在所有 `modulepreload` 之前**，否则浏览器会忽略 import map，裸路径 `three` 无法解析。
- **社交物件（v1.9）**：`buildRedBook` 用 5 层纸雕（书页 / 红封面 / 深红书脊 / 奶白书名签「小红书 + ID」/ 金色书签带），`buildBeanPile` 用 6 颗深色椭圆豆（青 / 玫红高光）散落叠放；位置在木屋左前 `(-9,-4)` 与 `(-11.2,-4)`，避开 Hero 卡和前景叶。`addTarget({href})` 把纸标签变成普通 `<a>`，物件 `pointerup` 命中后直接 `window.open`，其余物件仍开灯箱；标签 `kind=xhs/dy` 用红 / 抖音色圆点。
- **离线**：three.js（含 CSS3DRenderer）与纸艺库全部本地化，无 CDN 依赖；课堂断网可正常渲染。

## 3. 字体与排版

- **标题字体**：`"Noto Serif SC", "Songti SC", "STSong", "SimSun", serif`（衬线，杂志感）。
- **正文字体**：`-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`。
- **字号阶梯（桌面）**：Hero 主标题约 40–46px；区块标题 26–30px；卡片标题 17–18px；正文 15–16px；辅助文字 12.5–13.5px。
- **行高**：正文 1.75–1.85，标题 1.3–1.4。
- **容器宽度**：`.wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }`。
- **段落**：正文最大行宽建议 68–72 字符，避免过长难读。

## 4. 布局与栅格

- 桌面：作品卡 `repeat(2, 1fr)`；简历 `resume-grid` 左 340px / 右 1fr；奖项卡 `repeat(3, 1fr)`；详情页正文 + 300px 侧栏。
- 平板（≤900px）：简历 / 详情转单列；奖项 2 列；数据条 2 列。
- 手机（≤640px）：作品 / 技能 / 奖项全部单列；导航精简；Hero 字号下调；联系区按钮纵向堆叠。
- 间距基准：区块纵向 `padding: 72px 0`（移动端 52px）；卡片内边距 20–26px；卡片间隙 18–22px。

## 5. 组件规范

### 5.1 导航 `.site-nav`

- 吸顶 `position: sticky; top: 0`，半透明米白 + 底部细描边 + 轻微毛玻璃。
- 左侧品牌「朱悦欣 · 作品集」，右侧锚点：首页 / 作品集 / 简历 / 联系我。
- 当前页项加朱砂下划线 / 强调色（`main.js` 按文件名高亮）。

### 5.2 Hero `.hero`

- 左文右图两栏（移动端单列，图在下）。
- 主标题使用指定文案：「你好呀～我是**脆皮烤乳朱**，跟我一起用内容与交互，来记录传播的样子吧」；昵称用 `.accent` 朱砂色。
- 头像 `images/avatar.jpg`，4:5 竖版、圆角、细描边、柔和阴影；头像下方徽章保留真名「朱悦欣」与身份「新媒体 · 交互 · 传播」。
- 主按钮「查看作品集」朱砂实心；次按钮「下载简历 / 联系我」描边样式。

### 5.3 数据条 `.stats`

- 4 项：`3500+ 公众号阅读`、`300+ 统筹社团成员`、`4 课程代表作`、`6 竞赛获奖`。
- 数字用衬线大字 + 朱砂色，标签用弱化小字；移动端 2 列。

### 5.4 作品卡 `.work-card`

- 封面区 16:9（`.work-cover{aspect-ratio:16/9}`，`img{object-fit:cover}`）：作品 01/02/03 为 AI 生成无字插画（红金国风 / 墨绿书桌 / 深蓝传播概念，1280×720），作品 04 为原站提取图；左上角 `.tag` 胶囊标签叠层。无封面时才用 CSS 渐变 + 衬线大字兜底。
- 卡片含标题、简介、技术标签（`.tag`）、「查看作品 →」；整卡可点进详情页。
- 悬停：`translateY(-6px)` + 阴影加深 + 封面 `scale(1.04)` + 箭头右移。

### 5.5 简历 `.resume-grid`

- 左栏 `.resume-card`：基本信息（姓名 / 昵称 / 专业 / 院校；**无求职意向、无手机号、无出生/现居/民族/政治面貌**）、专业技能标签。
- 右栏：实践经历时间线 `.exp-item`（左侧朱砂竖线 + 圆点，时间金色小字，组织 + 职位，成果正文）。

### 5.6 竞赛与荣誉 `.awards`（v1.1 新增）

- 区块标题 `.awards-title`：衬线 22px + 左侧 6px 朱砂竖条；副说明 `.awards-sub`。
- 网格 `.awards-grid`：桌面 3 列、≤900px 2 列、≤640px 1 列。
- 卡片 `.award-card`：米白卡底、14px 圆角、细描边；顶部 `.award-top` 为时间（金色）+ 等级徽章（`lv-gold/silver/bronze`）；下方赛事名 `h4`、角色 `.award-role`、作品名 `.award-work`（浅底 + 左侧金色竖条）。
- 悬停与作品卡一致：上浮 + 阴影。

### 5.7 详情页 `.detail-*`

- 面包屑、标题、导语、标签、封面、正文 `.detail-body`（正文 + 侧栏）。
- 侧栏 `.detail-side`：信息卡 + 侧栏目录（`.side-toc`，本页 h2 锚点跳转）+「在新窗口查看原作业」朱砂按钮（`target="_blank" rel="noopener noreferrer"`）。
- 底部 `.pager`：上一篇 / 下一篇，01→02→03→04→首页闭环。

### 5.8 联系区 `.contact`

- 深墨色背景 + 米白文字，居中标题与说明；三个按钮：邮箱（`mailto:`，内联 SVG 信封图标）、GitHub Pages（外链，SVG 图标）、返回作品集（描边）。
- 页脚 `.site-footer`：版权「© 2026 朱悦欣 · 仅用于课程学习与作品展示」+ 课程说明。

### 5.9 场景物件与标签（v1.7 新增，仅首页 3D 模式）

- **宝箱**：木棕（`--wood` 系）+ 藤黄铜件（`--gold` / 金箍）+ 锁孔墨棕 + 奶白编号吊牌，编号 01～04；散落布局右中 / 右后 / 中前 / 左后，彼此不重叠、不被纸牌与前景叶遮挡。
- **小猪**：柔粉 `#e7a79c`，深一档描边，腮红柔粉、鼻头浅一号，朝正面略偏右，站在小路旁；标签「脆皮烤乳朱 · 看简历」。
- **小信箱**：陶土红 `#b9603f`（暗部 `#9c4c31`）圆顶邮筒 + 木棕底座 + 藤黄箍与顶珠 + 奶白面板 + 信封；位于木屋门前右侧、Hero 纸牌右上方，完整露出不被遮挡；标签「小信箱 · 联系我」。
- **标签 `.scene-tag`**：奶白纸底、1.5px 墨棕描边、圆角 999px、12px 衬线/黑体混排、轻投影；左侧 7px 圆点（作品 `.tag-card` 藤黄 / 小猪 `.tag-pig` 柔粉 / 信箱 `.tag-mail` 墨绿）；悬停上浮变亮（`.is-hot`）。

## 6. 动效规范

- **入场**：`.reveal` 默认 `opacity:0; transform: translateY(22px)`；`.reveal.in` 过渡到可见，`transition: .7s cubic-bezier(.22,.61,.36,1)`；由 `IntersectionObserver` 触发，只执行一次。
- **悬停**：卡片 `transform: translateY(-4~6px)`、阴影过渡 0.25–0.3s；按钮 / 箭头位移 0.2s。
- **平滑滚动**：`html { scroll-behavior: smooth; }`，锚点 `scroll-margin-top` 避开吸顶导航。
- **键盘可达**：链接 / 按钮 `:focus-visible` 显示朱砂描边。
- **降级**：`@media (prefers-reduced-motion: reduce)` 关闭全部过渡与位移（含悬停 transform、`pig-bob` 浮动），直接显示内容。
- **3D 场景（v1.7）**：纸艺纸片铰链升起（一次性）；小猪原地轻轻蹦跳（振幅 0.07、周期约 4.6s）；漂浮叶与飞鸟；悬停物件或标签时标签高亮、光标变手型；所有 3D 动效在 `prefers-reduced-motion` 下静止。灯箱开合为纸感缩放 + 淡入（CSS 过渡，减弱动效时改为直接显隐）。
- **克制**：不使用闪烁、强旋转、自动播放音效；动效不遮挡文字与按钮。

## 7. 响应式断点

| 断点 | 调整 |
| --- | --- |
| `max-width: 900px` | **首页退出 3D 村庄模式**（不加载 CSS3D / 宝箱 / 小猪 / 信箱，回到普通纸卡流）；Hero 两栏转单列；简历 / 详情转单列；作品 2 列保持或转 1 列；奖项 3→2 列；数据条 2 列；导航字号缩小 |
| `max-width: 640px` | 作品 / 技能 / 奖项全部单列；Hero 标题与按钮缩放；联系按钮纵向；卡片内边距减小；导航可横向滚动或精简 |
| 超宽屏 `min-width: 1400px` | `.wrap` 可保持 1120px 居中，不无限拉宽正文 |

## 8. 图片与图标规范

- 头像：4:5 竖版，`object-fit: cover; object-position: center top`，建议 720×992、JPEG < 300KB。
- 作品封面：16:9，JPEG，约 1280×720（1200–1600px），`object-fit:cover`；作品 01/02/03 为 AI 生成无字插画，作品 04 为原站提取图；无封面时才用 CSS 渐变兜底，不使用失效外链图。
- 可爱小猪装饰：Hero 头像旁贴纸（`.pig-sticker`，78px）与联系区点缀（`.contact-pig`，62px）均为内联 SVG，配色 `--card` 底 + 柔粉 / 朱砂细节，呼应昵称「脆皮烤乳朱」；Hero 贴纸 `pig-bob` 轻微浮动，`prefers-reduced-motion` 下静止；移动端缩小至 62/48px，不溢出。版权零风险，不使用外部图片。
- 图标：优先内联 SVG（`currentColor` 继承颜色），不依赖图标 CDN；站点图标 `images/favicon.svg`。
- 所有 `<img>` 必须有 `alt`；装饰性图片可 `alt=""`。

## 9. 可访问性与合规

- 语义化标签：`header/nav/main/section/article/footer`；标题层级 `h1→h2→h3→h4` 不跳级。
- 颜色对比度：正文与背景对比度满足可读要求（墨色 `#23201b` on 米白 `#f7f3ea` 足够；弱化文字不用于关键信息）。
- 键盘可达：所有链接 / 按钮可 Tab 聚焦，`:focus-visible` 有明显描边。
- 外链安全：`target="_blank"` 必须配 `rel="noopener noreferrer"`。
- 隐私：公网不展示手机号；邮箱、头像等公开前本人确认；不使用未授权肖像 / 版权素材。

## 10. 后续扩展建议（不改变当前规范）

- 深色模式：新增 `[data-theme="dark"]` 变量覆盖，保持组件类名不变。
- 作品筛选：在作品区加 `data-tag` 与 JS 过滤，复用 `.work-card`。
- 作品 04 更多配图：按 `work4-*.jpg` 命名追加，详情页用统一图廊样式。
- Three.js / React / Vue 增强：仅在确有必要时引入，并在 `plan.md`、`handoff.md` 记录构建与部署变化。
