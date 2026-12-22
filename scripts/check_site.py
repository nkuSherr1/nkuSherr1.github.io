"""Run python scripts/check_site.py from any directory. No third-party packages."""
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit, unquote, urljoin
from xml.etree import ElementTree
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.anchors = set()
        self.links = []
        self.skip = []
        self.errors = []
        self.review = set()
        self.article = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('script', 'style', 'code', 'pre', 'math'):
            self.skip.append(tag)
        if tag == 'article':
            self.article += 1
        if a.get('id'):
            self.anchors.add(a['id'])
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])
        if 'katex-error' in a.get('class','').split():
            self.errors.append('KaTeX error')

    def handle_endtag(self, tag):
        if self.skip and self.skip[-1] == tag:
            self.skip.pop()
        if tag == 'article':
            self.article -= 1

    def handle_data(self, text):
        if self.skip:
            return
        if self.article:
            self.review.update(re.findall(r'\\[A-Za-z]{2,}',text))
        if re.search(r'\b(?:Kun\s+Yang|Yang\s+Kun)\b|\u6768\u951f',text,re.I):
            self.errors.append('public name needs review')

def main():
    pages, pdfs, errors = {}, set(), []
    urls = [urlsplit(n.text).path for n in ElementTree.parse(ROOT/'sitemap.xml').findall('.//{*}loc')]
    for url in urls:
        path = ROOT/unquote(url.strip('/'))/'index.html'
        if not path.is_file():
            errors.append('missing '+url)
            continue
        page = pages[url] = Page()
        page.feed(path.read_text(encoding='utf-8'))
        errors.extend(url+' '+e for e in set(page.errors))
        if page.review:
            print('REVIEW',url,*sorted(page.review))
    checked = 0
    for url,page in pages.items():
        for ref in page.links:
            link = urlsplit(urljoin('https://nkusherr1.online'+url,ref))
            if link.hostname != 'nkusherr1.online':
                continue
            name = unquote(link.path)
            if name.lower().endswith('.pdf'):
                pdfs.add(name)
                continue
            target = name.rstrip('/')+'/'
            if target not in pages and not name.startswith(('/posts/','/notes/')):
                continue
            checked += 1
            if target not in pages:
                if not (ROOT/target.strip('/')/'index.html').is_file():
                    errors.append(url+' -> '+ref)
            elif link.fragment and unquote(link.fragment) not in pages[target].anchors:
                errors.append(url+' -> '+ref)
    for name in sorted(pdfs):
        f = (ROOT/name.lstrip('/')).resolve()
        if not f.is_relative_to(ROOT) or not f.is_file() or f.stat().st_size<8:
            errors.append('missing or empty PDF '+name)
            continue
        with f.open('rb') as stream:
            start = stream.read(1024)
            stream.seek(max(0,f.stat().st_size-4096))
            if b'%PDF-' not in start or b'%%EOF' not in stream.read():
                errors.append('invalid PDF envelope '+name)
    print(len(pages),'pages,',checked,'links,',len(pdfs),'PDFs,',len(errors),'errors')
    for error in errors:
        print(error)
    return int(bool(errors))

if __name__ == '__main__':
    sys.exit(main())
