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
3. 把定稿转译成单文件长图文 HTML，放到 `articles/<slug>/index.html`，封面放到 `assets/covers/`；
4. 更新 `index.html` 的 `ARTICLES`、标签筛选、本期封面与计数，以及 `data/articles.json`；
5. 提交到 `main` 分支，GitHub Pages 自动发布；
6. 给出 GitHub 文章页、GitHub Pages 阅读页和门户首页的直接链接。

详细操作规范见 [`AGENTS.md`](AGENTS.md)；完整提示词见 [`editorial-protocol.md`](editorial-protocol.md) 或网页版 [`protocol.html`](protocol.html)。

---

## 目录结构

```
index.html                     # 杂志门户（本期封面 → 标签筛选 → 横向封面轨道）
protocol.html                  # 撰稿协议（给 AI 的完整提示词，可一键复制）
editorial-protocol.md          # 同一份提示词的纯文本版，方便 AI 直接读取
AGENTS.md                      # 给 AI 的加稿 / 改版操作说明
data/articles.json             # 文章清单（机器可读，与 index.html 中 ARTICLES 同步）
articles/<slug>/index.html     # 文章长图文（每篇一个目录）
assets/covers/<slug>.jpg       # 3:4 竖版封面
assets/covers/<slug>-wide.jpg  # 16:9 文章头图
.github/workflows/publish.yml  # GitHub Pages 自动部署
```

## 现有文章（第 04 期 · 2026-12-26）

| # | 标签 | 标题 | 链接 |
| --- | --- | --- | --- |
| 11 | 医学健康 | 自闭症谱系障碍分析：从 1/150 到 1/31，为什么「被看见」不等于「大流行」？ | [打开](articles/autism-asd/index.html) |
| 10 | 历史地理 | 中国南北政治命运分析：为什么统一总由北方发起？ | [打开](articles/north-south-politics/index.html) |
| 09 | 社会人文 | 中国下跪文化分析｜The Bending Knee | [阅读](https://anti-pretender.github.io/tangent/articles/bending-knee/index.html) |
| 01 | 地理与语言 | 广东方言分析：粤语、客家话、潮汕话与 124 个县级方言区 | [打开](articles/guangdong/index.html) |
| 02 | 地理与语言 | 广东人下南洋路线分析：广府、客家、闽南的三条出海路线 | [打开](articles/down-south/index.html) |
| 03 | 社会人文 | 中国各省单身率分析：31 个省份，谁在晚婚，谁只是年轻人多？ | [打开](articles/singleness/index.html) |
| 04 | 社会人文 | 广东电白“光棍率”数据分析：第七次人口普查数据核查 | [打开](articles/dianbai/index.html) |
| 05 | 社会人文 | 中国重男轻女现象分析：出生性别比为何降了二十年又停在半路 | [打开](articles/birth/index.html) |
| 06 | 医学健康 | 产妇年龄的影响分析：对母亲、孩子与生育机会意味着什么 | [打开](articles/maternal-age/index.html) |
| 07 | 科学证据 | 人种与短跑表现分析：基因、血统与训练的证据审查 | [打开](articles/race-sprint/index.html) |
| 08 | 社会人文 | 中国奇异食物分析：复核后 355 种地方奇食、188 个地市 | [打开](articles/weird-food/index.html) |

## 本地预览

纯静态站点，没有构建步骤。直接双击 `index.html` 即可浏览；或在仓库根目录运行：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

## 设计与写作原则

- 标题要直白：像个人索引，点进来就知道这篇讲什么；主标题写“对象 + 分析 / 研究 / 核查”，副题补范围与问题。
- 封面直接用纯文字排版（标题、期号、标签、色块），不调用 AI 生图，省 Token；已有封面保留不动。
- 门户保持简单：封面 → 标签筛选 → 横向封面文章轨道；不加专题、目录、搜索等复杂模块。
- 每篇文章使用自己的强调色与质感，不把全站锁在同一套米色 + 朱红 + 深青。
- 数据必须可核查，文末列来源；地图与图表注明口径与“示意 / 非精确边界”。
