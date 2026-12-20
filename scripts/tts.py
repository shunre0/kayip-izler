"""voice/lines.json içindeki satırları her karakter için ayrı sesle mp3'e çevirir.
Microsoft'un Türkçe sinir ağı sesleri (Emel: kadın, Ahmet: erkek) kullanılır; her karaktere
ayrı ton ve hız verilir. Var olan dosyalar atlanır. Sonunda web/voice/manifest.js yazılır."""
import asyncio, json, os, sys
import edge_tts

PROFILES = {
    'asli':  ('tr-TR-EmelNeural',  '+0%',  '+0Hz'),
    'rosa':  ('tr-TR-EmelNeural',  '+6%',  '+28Hz'),
    'ines':  ('tr-TR-EmelNeural',  '-14%', '-18Hz'),
    'kemal': ('tr-TR-AhmetNeural', '-4%',  '-6Hz'),
    'ruiz':  ('tr-TR-AhmetNeural', '-10%', '-32Hz'),
    'tomas': ('tr-TR-AhmetNeural', '+2%',  '+14Hz'),
    'ramon': ('tr-TR-AhmetNeural', '+10%', '+28Hz'),
    # Vaka 2
    'edith':   ('tr-TR-EmelNeural',  '+4%',  '+20Hz'),
    'lillian': ('tr-TR-EmelNeural',  '+10%', '+8Hz'),
    'harvey':  ('tr-TR-AhmetNeural', '-8%',  '+6Hz'),
    'pike':    ('tr-TR-AhmetNeural', '-16%', '-22Hz'),
    'dale':    ('tr-TR-AhmetNeural', '-2%',  '-20Hz'),
    # Vaka 3
    'marianne': ('tr-TR-EmelNeural',  '-6%',  '+4Hz'),
    'madame':   ('tr-TR-EmelNeural',  '-16%', '-26Hz'),
    'anne':     ('tr-TR-EmelNeural',  '+8%',  '+24Hz'),
    'barral':   ('tr-TR-AhmetNeural', '+12%', '+18Hz'),
    'fayolle':  ('tr-TR-AhmetNeural', '-14%', '-12Hz'),
    'moreau':   ('tr-TR-AhmetNeural', '-6%',  '-26Hz'),
    'mazel':    ('tr-TR-AhmetNeural', '-4%',  '+2Hz'),
    # Vaka 4
    'shaw':    ('tr-TR-AhmetNeural', '-6%',  '+10Hz'),
    'croft':   ('tr-TR-EmelNeural',  '-10%', '-20Hz'),
    'burnley': ('tr-TR-AhmetNeural', '-18%', '-30Hz'),
    'bell':    ('tr-TR-AhmetNeural', '+4%',  '-14Hz'),
    'prior':   ('tr-TR-AhmetNeural', '+14%', '+22Hz'),
    'maud':    ('tr-TR-EmelNeural',  '+6%',  '+30Hz'),
    'neale':   ('tr-TR-AhmetNeural', '-10%', '-4Hz'),
    # Vaka 5
    'rook':    ('tr-TR-AhmetNeural', '+8%',  '+4Hz'),
    'hale':    ('tr-TR-EmelNeural',  '-8%',  '-14Hz'),
    'holt':    ('tr-TR-EmelNeural',  '-18%', '-24Hz'),
    'edwards': ('tr-TR-AhmetNeural', '+6%',  '+26Hz'),
    'rogers':  ('tr-TR-EmelNeural',  '-4%',  '-6Hz'),
    'vance':   ('tr-TR-AhmetNeural', '-12%', '-18Hz'),
    'glaston': ('tr-TR-AhmetNeural', '-14%', '-10Hz'),
    # Vaka 6
    'mallory': ('tr-TR-AhmetNeural', '+2%',  '+12Hz'),
    'janet':   ('tr-TR-EmelNeural',  '-6%',  '-10Hz'),
    'baird':   ('tr-TR-AhmetNeural', '-16%', '-26Hz'),
    'ethel':   ('tr-TR-EmelNeural',  '+8%',  '+18Hz'),
    'sawyer':  ('tr-TR-AhmetNeural', '-8%',  '-14Hz'),
    'pratt':   ('tr-TR-AhmetNeural', '+4%',  '-30Hz'),
    'warren':  ('tr-TR-EmelNeural',  '+2%',  '+4Hz'),
    # Vaka 7
    'crane':     ('tr-TR-AhmetNeural', '-4%',  '+2Hz'),
    'lou':       ('tr-TR-EmelNeural',  '+12%', '+22Hz'),
    'phelps':    ('tr-TR-EmelNeural',  '-12%', '-22Hz'),
    'comber':    ('tr-TR-AhmetNeural', '+0%',  '-8Hz'),
    'haines':    ('tr-TR-AhmetNeural', '-14%', '-28Hz'),
    'price':     ('tr-TR-AhmetNeural', '+8%',  '+16Hz'),
    'broadwood': ('tr-TR-AhmetNeural', '+6%',  '-2Hz'),
    'tolley':    ('tr-TR-AhmetNeural', '-6%',  '-16Hz'),
    'webb':      ('tr-TR-AhmetNeural', '-8%',  '+4Hz'),
    'gayle':     ('tr-TR-AhmetNeural', '-10%', '-20Hz'),
    'carrie':    ('tr-TR-EmelNeural',  '-6%',  '-6Hz'),
    'garrett':   ('tr-TR-AhmetNeural', '+4%',  '+10Hz'),
    'hedley':    ('tr-TR-AhmetNeural', '+0%',  '-26Hz'),
    'quill':     ('tr-TR-AhmetNeural', '-4%',  '-12Hz'),
    'ezra':      ('tr-TR-AhmetNeural', '+8%',  '+14Hz'),
    'matthews':  ('tr-TR-AhmetNeural', '-12%', '-8Hz'),
}
OUT = 'web/voice'

async def one(sem, line, done):
    who = line['who']
    voice, rate, pitch = PROFILES.get(who, PROFILES['kemal'])
    path = os.path.join(OUT, line['key'] + '.mp3')
    if os.path.exists(path) and os.path.getsize(path) > 500:
        done.append(line['key']); return
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(line['text'], voice, rate=rate, pitch=pitch).save(path)
                if os.path.getsize(path) > 500:
                    done.append(line['key']); return
            except Exception as e:
                print('tekrar', line['key'], e, file=sys.stderr)
                await asyncio.sleep(2 + attempt * 3)
        if os.path.exists(path): os.remove(path)

async def main():
    os.makedirs(OUT, exist_ok=True)
    lines = json.load(open('voice/lines.json', encoding='utf-8'))
    sem = asyncio.Semaphore(4); done = []
    await asyncio.gather(*(one(sem, l, done) for l in lines))
    keys = sorted(set(done))
    with open(os.path.join(OUT, 'manifest.js'), 'w', encoding='utf-8') as f:
        f.write('window.KAYIP_VOICES=' + json.dumps({k: 1 for k in keys}) + ';\n')
    print(f'{len(keys)}/{len(lines)} ses hazır')

asyncio.run(main())
