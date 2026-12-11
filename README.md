# Dar po vieną – šaltinis
Žaidimo šaltinio kodas (žaidimas: vcinsidergta.github.io/jurgen-moto).
- `src/` – kodo failai, `build.sh` sujungia juos į `game.js` + `index.html` (keliai skripte – /home/claude/game, /home/claude/gh).
- `tools/` – tex.py (nuotrauka → tekstūra), gpx2stage.py (GPX → trasa), snd.py (įrašas → variklio garsas),
  phtex.py (Poly Haven nuotraukinės tekstūros → `src/tex/`), phsky.py (Poly Haven HDR → dangaus juosta + sunU/sunEl trasai).
- `src/tex/` – nuotraukinės tekstūros ir dangaus panoramos (Poly Haven, CC0); build.sh kopijuoja į `jurgen-moto/tex/`.
  Kraunamos kaip failai (ne base64), dangus – tik tos trasos/oro, kuris rodomas. `tex.js` liko tik žolė, vanduo, plytos.
- `src/prep.py` – senas tex.js generatorius (su senais dangumis), nebenaudojamas.
- Publikuojama į main šaką kataloge `jurgen-moto/`.
