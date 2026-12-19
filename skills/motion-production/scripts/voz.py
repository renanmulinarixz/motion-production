"""Monta gravações por plano ou frase com o relógio do renderizador."""
import argparse
import array
import json
import math
import os
import subprocess
import sys
import wave
from pathlib import Path

FF = os.environ.get("FFMPEG", "ffmpeg")
RATE = 48000
STEP = RATE // 24


def run(args, data=None):
    return subprocess.run([FF, "-v", "error", "-nostdin", *map(str, args)],
                          input=data, stdout=subprocess.PIPE, check=True).stdout


def decoded(data):
    a = array.array("f")
    a.frombytes(data)
    if sys.byteorder != "little":
        a.byteswap()
    return a


def encode(track):
    if sys.byteorder != "little":
        track = track[:]
        track.byteswap()
    return track.tobytes()


def read(file):
    return decoded(run(["-i", file, "-ac", 1, "-ar", RATE, "-f", "f32le", "-"]))


def fit(a, room, label):
    if not a or max(map(abs, a)) < 0.001:
        raise ValueError(f"Trecho vazio ou mudo em {label}")
    ratio = 1.0
    if len(a) > room:
        ratio = len(a) / (room - int(.035 * RATE))
        if ratio > 1.12:
            raise ValueError(f"{label} exigiria {ratio:.2f}x. Regrave ou redistribua os tempos.")
        a = decoded(run(["-f", "f32le", "-ar", RATE, "-ac", 1, "-i", "-",
                         "-af", f"atempo={ratio}", "-f", "f32le", "-"], encode(a)))
    if not a or len(a) > room:
        raise ValueError(f"Confira o final de {label}")
    fade = min(180, len(a) // 3)
    for i in range(fade):
        a[i] *= i / fade
        a[-1-i] *= i / fade
    return a, ratio


def pulse(track, start):
    # Acentos curtos e originais, seis pulsos por verso a 120 bpm.
    for beat, note in enumerate([60, 64, 67, 69, 67, 64, 62, 65, 69, 72, 69, 65,
                                 64, 67, 71, 72, 71, 67, 65, 62, 67, 64, 62, 60]):
        f = 440 * 2 ** ((note - 69) / 12)
        for i in range(int(.4 * RATE)):
            t = i / RATE
            env = min(1, t * 160) * math.exp(-13*t)
            track[start + beat * RATE // 2 + i] += .036 * env * math.sin(math.tau * f * t)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("saida", type=Path, help="pasta com tempo.json e silencioso.mp4")
    p.add_argument("voz", type=Path, help="pasta com 01.wav em diante, ou arquivo de uma tomada")
    p.add_argument("--cortes", type=Path, help="pares [início, fim] em segundos da tomada contínua")
    p.add_argument("--frases", action="store_true", help="um trecho por legenda em vez de um por plano")
    p.add_argument("--refrao", action="store_true", help="pulsos instrumentais de 35 a 47 s")
    args = p.parse_args()
    base = args.saida
    paths = [base / f for f in ("dublado.mp4", "mix.wav", "entradas.json")]
    if any(f.exists() for f in paths):
        raise FileExistsError("Use outra versão para preservar a mixagem anterior")
    tl = json.loads((base / "tempo.json").read_text("utf-8-sig"))
    planos = tl["planos"]
    if tl["fps"] != 24 or len(planos) != 10 or sum(b["n"] for b in planos) != 1440:
        raise ValueError("Relógio incompatível")
    slots = [(x["a"], x["b"]) for x in tl["cues"]] if args.frases else [
        (b["inicio"] + b["marcas"][0], b["inicio"] + b["marcas"][-1]) for b in planos]
    if args.cortes:
        raw = read(args.voz)
        cuts = json.loads(args.cortes.read_text("utf-8-sig"))
        if len(cuts) != len(slots):
            raise ValueError(f"Esperava {len(slots)} cortes")
        prev = 0
        for a, b in cuts:
            if not prev <= a < b <= len(raw) / RATE + .001:
                raise ValueError(f"Corte inválido entre {a} e {b}")
            prev = b
    elif not args.voz.is_dir():
        p.error("Passe uma pasta de WAVs ou uma gravação com --cortes")
    out = array.array("f", [0.0]) * (RATE * 60)
    report = []
    for i, (a, b) in enumerate(slots):
        if args.cortes:
            first, last = cuts[i]
            data = raw[round(first * RATE):round(last * RATE)]
        else:
            data = read(args.voz / f"{i+1:02}.wav")
        clip, speed = fit(data, (b-a)*STEP, i+1)
        offset = a*STEP
        out[offset:offset+len(clip)] = clip
        report.append(dict(trecho=i+1, entrada=a/24, fim=(offset+len(clip))/RATE,
                           velocidade=round(speed, 4)))
    if args.refrao:
        for i in (6, 7):
            if planos[i]["inicio"] != (35+(i-6)*6)*24 or planos[i]["marcas"] != [0, 72, 144]:
                raise ValueError("O refrão exige os planos 7 e 8 com marcas [0,72,144] a partir de 35 s")
        pulse(out, 35*RATE)
    # O limite evita saturação ao converter o master para PCM inteiro.
    pcm = run(["-f", "f32le", "-ar", RATE, "-ac", 1, "-i", "-",
               "-af", "loudnorm=I=-16:TP=-1.5:LRA=9,apad",
               "-t", "60", "-ar", RATE, "-f", "s16le", "-"], encode(out))
    if len(pcm) != 2*60*RATE:
        raise ValueError("Duração inesperada da mixagem")
    with wave.open(str(paths[1]), "wb") as w:
        w.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        w.writeframes(pcm)
    paths[2].write_text(json.dumps(report, indent=2), encoding="utf-8")
    run(["-n", "-i", base/"silencioso.mp4", "-i", paths[1], "-map", "0:v:0", "-map", "1:a:0",
         "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", paths[0]])
    print(paths[0])


if __name__ == "__main__":
    main()
