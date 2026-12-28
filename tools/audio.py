"""Builds docs/play/audio from recordings.

python tools/audio.py fx   <raw dir>          effects: cut strips, close loops
python tools/audio.py band <soundfont.sf2>    short samples of each instrument
python tools/audio.py voice <raw dir> [take]  find each line in its take, cut it out
"""
import json, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
OUT = 'docs/play/audio'; MAN = OUT + '/sounds.json'; SR = 44100
os.makedirs(OUT + '/voice', exist_ok=True)
man = json.load(open(MAN)) if os.path.exists(MAN) else {'fx': {}, 'band': {}}
def save(): json.dump(man, open(MAN, 'w'), separators=(',', ':'))
def read(p):
    x, r = sf.read(p, always_2d=True); x = x.mean(1)
    if r != SR:
        from scipy.signal import resample_poly; from math import gcd
        g = gcd(r, SR); x = resample_poly(x, SR // g, r // g)
    return x.astype(np.float32)
def mp3(x, path, kbps=80):
    with tempfile.NamedTemporaryFile(suffix='.wav') as t:
        sf.write(t.name, np.clip(x, -1, 1), SR, subtype='PCM_16')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t.name, '-ac', '1', '-c:a', 'libmp3lame', '-b:a', f'{kbps}k', '-map_metadata', '-1', path], check=True)
def rms(x): return float(np.sqrt(np.mean(x ** 2) + 1e-12))
def envelope(x, n=441): m = len(x) // n; return np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(1) + 1e-12)

