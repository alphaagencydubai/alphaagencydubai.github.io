from pathlib import Path
import os,re,shutil
source=Path(os.environ['RUNNER_TEMP'])/'sors-cafe'
out=Path('out/sors-cafe')
src=Path('sors-build/sitegen.py').read_text()
def paths(root):
    return {f.relative_to(root) for f in root.rglob('*') if f.is_file()}
assert paths(source)==paths(out)
assert (source/'catalog.json').read_bytes()==(out/'catalog.json').read_bytes()
markup=re.search(r'<dialog id="search".*?</dialog>',src,re.S)[0]
for path in paths(source):
    old=source/path
    new=out/path
    if path.name=='index.html':
        page=old.read_text()
        assert page.count('?v=ink44')==2
        page=page.replace('?v=ink44','?v=find1')
        page,n=re.subn(r'<dialog class="glass" id="search".*?</dialog>',lambda m:markup,page,flags=re.S)
        assert n==1 and 'id="clear-query"' in page
        if path.as_posix()=='index.html':
            start=page.index('<div class="title"><h2>رویدادهای اخیر</h2>')
            end=page.index('</div></main>',start)
            assert page[start:end].count('href="./events/')==2
            page=page[:start]+page[end:]
        new.write_text(page)
    elif path.as_posix()=='media/site.css':
        original=old.read_text()
        icons=original[original.rindex('}\n.i-',0,original.index('--src:url(icons/'))+2:]
        assert 'keyframes' not in icons
        new.write_text(Path('sors-build/site.css').read_text()+icons)
    elif path.as_posix()=='media/app.js':
        js=Path('sors-build/app.js').read_text()
        assert old.read_text().split(' const norm=')[0]==js.split(' const heading=')[0]
        new.write_text(js)
    else:
        assert old.read_bytes()==new.read_bytes(),path
print('Verified scope. Catalog, product assets, event pages and opening timeline preserved.')
