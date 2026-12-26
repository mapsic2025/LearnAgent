"""Validate static Pages URLs, HTML anchors, and the Orca and MCP document inventories."""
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
for sidebar in ('sidebar', 'mcp', 'translations', 'skills', 'fastmcp'):
    for group in json.loads((nav / (sidebar + '.json')).read_text()):
        for item in group['items']:
            link = urlsplit(item['link'])
            if link.netloc:
                assert item['link'] == 'https://fastmcp.cn/getting-started/welcome'
                continue
            doc = pages[prefix + link.path[1:] + '.html']
            assert not link.fragment or link.fragment in doc.ids, item

fast_pages = {k for k in pages if k.startswith(prefix+'mcp/fastmcp/')}
fast_index = prefix+'mcp/fastmcp.html'
assert len(fast_pages) == 387
assert fast_pages <= {urljoin(fast_index, link) for link in pages[fast_index].links}
assert len({u for page in fast_pages for u in pages[page].links
            if u.startswith('https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/') and u.endswith('.mdx')}) == 387
skill_pages = {k for k in pages if k.startswith(prefix+'skills/')}
assert len(skill_pages) == 12
assert len({url for page in skill_pages for url in pages[page].links
            if url.startswith('https://github.com/agentskills/agentskills/blob/83021e2') and url.endswith('.mdx')}) == 9
translated = {k for k in pages if k.startswith(prefix+'mcp/zh/')}
directory = pages[prefix+'mcp/official.html']
assert len(translated) == 368
assert translated <= {urljoin(prefix+'mcp/official.html', href) for href in directory.links}
sources_mcp = {url for page in translated for url in pages[page].links
               if url.startswith('https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743') and url.endswith('.mdx')}
assert len(sources_mcp) == len(translated)
sources = [s for s in pages[prefix+'orca/sources.html'].links if s.startswith('https://orca.dev/docs')]
assert len(set(sources)) == len(sources) == 75, sources
assert (root/'.nojekyll').exists()
assert not errors, errors[:10]
print(f'{len(pages)} HTML files, {len(fast_pages)} FastMCP pages, {len(translated)} MCP translations, {len(sources)} Orca references, all local links and anchors OK')
