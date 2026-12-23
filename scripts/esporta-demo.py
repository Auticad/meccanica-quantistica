"""Esporta i dati della dimostrazione da un'app in esecuzione: python scripts/esporta-demo.py [indirizzo] (chiede la password).
Escono solo contenuti del progetto: elenco degli scienziati e schede pronte, testi delle pagine per la ricerca."""
import getpass
import http.cookiejar
import json
import os
import pathlib
import sys
import urllib.error
import urllib.parse
import urllib.request

base = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8096'
jar = http.cookiejar.CookieJar()
web = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))


def get(path):
    return json.load(web.open(base + path))


password = os.environ.get('MQ_PASSWORD') or getpass.getpass('Password di admin: ')
try:
    web.open(base + '/api/auth/me')
except urllib.error.HTTPError:
    pass  # senza accesso risponde 401, ma consegna il cookie XSRF-TOKEN
token = next(c.value for c in jar if c.name == 'XSRF-TOKEN')
form = urllib.parse.urlencode({'username': 'admin', 'password': password}).encode()
web.open(urllib.request.Request(base + '/api/auth/login', form, {'X-XSRF-TOKEN': token}))

people = [p for p in get('/api/scientists') if not p['generated']]  # le schede generate restano sul PC
cards = {p['slug']: get('/api/scientists/' + p['slug']) for p in people if p['ready']}
quiz = [q | {'last': None} for q in get('/api/quiz')]
graph = get('/api/map')
ids = {n['id'] for n in graph['nodes'] if not n['id'].startswith('scienziato:') or n['id'][11:] in cards}
graph = {'semantic': graph['semantic'], 'nodes': [n for n in graph['nodes'] if n['id'] in ids],
         'similar': [s for s in graph['similar'] if s['a'] in ids and s['b'] in ids],
         'links': [l for l in graph['links'] if l['from'] in ids and l['to'] in ids]}
root = pathlib.Path(__file__).resolve().parent.parent
pages = [{k: p[k] for k in ('kind', 'heading', 'body', 'link')}
         for p in json.loads((root / 'backend/src/main/resources/content/pagine.json').read_text('utf-8'))]
out = root / 'frontend/demo/data.json'
out.write_text(json.dumps({'scientists': people, 'cards': cards, 'pages': pages, 'quiz': quiz, 'map': graph}, ensure_ascii=False, separators=(',', ':')), 'utf-8')
print(f'{out}: {out.stat().st_size // 1024} KB, {len(cards)} schede su {len(people)}')
