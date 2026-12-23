# TANGENT《切线》

Henry 的个人杂志。A journal of deliberate detours.

- **在线阅读（GitHub Pages）**：https://anti-pretender.github.io/tangent/
- **撰稿协议（给 AI 的完整提示词）**：https://anti-pretender.github.io/tangent/protocol.html
- **仓库**：https://github.com/Anti-Pretender/tangent

TANGENT 不追热点，不做日更。每想清楚一个问题，才把它写成一篇可以慢慢读的图文：**先写研究论文，再把论文转译成单文件 HTML 长图文**。

---

## 如果你想加一篇新文章

把本仓库地址和主题一起发给 AI，例如：

> 按这个仓库里的 `AGENTS.md` 和 `editorial-protocol.md`，给 TANGENT 加一篇关于「为什么……？」的文章。

AI 会按下面的流程工作：

1. 先读 `AGENTS.md` 和 `editorial-protocol.md`；
2. 按撰稿协议先完成研究论文，标注“第一阶段：论文完成”；
3. 把定稿转译成单文件长图文 HTML，放到 `articles/<slug>/index.html`；
4. 更新 `index.html` 的门户卡片、`ARTICLES` 数据、文章计数和 `data/articles.json`；
5. 提交到 `main` 分支，GitHub Pages 自动发布。

详细操作规范见 [`AGENTS.md`](AGENTS.md)；完整提示词见 [`editorial-protocol.md`](editorial-protocol.md) 或网页版 [`protocol.html`](protocol.html)。

---

## 目录结构

```
index.html                # 杂志门户（单页；首屏、导读、卡片、专题、总目录、搜索、阅读单）
protocol.html             # 撰稿协议（给 AI 的完整提示词，可一键复制）
editorial-protocol.md     # 同一份提示词的纯文本版，方便 AI 直接读取
AGENTS.md                 # 给 AI 的加稿 / 改版操作说明
data/articles.json        # 文章清单（机器可读，与 index.html 中 ARTICLES 同步）
articles/<slug>/index.html# 新文章的独立长图文（每个新文章一个目录）
assets/<slug>/            # 可选：新文章自带的封面与配图
.github/workflows/publish.yml # GitHub Pages 自动部署
```

## 现有文章（第 01 期 · 2026-12-23）

| # | 标题 | 链接 |
| --- | --- | --- |
| 封面 | 广东有几种话：124 个县级单元，重画“三大民系”的边界 | https://4mnrbqr6a1wr0.doubao.link/app/app_17mhut0z9ae |
| 01 | 从珠三角到南洋：广府、客家、闽南的三条出海路线 | https://4mnrbqr6a1wr0.doubao.link/app/app_17mhxxyn6k3 |
| 02 | 中国“单身率”地图：31 个省份，谁在晚婚，谁只是年轻人多？ | https://aka.doubaocdn.com/s/Q2h3t9UWEA |
| 03 | 电白“光棍率”高吗？一份基于七普数据的核查 | https://aka.doubaocdn.com/s/YgAKhrUpiX |
| 04 | 失衡的出生：中国出生性别比为何降了二十年，又停在半路？ | https://4mnrbqr6a1wr0.doubao.link/app/app_17mhycgpafc |
| 05 | 时间的账单：产妇年龄如何影响母亲与孩子 | https://4mnrbqr6a1wr0.doubao.link/app/app_17mhx91j4sz |
| 06 | 跑得快，不是一个种族的事：人种、血统与体育表现的证据审查 | https://4mnrbqr6a1wr0.doubao.link/app/app_17mj0dy9hwy |

> 注：第 01 期的 7 篇文章目前链接到已发布的在线页面；从下一期开始，新文章直接放在本仓库的 `articles/` 下。

## 本地预览

纯静态站点，没有构建步骤。直接双击 `index.html` 即可浏览；或在本目录运行：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

## 设计与写作原则

- 封面与卡片主视觉用 AI 生成的编辑插画（《经济学人》式概念画面），不用代码画 SVG 封面；文字用 HTML 叠加。
- 标题用“主标题 + 副题”，把对象、问题与范围讲清楚；不要过短或让人不明所以。
- 色彩不整套复用同一种米色 + 朱红 + 深青：每个栏目 / 文章有自己的强调色，区块之间有冷暖与明暗的节奏变化。
- 数据必须可核查，文末列来源；地图与图表注明口径与“示意 / 非精确边界”。
