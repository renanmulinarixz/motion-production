"""Empacota só entregáveis públicos de cada pasta de exportação, sem acesso à rede."""
import argparse
import html
import json
import os
import shutil
import subprocess
import zipfile
from pathlib import Path

PAGE = """<!doctype html><html lang="pt-BR"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sessão de curtas</title>
<style>
*{box-sizing:border-box}body{margin:auto;background:#101618;color:#f3f8f7;max-width:1040px;padding:22px;font:16px/1.45 system-ui}
main{display:grid;grid-template-columns:minmax(240px,390px) 1fr;gap:36px}
video{width:100%;aspect-ratio:9/16;background:#070a0b;border-radius:16px;max-height:83vh}
button,a{color:#8cedd2;font:inherit}button{cursor:pointer;background:#1c2629;border:0;text-align:left;padding:10px 14px;border-radius:10px}
nav{display:grid;gap:8px}nav button{display:flex;align-items:center;gap:15px}
[aria-pressed=true]{background:#8cedd2;color:#0c1515}img{width:46px;height:62px;object-fit:cover;border-radius:7px}
section{min-width:0}#cap{display:flex;gap:6px;flex-wrap:wrap;margin:22px 0}#cap button{font-size:14px}
h1{font-size:clamp(21px,4vw,32px);line-height:1.18}a{margin-right:16px}
@media(max-width:680px){main{display:block}video{max-height:56vh}body{padding:12px}}
</style><main><video controls playsinline preload="metadata"></video><section>
<h1></h1><a id="mp" download>Salvar MP4</a><a id="srt" download>Legendas</a>__PREVIEW__
<div id="cap"></div><nav>__LIST__</nav></section></main>
<script>
const $=s=>document.querySelector(s), video=$('video'), items=[...document.querySelectorAll('nav button')]
function openItem(btn){
  items.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
  const id=btn.dataset.id
  $('h1').textContent=btn.textContent
  video.pause()
  video.poster=id+'.jpg'
  video.src=$('#mp').href=id+'.mp4'
  $('#srt').href=id+'.srt'
  $('#cap').replaceChildren()
  for(const [time,title] of JSON.parse(btn.dataset.chapters)){
    const b=document.createElement('button')
    b.textContent=Math.floor(time/60)+':'+String(Math.floor(time%60)).padStart(2,'0')+' · '+title
    b.onclick=()=>{video.currentTime=time;video.play().catch(()=>{})}
    $('#cap').append(b)
  }
}
items.forEach(b=>b.onclick=()=>openItem(b))
openItem(items[0])
</script></html>"""


def preview(out, videos, sound):
    """Concatena cinco segundos por episódio sem carregar filmes inteiros na memória."""
    dest = out / "Aberturas.mp4"
    cmd = [os.environ.get("FFMPEG", "ffmpeg"), "-v", "error", "-nostdin", "-n"]
    for v in videos:
        cmd += ["-threads", "1", "-t", "5", "-i", v]
    streams = "".join(f"[{i}:v:0]" + (f"[{i}:a:0]" if sound else "") for i in range(len(videos)))
    cmd += ["-filter_complex", streams+f"concat=n={len(videos)}:v=1:a={int(sound)}",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-threads", "4",
            "-pix_fmt", "yuv420p", "-r", "24"]
    if sound:
        cmd += ["-c:a", "aac", "-ar", "48000", "-b:a", "192k"]
    subprocess.run(cmd+["-movflags", "+faststart", dest], check=True)
    return dest


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destino", type=Path)
    parser.add_argument("pastas", type=Path, nargs="+")
    parser.add_argument("--som", action="store_true")
    parser.add_argument("--previa", action="store_true", help="juntar os primeiros cinco segundos de cada episódio")
    args = parser.parse_args()
    out = args.destino
    archive = out.with_name(out.name + ".zip")
    if out.exists() or archive.exists():
        raise SystemExit("Escolha um destino novo")
    source = "dublado.mp4" if args.som else "silencioso.mp4"
    out.mkdir(parents=True)
    rows = []
    files = []
    for n, folder in enumerate(args.pastas, 1):
        tl = json.loads((folder / "tempo.json").read_text("utf8"))
        tag = f"{n:02}"
        video, sub, img = [out / (tag + ext) for ext in (".mp4", ".srt", ".jpg")]
        shutil.copyfile(folder / source, video)
        shutil.copyfile(folder / "legendas.srt", sub)
        subprocess.run([os.environ.get("FFMPEG","ffmpeg"), "-loglevel", "error", "-nostdin",
                        "-ss", "0.7", "-i", video, "-vf", "scale=432:768", "-frames:v", "1",
                        "-update", "1", "-q:v", "2", img], check=True)
        files.extend([video, sub, img])
        chapters = [[b["inicio"]/tl["fps"], b["capitulo"]] for b in tl["planos"]]
        data = html.escape(json.dumps(chapters, ensure_ascii=False))
        title = html.escape(tl["titulo"])
        rows.append(f'<button data-id="{tag}" data-chapters="{data}"><img alt="" src="{tag}.jpg">{title}</button>')
    link = ""
    if args.previa:
        files.append(preview(out, [f for f in files if f.suffix == ".mp4"], args.som))
        link = '<a href="Aberturas.mp4">Ver aberturas</a>'
    page = out / "Assistir.html"
    page.write_text(PAGE.replace("__PREVIEW__", link).replace("__LIST__", "\n".join(rows)), "utf8")
    with zipfile.ZipFile(archive, "x") as z:
        for file in [page, *files]:
            z.write(file, file.name)
    with zipfile.ZipFile(archive) as z:
        if z.testzip() is not None:
            raise SystemExit("Falha de integridade no ZIP")
    print(page, archive, sep="\n")


if __name__ == "__main__":
    main()
