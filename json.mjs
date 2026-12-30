import { execFileSync } from 'node:child_process'
import { parse, stringify } from 'lossless-json'
export const run = (command, script, input) =>
  JSON.parse(
    execFileSync(command, ['-c', script], { input: JSON.stringify(input), encoding: 'utf8' }),
  )
export const ruby = (script, input) =>
  JSON.parse(
    execFileSync('ruby', ['-rjson', '-e', script], {
      input: JSON.stringify(input),
      encoding: 'utf8',
    }),
  )
export function json(rows) {
  const sources = rows.map((x) => x.source)
  const outputs = [
    sources.map((x) => JSON.stringify(JSON.parse(x))),
    run(
      'python3',
      String.raw`import sys,json
print(json.dumps([json.dumps(json.loads(s),separators=(',',':'),ensure_ascii=False) for s in json.load(sys.stdin)]))`,
      sources,
    ),
    ruby(
      'puts JSON.generate(JSON.parse(STDIN.read).map{|s| JSON.generate(JSON.parse(s))})',
      sources,
    ),
    sources.map((x) => stringify(parse(x))),
  ]
  const classification = run(
    'python3',
    String.raw`import sys,json,decimal
def load(s):
    return json.loads(s,parse_float=decimal.Decimal,parse_int=decimal.Decimal)
def values(x):
    if isinstance(x,dict): x=list(x.values())
    if isinstance(x,list):
        for item in x: yield from values(item)
    elif isinstance(x,decimal.Decimal): yield x
def classify(src,out):
    a,b=load(src),load(out)
    x,y=list(values(a)),list(values(b))
    if a==b:
        if any(n==0 and n.is_signed()!=m.is_signed() for n,m in zip(x,y)): return 'Zero sign'
        return 'Exact' if json.dumps(json.loads(src,parse_float=str,parse_int=str))==json.dumps(json.loads(out,parse_float=str,parse_int=str)) else 'Spelling'
    if len(set(y))<len(set(x)): return 'Collision'
    if any(n!=0 and m==0 for n,m in zip(x,y)): return 'Underflow'
    return 'Rounding'
src,results=json.load(sys.stdin)
print(json.dumps([[classify(a,b) for a,b in zip(src,col)] for col in results]))`,
    [sources, outputs],
  )
  return {
    columns: ['JavaScript', 'Python', 'Ruby', 'lossless-json'],
    rows: rows.map((x, i) => ({
      ...x,
      cells: classification.map((a) => a[i]),
      outputs: outputs.map((a) => a[i]),
    })),
  }
}
