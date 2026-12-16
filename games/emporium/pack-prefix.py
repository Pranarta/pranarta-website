"""Choose a contiguous verified base for a one-request upgrade of a Godot pack."""
from pathlib import Path
import hashlib, json, re, sys
html, source, target = map(Path,sys.argv[1:])
sha=lambda data:hashlib.sha256(data).hexdigest()
prior, current=source.read_bytes(),target.read_bytes()
text=html.read_text()
assert sha(current) in text and target.name=='campagne-'+sha(current)[:12]+'.pck'
assert source.name=='campagne-'+sha(prior)[:12]+'.pck'
assert prior!=current and current[:4]==prior[:4]==b'GDPC'
# The first 40 bytes include a directory pointer that moves when scripts grow.
start=40
position=start
while position<min(len(prior),len(current)) and prior[position]==current[position]:
    position+=1
upgrade=None
if position>1024*1024 and position<len(current):
    upgrade=dict(pack=target.name,old=sha(prior),header=list(current[:start]),end=position)
    assembled=bytes(upgrade['header'])+prior[start:position]+current[position:]
    assert assembled==current
    print(source.name,'->',target.name,'request bytes='+str(position)+'-,',len(current)-position,'bytes')
s,n=re.subn(r'(?m)^  const upgrade = [^\n]+;$','  const upgrade = '+json.dumps(upgrade,separators=(',',':'))+';',text)
assert n==1
html.write_text(s)