LOOPS = {'wipe', 'peel', 'fizz', 'smoulder', 'march', 'room', 'sea', 'ice', 'storm', 'garden', 'lens', 'polish', 'giant'}
LEVEL = {'room': .05, 'sea': .07, 'ice': .07, 'storm': .08, 'garden': .07, 'lens': .06}
def fx(raw):
    man['fx'] = {}
    for f in sorted(os.listdir(raw)):
        if not f.endswith('.wav'): continue
        n = f[:-4]; x = read(f'{raw}/{f}'); x -= x.mean()
        if n in LOOPS:
            # Fold the tail over the head, then add a margin of the loop itself
            # on both sides so encoder delay can't open a gap.
            e = envelope(x); a = np.argmax(e > e.max() * .08) * 441; b = len(x) - np.argmax(e[::-1] > e.max() * .08) * 441; x = x[a:b]
            k = int(SR * min(.7, len(x) / SR / 5)); t = np.linspace(0, np.pi / 2, k); y = x[k:].copy(); y[-k:] = y[-k:] * np.cos(t) + x[:k] * np.sin(t)
            y *= LEVEL.get(n, .10) / rms(y); y = np.clip(y, -.95, .95); m = int(.12 * SR); z = np.concatenate([y[-m:], y, y[:m]]); mp3(z, f'{OUT}/{n}.mp3', 64); man['fx'][n] = {'f': n + '.mp3', 'loop': [.12, round(.12 + len(y) / SR, 4)]}
            print(f'{n:9} loop {len(y)/SR:5.2f}s seam step {abs(y[-1]-y[0]):.4f} rms {rms(y):.3f} peak {abs(y).max():.2f}')
        else:
            e = envelope(x); on = e > max(e.max() * .018, .0006); cuts = []; i = 0
            while i < len(on):
                if not on[i]: i += 1; continue
                j = i; gap = 0; last = i
                while j < len(on) and gap < (18 if n in ('squeak', 'roll', 'crackle', 'pop') else 45): gap = 0 if on[j] else gap + 1; last = j if on[j] else last; j += 1
                if last - i >= 3: cuts.append((max(0, i - 1) * 441, min(len(x), (last + 6) * 441)))
                i = j
            if n in ('flop', 'pour', 'sweep', 'wake', 'bell', 'crack', 'page', 'chalk', 'silver', 'lamp') and cuts: cuts = [(cuts[0][0], min(len(x), cuts[-1][1] + SR // 4))]
            if n == 'intercom' and cuts: cuts = cuts[:1]; cuts = [(cuts[0][0], min(cuts[0][1], cuts[0][0] + int(.5 * SR)))]
            out = []; at = 0; ref = {'bell': .10, 'room': .1}.get(n); parts = []
            for a, b in cuts:
                y = x[a:b].copy(); f = min(len(y) // 4, 441); y[-f:] *= np.linspace(1, 0, f); y *= .82 / max(1e-4, abs(y).max()); parts += [y, np.zeros(int(.06 * SR), np.float32)]; out.append([round(at / SR, 3), round(len(y) / SR, 3)]); at += len(y) + int(.06 * SR)
            pad = np.zeros(int(.05 * SR), np.float32); mp3(np.concatenate([pad] + parts), f'{OUT}/{n}.mp3', 80); man['fx'][n] = {'f': n + '.mp3', 'cuts': [[round(a + .05, 3), d] for a, d in out]}
            print(f'{n:9} {len(out)} takes', ' '.join(f'{d:.2f}' for _, d in out))
    save()

BAND = {'harpsichord': (6, 43, 79, 5, 2.4, 0, .55, .30), 'bass': (32, 31, 51, 5, 1.8, 0, .8, .2), 'cello': (42, 38, 68, 5, 3.6, 1, .55, .45), 'bassoon': (70, 36, 62, 5, 2.4, 1, .5, .35), 'flute': (73, 62, 94, 5, 3.2, 1, .42, .5), 'pizz': (45, 52, 84, 6, 1.2, 0, .75, .45), 'celesta': (8, 62, 98, 6, 2.0, 0, .55, .6), 'clarinet': (71, 55, 85, 5, 3.2, 1, .42, .45), 'violin': (40, 57, 89, 5, 3.4, 1, .42, .5), 'oboe': (68, 58, 86, 5, 3.2, 1, .36, .45), 'horn': (60, 45, 70, 5, 4.4, 1, .45, .55), 'drum': (48, 60, 60, 1, .6, 0, .5, .5)}
def band(font):
    import mido
    for name, (prog, lo, hi, step, sec, soft, v, wet) in BAND.items():
        keys = list(range(lo, hi + 1, step)); slot = sec + .6; m = mido.MidiFile(ticks_per_beat=480); t = mido.MidiTrack(); m.tracks.append(t); ch = 9 if name == 'drum' else 0; t.append(mido.MetaMessage('set_tempo', tempo=500000)); t.append(mido.Message('program_change', channel=ch, program=prog)); tk = lambda s: int(s * 960)
        for k in keys: n = 38 if ch == 9 else k; t.append(mido.Message('note_on', channel=ch, note=n, velocity=92, time=tk(.05))); t.append(mido.Message('note_off', channel=ch, note=n, time=tk(sec))); t.append(mido.Message('note_on', channel=ch, note=0, velocity=0, time=tk(slot - sec - .05)))
        with tempfile.TemporaryDirectory() as d:
            m.save(d + '/a.mid'); subprocess.run(['fluidsynth', '-ni', '-R', '0', '-C', '0', '-g', '.7', '-r', str(SR), '-F', d + '/a.wav', font, d + '/a.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); x = read(d + '/a.wav')
        out = []; parts = []; at = 0
        for i, k in enumerate(keys):
            a = int((i * slot) * SR); y = x[a:a + int((slot - .05) * SR)]; e = np.argmax(abs(y) > abs(y).max() * .03); y = y[max(0, e - 60):][:int((sec + .25) * SR)].copy(); g = min(3000, len(y) // 5); y[-g:] *= np.linspace(1, 0, g); y *= .13 / max(1e-4, rms(y[:int(.9 * SR)])); y *= min(1, .9 / abs(y).max()); parts += [y, np.zeros(int(.05 * SR), np.float32)]; out.append([k, round(.05 + at / SR, 3), round(len(y) / SR, 3)]); at += len(y) + int(.05 * SR)
        mp3(np.concatenate([np.zeros(int(.05 * SR), np.float32)] + parts), f'{OUT}/{name}.mp3', 80); man['band'][name] = {'f': name + '.mp3', 'keys': out, 'v': v, 'wet': wet, **({'soft': 1} if soft else {})}; print(name, len(keys), 'notes', round(at / SR, 1), 's')
    save()

def words(s): return re.sub(r"[^a-z' ]", ' ', s.lower().replace('’', "'").replace('-', ' ')).split()
def voice(raw, only=None):
    from faster_whisper import WhisperModel; import difflib
    W = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=8); jobs = json.load(open('.work/voice/jobs.json')); rep = json.load(open('.work/voice/report.json')) if os.path.exists('.work/voice/report.json') else {}
    for j in jobs:
        p = f"{raw}/{j['name']}.wav"
        if only and j['name'] not in only or not os.path.exists(p): continue
        x = read(p); e = envelope(x); loud = e > max(e.max() * .03, .0015); got = []; i = 0
        from scipy.signal import resample_poly
        while i < len(loud):   # one breath at a time, so nothing is lost or invented
            if not loud[i]: i += 1; continue
            k = last = i
            while k < len(loud) and k - last < 50: last = k if loud[k] else last; k += 1
            if last - i > 12:
                y = np.pad(x[max(0, i - 12) * 441:(last + 14) * 441], (4000, 9000)); seg, _ = W.transcribe(resample_poly(y, 160, 441).astype(np.float32), word_timestamps=True, language='en', beam_size=5, condition_on_previous_text=False, initial_prompt='Miss Marrow, Mr Pell, Augusta Vane, Ines, Erasmus.')
                ws = [w for s in seg for w in s.words]; t = max(0, i - 12) / 100 - 4000 / SR; got += [(w.word, max(i / 100, t + w.start) if n else i / 100, min(last / 100, t + w.end) if n < len(ws) - 1 else last / 100) for n, w in enumerate(ws)]
            i = k
        gw = []; [gw.append((a, i)) for i, g in enumerate(got) for a in words(g[0])]; ww = []; [ww.append((a, r['id'])) for r in j['rows'] for a in words(r['text'])]
        sm = difflib.SequenceMatcher(None, [a for a, _ in ww], [a for a, _ in gw], autojunk=False); hit = {}
        for a, b, n in sm.get_matching_blocks():
            for k in range(n): hit.setdefault(ww[a + k][1], []).append(gw[b + k][1])
        quiet = max(e.max() * .025, .0012); prev = 0; done = 0
        for q, r in enumerate(j['rows']):
            h = hit.get(r['id']); need = len(words(r['text']))
            if not h: print('LOST', r['id']); rep[r['id']] = 0; continue
            lo = min(h); first = words(r['text']).index(words(got[lo][0])[0]) if words(got[lo][0])[0] in words(r['text']) else 0; lo = max(lo - first, done, 0); done = max(h) + 1
            if words(got[max(h)][0])[-1:] != words(r['text'])[-1:]:   # the last words were heard as something else: run on to the next line
                n = next((hit[z['id']] for z in j['rows'][q + 1:] if hit.get(z['id'])), None); stop = min(n) if n else len(got)
                while max(h) + 1 < stop and got[max(h) + 1][1] - got[max(h)][2] < 1.4: h.append(max(h) + 1)
                done = max(h) + 1
            a, b = got[lo][1], got[max(h)][2]; i = int(a * 100); 
            while i > prev and (e[i] > quiet or e[max(prev, i - 12):i].max(initial=0) > quiet): i -= 1
            k = min(len(e) - 1, int(b * 100))
            while k < len(e) - 1 and (e[k] > quiet or e[k:k + 14].max() > quiet): k += 1
            prev = k; y = x[max(0, i - 3) * 441:(k + 6) * 441].copy(); f = 441 * 3; y[:200] *= np.linspace(0, 1, 200); y[-f:] *= np.linspace(1, 0, f); loud = envelope(y); y *= .115 / np.sqrt((loud[loud > loud.max() * .15] ** 2).mean()); pk = abs(y).max(); y = np.tanh(y * 1.05) if pk > .9 else y
            said = ' '.join(g[0].strip() for g in got[lo:max(h) + 1]); ratio = difflib.SequenceMatcher(None, words(r['text']), words(said)).ratio(); rep[r['id']] = round(ratio, 2); mp3(y, f"{OUT}/voice/{r['id']}.mp3", 64); print(f"{ratio:.2f} {len(y)/SR:5.1f}s {r['id']:12} {said}" + ('' if ratio > .97 else '   <<< ' + r['text']))
    json.dump(rep, open('.work/voice/report.json', 'w'))
if __name__ == '__main__':
    {'fx': fx, 'band': band, 'voice': lambda d, *o: voice(d, o)}[sys.argv[1]](*sys.argv[2:])
