#!/usr/bin/env python3
"""Validate the generated offline reader using Python's standard library.

This checks structure, not the scientific correctness or confidentiality of prose.
Use --baseline-v03 for the exact original chapter/formula/demo counts.
"""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote
import argparse
import json
import re
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids, self.articles, self.toc, self.reads, self.fragments = [], [], [], [], []
        self.external_assets, self.scripts, self.errors = [], [], []
        self.math = self.demos = self.details = 0
        self.in_script = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get('id'): self.ids.append(a['id'])
        if tag == 'article': self.articles.append(a.get('id'))
        if 'data-chapter' in a: self.toc.append(a['data-chapter'])
        if 'data-read' in a: self.reads.append(a['data-read'])
        if 'data-demo' in a: self.demos += 1
        if tag == 'details': self.details += 1
        if a.get('role') == 'math': self.math += 1
        if tag == 'a' and (a.get('href') or '').startswith('#'):
            self.fragments.append(unquote(a['href'][1:]))
        if tag in {'script','img','iframe','audio','video','source','embed','object','link'}:
            for key in ('src','href','data','srcset'):
                if a.get(key) and not a[key].startswith(('data:', '#')):
                    self.external_assets.append((tag,key,a[key]))
        if tag == 'script': self.in_script = True; self.scripts.append('')
        if 'data-mjx-error' in a: self.errors.append('MathJax error')
    def handle_endtag(self, tag):
        if tag == 'script': self.in_script = False
    def handle_data(self, data):
        if self.in_script: self.scripts[-1] += data


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--baseline-v03',action='store_true')
    p.add_argument('--release-v04',action='store_true')
    args=p.parse_args()
    errors=[]
    sources={}
    for f in sorted((ROOT/'chapters').glob('*.md')):
        lines=f.read_text(encoding='utf-8').splitlines()
        m=re.match(r'^# ((?:I|II|III|IV|V|VI|VII)\.\d+) · (.+)$',lines[0] if lines else '')
        if not m: errors.append(f'Invalid chapter heading: {f.name}'); continue
        code=m.group(1)
        if code in sources: errors.append(f'Duplicate source chapter: {code}')
        if not f.name.startswith(code+'-'): errors.append(f'Filename/heading mismatch: {f.name}')
        sources[code]=f
    raw=(ROOT/'index.html').read_text(encoding='utf-8')
    page=Page(); page.feed(raw); page.close()
    for field,values in [('articles',page.articles),('navigation',page.toc),('read buttons',page.reads)]:
        if Counter(values)!=Counter(sources.keys()): errors.append(f'{field} do not match Markdown chapter IDs')
    duplicate=[k for k,v in Counter(page.ids).items() if v>1]
    if duplicate: errors.append(f'Duplicate HTML IDs: {duplicate}')
    missing=sorted(set(page.fragments)-set(page.ids)-{''})
    if missing: errors.append(f'Broken internal fragment links: {missing}')
    if page.external_assets: errors.append(f'Non-embedded assets: {page.external_assets}')
    if re.search(r'RTMATHPLACEHOLDER\d+END',raw): errors.append('Unrendered TeX placeholders')
    if not (ROOT/'.nojekyll').exists(): errors.append('Missing .nojekyll')
    errors.extend(page.errors)
    if args.baseline_v03:
        expected={'I':6,'II':10,'III':19,'IV':12,'V':4,'VI':10,'VII':7}
        counts=Counter(k.split('.')[0] for k in sources)
        if counts!=Counter(expected): errors.append(f'Unexpected v0.3 Part counts: {dict(counts)}')
        if (page.math,page.demos,page.details)!=(528,36,68): errors.append('Unexpected v0.3 formula/demo/exercise counts')
    if args.release_v04:
        expected={'I':7,'II':12,'III':25,'IV':12,'V':5,'VI':14,'VII':10}
        if Counter(k.split('.')[0] for k in sources)!=Counter(expected): errors.append('Unexpected v0.4 Part counts')
        if page.details!=85 or page.demos!=47: errors.append(f'Unexpected v0.4 exercises/demos: {page.details}/{page.demos}')
    js_status='NOT_RUN (node not available)'
    if shutil.which('node'):
        for script in page.scripts:
            result=subprocess.run(['node','--check'],input=script,text=True,capture_output=True)
            if result.returncode: errors.append('Inline JavaScript syntax: '+result.stderr.strip())
        result=subprocess.run(['node','--check',str(ROOT/'assets/reader.js')],text=True,capture_output=True)
        if result.returncode: errors.append('Source JavaScript syntax: '+result.stderr.strip())
        js_status='PASS' if not any('JavaScript syntax' in x for x in errors) else 'FAIL'
    print(json.dumps({'chapters':len(sources),'parts':dict(Counter(k.split('.')[0] for k in sources)), 'formulas':page.math,'interactive_examples':page.demos,'expandable_exercises':page.details,'internal_fragments':len(page.fragments),'javascript_syntax':js_status,'errors':errors},ensure_ascii=False,indent=2))
    return int(bool(errors))

if __name__=='__main__': sys.exit(main())
