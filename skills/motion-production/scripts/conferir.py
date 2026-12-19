"""Decodifica por inteiro e confere o formato vertical de um minuto."""
import argparse
import os
import re
import subprocess
from pathlib import Path

FF = os.environ.get("FFMPEG", "ffmpeg")


def check(file, sound):
    cmd = [FF, "-nostdin", "-hide_banner", "-nostats", "-xerror", "-threads", "3",
           "-i", file, "-progress", "pipe:1", "-map", "0:v:0", "-filter_threads", "2",
           "-vf", "scale=198:352,blackdetect=d=0.18:pix_th=0.03,freezedetect=n=-60dB:d=2"]
    if sound:
        cmd += ["-map", "0:a:0", "-af", "silencedetect=n=-45dB:d=2,volumedetect"]
    job = subprocess.run(cmd+["-f", "null", "-"], capture_output=True, text=True,
                         errors="replace", encoding="utf8")
    info = job.stderr
    header = info.split("Stream mapping:")[0]
    if job.returncode:
        raise ValueError(info[-600:])
    frames = re.findall(r"frame=\s*(\d+)", job.stdout)
    if not frames or int(frames[-1]) != 1440:
        raise ValueError("Quantidade de quadros diferente de 1440")
    for field in ("1080x1920", "24 fps", "Duration: 00:01:00.00", "Video: h264", "yuv420p"):
        if field not in header:
            raise ValueError("Formato inesperado. Ausente " + field)
    if sound:
        if "Audio: aac" not in header or "48000 Hz" not in header:
            raise ValueError("Esperava AAC a 48 kHz")
        peak = re.search(r"max_volume: (-?[\d.]+) dB", info)
        if peak is None or float(peak[1]) < -45:
            raise ValueError("Faixa muda ou muito baixa")
        if float(peak[1]) >= -0.1:
            print("Revisar possível saturação", peak[0])
    elif "Audio:" in header:
        raise ValueError("Há áudio. Use --som para avaliar a mixagem")
    print(file.name, "· 1440 quadros ·", "com áudio" if sound else "sem áudio")
    for line in info.splitlines():
        if any(word in line for word in ("black_start:", "freeze_start:", "silence_start:")):
            print("Rever", line.split("]")[-1].strip())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("arquivos", type=Path, nargs="+")
    parser.add_argument("--som", action="store_true")
    opts = parser.parse_args()
    problems = []
    for path in opts.arquivos:
        try:
            check(path, opts.som)
        except ValueError as exc:
            problems.append(f"{path.name} · {exc}")
    if problems:
        raise SystemExit("\n".join(problems))
