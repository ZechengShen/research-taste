# Research Taste & Research Craft

**科研直觉与科学发现** · 公开阅读版 v0.4

这是一套跨数学、物理、自然科学、计算与 AI 的科研思维课程。通过真实经典论文理解问题起点、关键观察、数学结构、实验证据及能力边界，并以开放性的 Frontier Exploration 练习探索后续研究机会。

[在线阅读网站](https://zechengshen.github.io/research-taste/)

## 阅读

直接在浏览器打开 `index.html`。公式已预渲染为 SVG，正文、公式、图示和交互示例无需联网；原始论文链接需要网络。可使用目录检索、已读标记和打印功能。

本版共 85 章（较 v0.3 增加 17 章，并扩展含 V.03 在内的 9 章）。章节编号为各 Part 内稳定编号。

| 课程部分 | 本版收录 / 计划 |
|---|---:|
| I. 选题与科研判断 | 7 / 7 |
| II. 隐藏结构与数学表示 | 12 / 12 |
| III. 复杂系统与自然机制 | 25 / 25 |
| IV. 计算、学习与搜索 | 12 / 12 |
| V. 实验、反证与科学边界 | 5 / 5 |
| VI. 科研实践：读、想、做、写 | 14 / 14 |
| VII. 科研杂谈与思想交锋 | 10 / 10 |

七个 Part 已全部收录。李沐相关教学基于已确认的公开课程目录、视频章节及关联原始文献；不是字幕的逐字转录。

## v0.4 的思想升级

保留原68课编号。新增理解与解释、类比、通信可达性、自然形态与多层解释、光量子与原子理论、液氦变分理论、创造性思考、自由探索、数学创造、理论构造、生长及建设性讨论。扩展 Bell 的 EPR–Bohr–Bell 思想史；不设置独立人物专题。

[从理解与解释开始阅读](https://zechengshen.github.io/research-taste/#I.07) · [理论生长](https://zechengshen.github.io/research-taste/#V.05) · [建设性讨论](https://zechengshen.github.io/research-taste/#VI.14)

[原费曼导读的跨章节阅读路线](library/feynman-reading-guide.md)

## 文件结构与更新

- `chapters/`：每章独立的 UTF-8 Markdown 源文稿，含 TeX 公式。
- `assets/`：阅读器样式与交互示例。
- `library/`：科研思维工具箱、阅读笔记模板。
- `build.py`、`render-math.cjs`：构建脚本。
- `index.html`：生成的自包含 HTML，直接发布和分享。

需要更新时，修改 Markdown 源文件，再运行：

```bash
python -m pip install -r requirements.txt
npm install
python -X utf8 build.py
python -X utf8 tools/validate_site.py --release-v04
```

在现有仓库先核对远程 HEAD 与修改文件，合并源文稿及生成的 HTML；GitHub Pages 从 main 分支根目录发布。禁止覆盖其他人的新修改或强推。页面文件本身不需要服务器。编辑过程中不要混入任何未公开的研究材料、内部记录、个人数据或源代码。

## 编辑说明

各章包括历史背景、原始文献、教学推导、适用边界与跨学科拓展。公式推导及数值例子是独立教学构造，原论文中的结论须依据原始文献阅读。当前是全部章节的编辑讲义，不是整套课程的完整逐字记录；内容会持续审校补充。引用原始论文而不复制其全文或原图。尚未指定再分发许可证，仓库所有者可在发布前确定。
