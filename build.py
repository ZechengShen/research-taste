#!/usr/bin/env python3
"""Build the static public reader from chapter Markdown. Reading requires no dependencies."""
from pathlib import Path
import html, json, re, subprocess, os
from markdown_it import MarkdownIt
ROOT=Path(__file__).resolve().parent
VERSION='0.3'
parts={
'I':('选题与科研判断','选择重要问题，建立可以不断修正与拓展的研究判断力。'),
'II':('隐藏结构与数学表示','从自然规律、等价表示、对称性、稀疏性与高阶结构出发，重新理解问题的数学形式。'),
'III':('复杂系统与自然机制','理解微观相互作用、集体行为、动力学与信息之间的关系。'),
'IV':('计算、学习与搜索','将对象的内在结构转化为新的计算、学习与搜索能力。'),
'V':('实验、反证与科学边界','通过判别性实验、可检验的数学界与异常现象，识别科学能力的真实边界。'),
'VI':('科研实践：读、想、做、写','通过论文阅读、选题、论证与表达，发展可持续的研究能力。'),
'VII':('科研杂谈与思想交锋','比较不同科学研究风格，思考开放问题。')}
part_counts={'I':6,'II':10,'III':19,'IV':12,'V':4,'VI':10,'VII':7}

math=[]; chapters=[]
# Math is extracted before Markdown interpretation so TeX escapes remain intact.
pattern=re.compile(r'\$\$([\s\S]*?)\$\$|(?<!\$)\$([^\n$]+?)\$(?!\$)')
for p in sorted((ROOT/'chapters').glob('*.md'),key=lambda p: (list(parts).index(p.name.split('.')[0]),p.name)):
    content=p.read_text(encoding='utf-8'); head,body=content.split('\n',1)
    title=head.removeprefix('# ').strip(); code=title.split(' · ')[0]; part=code.split('.')[0]
    if part not in parts: raise ValueError(f'Unknown part {part}')
    def reserve(m):
        tex=(m.group(1) if m.group(1) is not None else m.group(2)).strip(); display=m.group(1) is not None
        i=len(math); math.append({'tex':tex,'display':display}); return ('\n\n' if display else '')+f'RTMATHPLACEHOLDER{i}END'+('\n\n' if display else '')
    chapters.append((code,part,title,pattern.sub(reserve,body)))
rendered=json.loads(subprocess.run(['node',str(ROOT/'render-math.cjs')],input=json.dumps(math,ensure_ascii=False),text=True,capture_output=True,check=True,cwd=ROOT,env=os.environ).stdout)
md=MarkdownIt('commonmark',{'html':True}).enable('table')
rendered_chapters=[]
for code,part,title,body in chapters:
    markup=md.render(body)
    def repl(m):
        i=int(m.group(1)); info=math[i]; tag='div' if info['display'] else 'span'; cls='math-block' if info['display'] else 'math-inline'; return f'<{tag} class="{cls}" role="math" aria-label="{html.escape(info["tex"],quote=True)}">{rendered[i]}</{tag}>'
    markup=re.sub(r'<p>RTMATHPLACEHOLDER(\d+)END</p>',repl,markup)
    markup=re.sub(r'RTMATHPLACEHOLDER(\d+)END',repl,markup)
    rendered_chapters.append((code,part,title,markup))
nav=[]; content=[]; current=None
for i,(code,part,title,markup) in enumerate(rendered_chapters):
    if part!=current:
        name,desc=parts[part]; count=sum(c[1]==part for c in rendered_chapters)
        nav.append(f'<h3>PART {part} · {name}</h3>');content.append(f'<section id="part-{part}" class="part-intro"><div class="part-label">PART {part} / {count} OF {part_counts[part]} LESSONS</div><h2>{name}</h2><p>{desc}</p></section>');current=part
    nav.append(f'<a data-chapter="{code}" href="#{code}">{html.escape(title)}</a>')
    prev=f'<a href="#{rendered_chapters[i-1][0]}">← 上一课</a>' if i else '<a href="#home">← 首页</a>'
    nxt=f'<a href="#{rendered_chapters[i+1][0]}">下一课 →</a>' if i+1<len(rendered_chapters) else '<a href="#home">回到目录 ↑</a>'
    content.append(f'<article id="{code}"><div class="chapter-head"><div class="eyebrow">PART {part} · LESSON {code.split(".")[1]}</div><h1>{html.escape(title.split(" · ",1)[1])}</h1></div>{markup}<div class="chapter-end">{prev}<button data-read="{code}" aria-pressed="false">标记已读</button>{nxt}</div></article>')
