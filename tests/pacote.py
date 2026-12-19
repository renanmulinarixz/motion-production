"""Verificações locais de distribuição. Requer Python 3.11+."""
import json
import re
import tomllib
from pathlib import Path

base = Path(__file__).resolve().parents[1]
expected = {"motion-" + n for n in ("production", "animacao", "roteiro", "revisao", "voz")}
assert {p.name for p in (base/"skills").glob("motion-*") if p.is_dir()} == expected
for folder in expected:
    path = base/"skills"/folder
    md = (path/"SKILL.md").read_text("utf8")
    assert md.startswith(f"---\nname: {folder}\ndescription: ")
    assert "$"+folder in (path/"agents/openai.yaml").read_text("utf8")
    for script in path.glob("scripts/*.py"):
        compile(script.read_text("utf8"), str(script), "exec")
for doc in [base/"README.md", *(base/"skills").rglob("*.md")]:
    for uri in re.findall(r"\]\(([^)]+)\)",doc.read_text("utf8")):
        if not uri.startswith("https://"):
            assert (doc.parent/uri).exists(), (doc, uri)
agents = list((base/".codex/agents").glob("dot_*.toml"))
assert len(agents) == 7
for file in agents:
    profile = tomllib.loads(file.read_text("utf8"))
    assert profile["name"] == file.stem
    assert profile["description"] and profile["developer_instructions"]
meta = json.loads((base/"plugin.json").read_text("utf8"))
assert meta["name"] == "motion-production"
ep = json.loads((base/"skills/motion-production/assets/exemplo/roteiro.json").read_text("utf8"))
assert len(ep["capitulos"]) == len(ep["frases"]) == 10
print("OK · 5 skills, 7 perfis, links locais, scripts Python e exemplo")
