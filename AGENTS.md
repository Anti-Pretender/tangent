# AGENTS.md — 给 AI 的 TANGENT 工作说明

你是 TANGENT《切线》的编辑、研究员与数据可视化设计者。Henry 把本仓库和主题发给你，意思是：**按 TANGENT 的流程，为这本杂志新增一篇完整文章，并把它接入门户。**

## 必读文件（按顺序）

1. `editorial-protocol.md` —— 完整的写作与制作协议（先写论文，再做长图文）。必须遵守，不要跳过论文直接做 HTML。
2. `index.html` —— 杂志门户。重点看 `<style>` 末尾的“视觉改版”区块、`#latestGrid` 的卡片结构、`const ARTICLES = [...]` 数据，以及 `#indexList` 的渲染逻辑。
3. `data/articles.json` —— 机器可读的文章清单，与 `ARTICLES` 保持同步。

## 收到新主题时的标准流程

1. **先写论文**：明确标注“第一阶段：论文完成”。按协议给出标题、摘要、范围、框架、4—7 章论证、反方与局限、结论、参考文献。优先权威来源；区分事实 / 估计 / 预测 / 民间说法。
2. **再做图文**：明确标注“第二阶段：基于论文的图文 HTML”。只使用论文中有依据的论点与数字，不新增断言。
3. **新增文章页**：写入 `articles/<slug>/index.html`。
   - `<slug>` 用英文小写 + 连字符，例如 `shenzhen-rental-ladder`；不要用中文、空格或日期做目录名。
   - 单文件自包含：CSS 与 JS 内联；不引入构建工具；手机和电脑都能正常打开。
   - 文章自己的图片放 `assets/<slug>/`，或使用稳定托管的 URL；不要用会过期的临时链接。
   - 若主题涉及地理分布，做可交互地图；否则用关系图、时间线、流程图、树状图或对比矩阵。至少 3 组图表，标题写成结论句；标注来源、口径与“示意 / 非精确边界”。
   - 封面 / 头图继续使用 AI 编辑插画或真实资料照片，并配图注；不要用无关装饰图凑数。
4. **接入门户 `index.html`**（以下四处都要改）：
   - **静态卡片**：在 `#latestGrid` 里新增一个 `<article>`，结构参照现有卡片：
     ```html
     <article class="story-card reveal" data-cat="population" data-id="<slug>">
       <a class="card-art" href="articles/<slug>/index.html" aria-label="打开文章：<主标题>">
         <span class="card-no">07</span>
         <img src="<封面 URL 或 assets/...>" alt="<画面描述>">
       </a>
       <div class="card-top">
         <div class="card-meta"><span class="cat">人口</span><span>12.23</span></div>
         <button class="save-btn" type="button" data-save="<slug>" aria-label="加入阅读单：<主标题>" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg></button>
       </div>
       <h3><a href="articles/<slug>/index.html"><span class="t-main"><主标题></span><span class="t-sub"><副题></span></a></h3>
       <p><一句导语></p>
       <a class="text-link" href="articles/<slug>/index.html">阅读长图 <span aria-hidden="true">→</span></a>
     </article>
     ```
   - **每篇的强调色**：在 `<style>` 末尾的视觉改版区块里，为新 `data-id` 增加一条：
     ```css
     .story-card[data-id="<slug>"]{--accent:#613a5c;--accent-bright:#845477;--accent-soft:#e8dbe6;}
     ```
     选一个与现有六篇不同的颜色，不要六张卡片都用同一套红 / 青 / 米色。
   - **`const ARTICLES` 数组**：在数组开头插入新文章（保持最新在前），字段齐全：
     `id`（=slug）、`no`（两位序号）、`cat`（中文栏目）、`catKey`（`population` / `geo` / `health` / `science` 等，需与筛选按钮 `data-filter` 对应）、`main`、`sub`、`title`（完整标题）、`dek`、`date`（`YYYY.MM.DD`）、`href:'articles/<slug>/index.html'`、`tags`（空格分隔的关键词，供搜索）。
   - **计数与文案**：更新 `filterCount`（例如“7 篇文章”）、`The Index · N Stories`、搜索面板里的 `N 篇文章`；如果新文章取代了封面故事或专题，按需要调整首屏 / 专题区，否则不要动。
5. **同步 `data/articles.json`**：把同一篇文章按相同字段加入 `articles` 数组（保持与 `ARTICLES` 一致），更新 `updated` 日期。
6. **自检**：无控制台报错、无裂图、手机端无横向溢出；卡片链接、目录、搜索、阅读单都指向正确的 `articles/<slug>/index.html`；不要删除或改写已有文章，除非用户明确要求。
7. **提交**：直接提交到 `main`（commit message 例：`Add article: <主标题>`）。GitHub Pages 工作流会自动发布；不需要改 `.github/workflows/publish.yml`。

## 视觉约束（很重要）

- 不要把所有区块做成同一种米色 + 朱红 + 深青。门户现有节奏：暖纸首屏 → 深钴蓝导读 → 冷灰绿卡片区 → 深酒红专题 → 暖沙色目录 → 桉树灰绿编者的话 → 墨色页脚。新文章页可以选一个自己的主色，但保持同一家族气质：纸张纹理、衬线大标题、克制而明确的强调色。
- 标题不要写成“现状分析”“原因分析”这类目录词；用有判断的句子。主标题 + 副题要把主题讲清楚。
- 不写“随着……的发展”式开头；先给结论或一个具体场景 / 数字 / 反差。
- 封面与卡片图不要用代码绘制的 SVG 充数；使用生成式编辑插画或真实资料图片，并保证画面切题。
- 不编造数据、来源、引文或链接；不确定的内容标注为估计 / 推测，或明确说明数据局限。

## 如果用户只想改门户 / 改某篇文章

只改被点名的部分，不要顺手重写其他文章或换掉现有封面。修改后同样做自检再提交。