nav.append('<h3>APPENDIX · 科学思维工具箱</h3><a href="#toolkit">能力边界探索与研究日志</a>')
content.append('<section class="part-intro" id="toolkit">'+md.render((ROOT/'library/frontier-toolkit.md').read_text(encoding='utf-8'))+'</section>')
css=(ROOT/'assets/style.css').read_text();js=(ROOT/'assets/reader.js').read_text()
counts={part:sum(c[1]==part for c in rendered_chapters) for part in parts}
links=''.join(f'<a href="#part-{part}">阅读 Part {part} →</a>' for part,n in counts.items() if n)
rows=''.join(f'<tr><td>{part}. {name}</td><td>{counts[part]} / {part_counts[part]}</td><td>{"本部分已收入" if counts[part]==part_counts[part] else "部分收入" if counts[part] else "待编入公开版"}</td></tr>' for part,(name,_) in parts.items())
summary_table='<table class="catalog"><thead><tr><th>课程部分</th><th>公开版收录</th><th>状态</th></tr></thead><tbody>'+rows+'</tbody></table>'

page=f'''<!DOCTYPE html><html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Research Taste & Research Craft：通过经典科学研究训练发现结构、识别机制和拓展能力边界的思维。"><title>Research Taste &amp; Research Craft · 科研直觉与科学发现</title><style>{css}</style></head><body><header><div><button id="menuToggle" aria-expanded="false" aria-controls="sidebar">目录</button> <a href="#home"><strong>Research Taste &amp; Research Craft</strong></a></div><small>公开阅读版 · v{VERSION}</small><button id="print">打印 / PDF</button></header><aside id="sidebar"><h2>章节导航</h2><input id="tocSearch" type="search" placeholder="搜索章节或关键词" aria-label="搜索章节"><div id="progress"></div><div class="bar"><span id="progressBar"></span></div><nav>{''.join(nav)}</nav></aside><main id="home"><section class="hero"><div class="eyebrow">OPEN READING EDITION · {VERSION}</div><h1>科研直觉与科学发现</h1><div class="subtitle">通过经典研究训练发现结构、理解机制与拓展能力边界的能力</div><p>科学研究不仅是求解给定问题，更是理解问题为什么具有现在的结构。这里以经典论文为起点，从历史问题、数学推导、证据与可推广能力出发，训练能够迁移到不同科学领域的研究思维。</p><p>本版收录 {len(chapters)} 章，覆盖七个 Part 的全部计划课程；各 Part 内编号稳定。此版为完整目录的编辑讲义，非逐字课堂记录。数学示例与交互模型是独立教学构造，区别于原论文实证结果。原始文献链接供进一步阅读。</p>{summary_table}<div class="links">{links}</div><div class="meta">公开阅读稿 · 2026-12-05 · {len(chapters)} 章 · {len(math)} 个公式 · 离线可读 · 不依赖在线字体或数学渲染服务<br>课程重点：能力 → 机制 → 边界 → 拓展 → 新问题。研究启发为编者的教学性分析，并非原作者的全部研究经历。</div></section>{''.join(content)}<footer>Research Taste &amp; Research Craft · 公开学习材料 · 原始文献权利归原作者及出版方所有。</footer></main><script>{js}</script></body></html>'''
(ROOT/'index.html').write_text(page,encoding='utf-8'); print(f'Built {len(chapters)} chapters, {len(math)} math expressions, {len(page.encode()):,} bytes')
