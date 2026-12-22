"""Build the Eden University data files from curriculum/data/*.json.
Usage: python3 -I projects/eden-university/app/build.py"""
import json, glob, os, sys
here = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(here, '..', 'curriculum', 'data')
out, bad = [], []
for p in sorted(glob.glob(os.path.join(src, '[febl][0-9][0-9].json'))):
    try:
        x = json.load(open(p))
    except Exception as e:
        bad.append((os.path.basename(p), str(e))); continue
    need = ['id', 'track', 'order', 'title', 'summary']
    miss = [k for k in need if not x.get(k)]
    if miss: bad.append((os.path.basename(p), 'missing ' + ','.join(miss))); continue
    for q in x.get('quiz', []):
        if not (isinstance(q.get('answer'), int) and 0 <= q['answer'] < len(q.get('options', []))):
            bad.append((x['id'], 'quiz answer out of range: ' + q.get('q', '')[:50]))
    # Spread the right answers across A to D (the writers leaned on B), keeping "all/any of the above" last.
    import random, re as _re
    for qi, q in enumerate(x.get('quiz', [])):
        opts = q.get('options', [])
        if len(opts) < 2 or not isinstance(q.get('answer'), int): continue
        pin = [i for i, o in enumerate(opts) if _re.match(r'\s*(all|any|none) of the above', o, _re.I)]
        free = [i for i in range(len(opts)) if i not in pin]
        rng = random.Random(f"{x['id']}-{qi}")
        rng.shuffle(free)
        order = free + pin
        q['answer'] = order.index(q['answer'])
        q['options'] = [opts[i] for i in order]
    sp = os.path.join(here, '..', 'curriculum', 'slides', x['id'] + '.json')
    if os.path.exists(sp):
        d = json.load(open(sp))
        x['slides'] = d.get('slides', [])
        if d.get('why'): x['why'] = d['why']
        for k, s in enumerate(x['slides']):
            if not s.get('t'): bad.append((x['id'], f'slide {k+1} has no type'))
    x.pop('source_files', None)
    out.append(x)
json.dump(out, open(os.path.join(here, 'lessons.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
wb = os.path.join(src, 'workbook.json')
if os.path.exists(wb):
    json.dump(json.load(open(wb)), open(os.path.join(here, 'workbook.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'lessons;', 'problems:' if bad else 'no problems', *bad, sep='\n' if bad else ' ')
