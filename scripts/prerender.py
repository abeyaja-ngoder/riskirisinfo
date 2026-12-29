#!/usr/bin/env python3
"""Write real HTML for every URL from template.html. Run after build_guides.py."""
import re, os, html, json, glob, build_guides as b
os.chdir(b.ROOT)
T = open('template.html', encoding='utf-8').read()
G = [b.parse(p) for p in sorted(glob.glob('content/*.md'))]
E = html.escape
def view(n): return re.search(r'<section data-view="%s".*?(?=\n\s*<!--|\n\s*</main>)' % n, T, re.S)[0]
def links(): return '<ul>' + ''.join(f'<li><a href="/lesson/{g["id"]}">{E(g["title"])}</a>: {E(g["summary"])}</li>' for g in G) + '</ul>'
def rich(v): return re.sub(r'\[([^\]]+)\]\((https?://[^)\s]+)\)', r'<a href="\2" rel="noopener">\1</a>', E(v))
def block(x):
    t = x['type']
    if t in ('ul', 'ol'): return f'<{t} class="lesson-list">' + ''.join(f'<li>{rich(i)}</li>' for i in x['items']) + f'</{t}>'
    if t == 'table':
        row = lambda r, c: '<tr>' + ''.join(f'<{c}>{E(v)}</{c}>' for v in r) + '</tr>'
        return '<div class="table-wrap"><table><thead>' + row(x['head'], 'th') + '</thead><tbody>' + ''.join(row(r, 'td') for r in x['rows']) + '</tbody></table></div>'
    return f'<p{" class=lesson-note" if t == "note" else ""}>{rich(x["text"])}</p>'
def page(path, body, title, desc, out, js=False, ads=False):
    s = re.sub(r'(<main[^>]*>).*(</main>)', lambda m: m[1] + body + m[2], T, flags=re.S)
    s = re.sub(r'<title.*?</title>', lambda m: f'<title>{E(title)}</title>', s)
    s = re.sub(r'(name="description" content=")[^"]*', lambda m: m[1] + E(desc), s)
    s = s.replace('href="https://riskiris.info/"', f'href="{b.SITE}{path}"')
    if not js: s = re.sub(r'\s*<script type="module".*?</script>', '', s)
    if not ads: s = re.sub(r'\s*<script async src="https://pagead2.*?</script>', '', s)
    os.makedirs(os.path.dirname(out) or '.', exist_ok=True)
    open(out, 'w', encoding='utf-8').write(s)
home = view('home').replace('<div id="category-sections"></div>', '<div id="category-sections">' + links() + '</div>')
lessons = view('lessons').replace('id="lesson-list"></div>', 'id="lesson-list">' + links() + '</div>')
D = 'Plain-English personal finance guides with worked examples.'
show = lambda s: s.replace(' hidden>', '>', 1)
page('/', home + lessons, 'RiskIris – Plain-English Personal Finance Guides', D, 'index.html', True)
page('/lessons', home.replace('aria-labelledby="home-title"', 'aria-labelledby="home-title" hidden') + show(lessons), 'All guides | RiskIris', D, 'lessons.html', True)
page('/contact', home.replace('aria-labelledby="home-title"', 'aria-labelledby="home-title" hidden') + lessons + show(view('contact')), 'Contact | RiskIris', 'Contact RiskIris.', 'contact.html', True)
for n in ('about', 'editorial', 'privacy', 'terms', 'disclaimer'):
    page('/' + n, show(view(n)), f'{n.title()} | RiskIris', f'RiskIris {n} page.', n + '.html')
for g in G:
    body = f'<article><a class="back-link" href="/lessons">Back to guides</a><h1>{E(g["title"])}</h1><p class="meta">{g["minutes"]} min read · Updated {g["updated"]}</p><p class="meta">Written by <a href="/about">Abeyzura</a>, economics lecturer · Reviewed by Alberto, RiskIris team</p><p class="lead">{E(g["summary"])}</p><div class="lesson-body">'
    body += ''.join(f'<h2>{E(s["heading"])}</h2>' + ''.join(map(block, s['blocks'])) for s in g['sections'])
    body += '<h2>Frequently asked questions</h2>' + ''.join(f'<h3>{E(f["q"])}</h3><p>{E(f["a"])}</p>' for f in g['faq'])
    rel = [x for x in G if x['category'] == g['category'] and x is not g][:3]
    body += '<h2>Related guides</h2><ul>' + ''.join(f'<li><a href="/lesson/{x["id"]}">{E(x["title"])}</a></li>' for x in rel) + '</ul></div></article>'
    ld = {'@context': 'https://schema.org', '@type': 'Article', 'headline': g['title'], 'dateModified': g['updated'], 'author': {'@type': 'Person', 'name': 'Abeyzura', 'jobTitle': 'Economics lecturer'}, 'publisher': {'@type': 'Organization', 'name': 'RiskIris'}}
    body += '<script type="application/ld+json">' + json.dumps(ld).replace('<', '\\u003c') + '</script>'
    page('/lesson/' + g['id'], body, g['title'] + ' | RiskIris', g['summary'], f'lesson/{g["id"]}.html', ads=True)
page('/404', '<h1>Page not found</h1><p><a href="/lessons">Browse all guides</a></p>', 'Page not found | RiskIris', D, '404.html')
s = open('404.html').read().replace('index,follow', 'noindex'); open('404.html', 'w').write(s)
print('pages ok', len(G))
