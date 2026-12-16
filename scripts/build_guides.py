#!/usr/bin/env python3
"""Convert content/*.md articles into the guides-<category>.js modules and sitemap.xml.

Run from the project root:  python3 scripts/build_guides.py
Article format: see any file in content/. Front matter (id, category, title, summary,
minutes, updated), then '## Heading' sections made of paragraphs, '- ' bullets,
'1. ' numbered steps, '| table |' rows and '> note' lines. A final '## FAQ' section
uses 'Q:' and 'A:' lines.
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://riskiris.info'
CATS = ['basics', 'enrollment', 'claims', 'coverage', 'medicare']
CONST = {c: c.upper() + '_GUIDES' for c in CATS}

def parse(path):
    raw = open(path, encoding='utf-8').read()
    m = re.match(r'---\n(.*?)\n---\n(.*)', raw, re.S)
    meta = dict(line.split(': ', 1) for line in m.group(1).splitlines() if ': ' in line)
    body = m.group(2).strip().splitlines()
    g = {
        'id': meta['id'], 'title': meta['title'], 'summary': meta['summary'],
        'category': meta['category'], 'minutes': int(meta['minutes']),
        'updated': meta['updated'], 'sections': [], 'faq': [],
    }
    assert g['category'] in CATS, path
    sec = None; faq_mode = False; q = None
    def add(block):
        sec['blocks'].append(block)
    i = 0
    while i < len(body):
        line = body[i].rstrip()
        i += 1
        if not line.strip():
            continue
        if line.startswith('## '):
            title = line[3:].strip()
            if title.upper() == 'FAQ':
                faq_mode = True; sec = None
            else:
                faq_mode = False
                sec = {'heading': title, 'blocks': []}
                g['sections'].append(sec)
            continue
        if faq_mode:
            if line.startswith('Q:'):
                q = line[2:].strip()
            elif line.startswith('A:') and q:
                g['faq'].append({'q': q, 'a': line[2:].strip()}); q = None
            continue
        if line.startswith('|'):
            rows = [line]
            while i < len(body) and body[i].startswith('|'):
                rows.append(body[i].rstrip()); i += 1
            cells = [[c.strip() for c in r.strip().strip('|').split('|')] for r in rows]
            cells = [r for r in cells if not all(re.fullmatch(r':?-{3,}:?', c) for c in r)]
            add({'type': 'table', 'head': cells[0], 'rows': cells[1:]})
        elif line.startswith('- '):
            items = [line[2:].strip()]
            while i < len(body) and body[i].startswith('- '):
                items.append(body[i][2:].strip()); i += 1
            add({'type': 'ul', 'items': items})
        elif re.match(r'\d+\. ', line):
            items = [re.sub(r'^\d+\.\s*', '', line)]
            while i < len(body) and re.match(r'\d+\. ', body[i]):
                items.append(re.sub(r'^\d+\.\s*', '', body[i].rstrip())); i += 1
            add({'type': 'ol', 'items': items})
        elif line.startswith('> '):
            add({'type': 'note', 'text': line[2:].strip()})
        else:
            add({'type': 'p', 'text': line.strip()})
    for s in g['sections']:
        s['paragraphs'] = [b['text'] for b in s['blocks'] if b['type'] == 'p']
        assert s['blocks'], (path, s['heading'])
    assert g['sections'] and g['faq'], path
    return g

def main():
    guides = [parse(p) for p in sorted(glob.glob(os.path.join(ROOT, 'content', '*.md')))]
    ids = [g['id'] for g in guides]
    assert len(ids) == len(set(ids)), 'duplicate ids'
    for cat in CATS:
        items = [g for g in guides if g['category'] == cat]
        out = f"// {cat.capitalize()} guides. Generated from content/*.md by scripts/build_guides.py. Edit the .md files, then rebuild.\n\n"
        out += f"export const {CONST[cat]} = " + json.dumps(items, ensure_ascii=False, indent=2) + ";\n"
        open(os.path.join(ROOT, f'guides-{cat}.js'), 'w', encoding='utf-8').write(out)
    imports = ''.join(f"import {{ {CONST[c]} }} from './guides-{c}.js';\n" for c in CATS)
    spread = ''.join(f"  ...{CONST[c]},\n" for c in CATS)
    open(os.path.join(ROOT, 'guides.js'), 'w', encoding='utf-8').write(
        "// Topic categories used for filters, badges, and sections.\n"
        "// Articles live in category modules (generated from content/*.md); this file combines them.\n"
        "// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, blocks, paragraphs }], faq: [{ q, a }] }\n\n"
        + imports + f"\nexport const CATEGORIES = {json.dumps(CATS)};\n\nexport const LESSONS = [\n{spread}];\n")
    urls = ['/', '/lessons', '/about', '/contact', '/editorial', '/privacy', '/terms', '/disclaimer'] + [f"/lesson/{g['id']}" for g in guides]
    sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    for u in urls:
        lm = ''
        if u.startswith('/lesson/'):
            lm = f"<lastmod>{next(g['updated'] for g in guides if '/lesson/' + g['id'] == u)}</lastmod>"
        sm += f"  <url><loc>{SITE}{u if u != '/' else '/'}</loc>{lm}</url>\n"
    sm += '</urlset>\n'
    open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8').write(sm)
    words = sum(len(b.get('text', '').split()) for g in guides for s in g['sections'] for b in s['blocks'])
    print(f'built {len(guides)} guides in {len(CATS)} categories; sitemap has {len(urls)} URLs')

if __name__ == '__main__':
    main()
