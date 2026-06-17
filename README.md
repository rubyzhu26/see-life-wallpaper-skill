# 看见生活 · See Life

![See Life](https://img.shields.io/badge/Skill-See%20Life-FF6B9D?style=flat-square)
![Five Senses](https://img.shields.io/badge/五感-壁纸-FFB347?style=flat-square)
![Claude Code](https://img.shields.io/badge/Claude%20Code-Supported-6B5B95?style=flat-square)

> 每天一句感受，变成一张属于你的手机壁纸。

一个适配 Claude Code 的五感记录壁纸生成 Skill。把你每天的感官体验（看到、听到、闻到、摸到、尝到的）变成一张带有艺术意象插图的精美手机壁纸。

---

## 30 秒开始

把这段话发给 Claude Code：

```text
帮我安装看见生活壁纸 Skill。请把 https://github.com/rubyzhu26/see-life-wallpaper-skill 克隆到 ~/.claude/skills/see-life-wallpaper-skill，然后执行 npm install。
```

安装后直接说：

```text
今天吃了意大利面很好吃，天气很热喝了水很幸福。帮我做张壁纸。
```

---

## 效果

- 🎨 **6 种情绪风格** — 温暖 / 平静 / 思念 / 明亮 / 孤独 / 力量
- 🖌 **6 位艺术家画风** — Miró / Kandinsky / Klee / Calder / Kusama / Hilma af Klint
- 🌈 **Instagram 式渐变背景** — 多色流动，有活力但不刺眼
- ✍️ **中英双语排版** — 中文细宋体主角 + 英文斜体衬线跟随
- 💬 **诗人/哲学家引言** — 汪曾祺、里尔克、加缪、木心、王维……
- 📱 **手机壁纸尺寸** — 一加 13 / iPhone 15 Pro Max / 通用 Android
- 🧠 **AI 自动判断** — 从你的一句话中提取感官、情绪、意象，全自动生成

---

## 使用方式

对 Claude Code 说类似的话：

```text
帮我做张壁纸：今天下班路上闻到桂花，想起外婆。
```

```text
今天扛过了很累的一周。做张壁纸。
```

```text
一个人吃饭，只有筷子碰碗的声音。看见生活。
```

```text
风穿过走廊，窗帘鼓起来又落下。五感记录。
```

AI 会自动：
1. 判断感官类型（嗅觉/触觉/听觉……）
2. 判断情绪（思念/力量/平静……）
3. 选择匹配的渐变背景 + 艺术家画风
4. 配一句诗人/哲学家的话
5. 绘制 SVG 意象图形
6. 渲染为手机壁纸 PNG
7. 放到 Downloads 文件夹

---

## 设计语言

### 排版

```
花体标签（Sacramento）     →  Something I tasted
中文细宋体 200 极细        →  意大利面很美味
英文斜体衬线 跟在下方      →  The pasta was delicious.
引言 + 作者                →  四方食事，不过一碗人间烟火。—— 汪曾祺
```

### 视觉

- **背景**：Instagram 风多色渐变（每种情绪不同色彩流动）
- **图形**：Miró/Klee/Kandinsky 风格的抽象 SVG，粗细线条对比
- **字体**：中文 Noto Serif SC 200 极细 + 英文 Cormorant Garamond italic
- **色调**：暖棕文字，融入渐变背景

### 情绪 × 艺术家

| 情绪 | 渐变色调 | 艺术家 | 画面感觉 |
|------|---------|--------|---------|
| 🌅 温暖 | 杏→粉→紫→蓝 | Miró | 有机色块+粗线+星星 |
| 🌊 平静 | 蓝→白→薄荷→青 | Calder | 悬挂漂浮+极简 |
| 🌙 思念 | 紫→靛蓝→暮粉 | Klee | 细线拼贴+月牙+路径 |
| ⚡ 明亮 | 杏→粉→紫→蓝 | Miró | 大胆原色+童趣 |
| 🍂 孤独 | 灰→冷紫→暗蓝 | Kusama | 无限圆点+扩散 |
| 🔥 力量 | 黑→棕→暗金→暗红 | Kandinsky | 同心圆+张力线 |

---

## 目录结构

```
see-life-wallpaper-skill/
├── SKILL.md                    ← Skill 主文件：工作流 + 视觉定稿
├── README.md                   ← 本文件
├── render.mjs                  ← Playwright 渲染脚本
├── package.json
├── assets/
│   └── template-final.html     ← 最终定稿模板
├── references/
│   └── visual-system.md        ← 艺术家参考 + SVG 规范 + 配色
├── entries/                    ← 每日记录存档
└── output/                     ← 生成的壁纸
```

---

## 核心理念

1. **不是日记** — 不需要写一段话，一句话就够
2. **不是工具** — 是每天停下来 3 秒钟的仪式
3. **中文是主角** — 英文是呼吸，花体是氛围
4. **意象不是插画** — 你感觉到它，而不是认出它
5. **壁纸是载体** — 每次解锁手机，看到的是你今天活过的证据

---

## 产品方向

这个 Skill 是未来产品的原型验证：

```
Skill（现在）→ 小程序/App（未来）
  · 每天记录五感
  · 生成壁纸（免费）
  · 月度视频回顾（付费）
  · 年度实体书（付费）
  · 陀螺仪动态壁纸（App 独有）
```

---

## 安装

### 方式一：发给 AI

> 帮我安装"看见生活"壁纸 Skill。克隆到 ~/.claude/skills/see-life-wallpaper-skill，执行 npm install。

### 方式二：手动

```bash
git clone https://github.com/rubyzhu26/see-life-wallpaper-skill.git ~/.claude/skills/see-life-wallpaper-skill
cd ~/.claude/skills/see-life-wallpaper-skill
npm install
```

### 方式三：npx

```bash
npx skills add https://github.com/rubyzhu26/see-life-wallpaper-skill --skill see-life-wallpaper-skill
```

---

## 依赖

- Node.js 18+
- Playwright（自动安装 Chromium）

---

## 为什么记录五感？

塞内卡说，"生命并非短暂，是我们荒废了大部分。"

神经科学告诉我们：时间的长度不取决于时钟，而取决于你创造了多少记忆。当每一天都一样——同样的通勤、同样的外卖、同样地刷手机——大脑会把它们压缩成一个点。一年回头看，像只过了一周。

但如果你每天停下来 3 秒钟，感受一个细节——咖啡的温度、雨的声音、桂花的气味——这个细节就变成一颗记忆的锚点。锚点越密，回忆时时间就越长。

**"看见生活"做的事很简单：帮你每天种下一颗锚点。**

未来回头看，你的 2026 年不是空白的一年，而是有温度、有气味、有声音的 365 天。

---

## Why Record Your Five Senses?

Seneca wrote, "Life is long enough, if you know how to use it."

Neuroscience tells us: the length of time is not measured by clocks, but by how many memories you create. When every day is the same — same commute, same takeout, same scrolling — your brain compresses them into a single point. A whole year looks back like just one week.

But if you pause for 3 seconds each day to notice one detail — the warmth of your coffee, the sound of rain, the scent of osmanthus — that detail becomes an anchor in your memory. The denser the anchors, the longer time feels.

**What "See Life" does is simple: help you plant one anchor every day.**

When you look back, your 2026 won't be a blank year — it will be 365 days filled with warmth, scent, and sound.

---

## 灵感来源 / Inspiration

- Seneca《De Brevitate Vitae》—— "Life is long enough, if you know how to use it"
- Henri Bergson「Duration」—— Subjective time = memory density
- David Eagleman — More novel experiences → time feels longer
- Joan Miró / Paul Klee / Kandinsky — 点线面 / dots, lines, planes
- Instagram — gradient color language
- "现在的你在给未来的自己埋彩蛋" — "The present you is hiding Easter eggs for your future self"

---

## License

MIT © 2026
