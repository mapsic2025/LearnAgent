"""Validate static Pages URLs, HTML anchors, and the Orca document inventory."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
import json

root = Path('docs/.vitepress/dist')
prefix = '/LearnAgent/'
class Document(HTMLParser):
    def __init__(self, filename):
        super().__init__()
        self.ids = set()
        self.links = []
        self.feed(filename.read_text(encoding='utf8'))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            self.ids.add(a['id'])
        for k in ('href','src'):
            if a.get(k):
                self.links.append(a[k])

pages = {prefix + f.relative_to(root).as_posix(): Document(f)
         for f in root.rglob('*.html')}
errors = []
for page, doc in pages.items():
    for link in doc.links:
        u = urlsplit(urljoin(page, link))
        if u.scheme or u.netloc:
            continue
        path = unquote(u.path)
        if path.endswith('/'):
            path += 'index.html'
        if not path.startswith(prefix) or not (root / path[len(prefix):]).is_file():
            errors.append((page,link))
        elif u.fragment and path in pages and unquote(u.fragment) not in pages[path].ids:
            errors.append((page,link))

nav = Path('docs/.vitepress')
for group in json.loads((nav/'sidebar.json').read_text()) + json.loads((nav/'mcp.json').read_text()):
    for item in group['items']:
        assert prefix + item['link'][1:] + '.html' in pages, item
sources = [s for s in pages[prefix+'orca/sources.html'].links if s.startswith('https://orca.dev/docs')]
assert len(set(sources)) == len(sources) == 75, sources
assert (root/'.nojekyll').exists()
assert not errors, errors[:10]
print(f'{len(pages)} HTML files, {len(sources)} Orca references, all local links and anchors OK')
