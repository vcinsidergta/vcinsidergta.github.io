cd /home/claude/game && cat src/a_core.js src/vln.js src/b_road.js src/c_models.js src/d_world.js src/e_game.js src/e1_snd.js src/e3_look.js src/e2_fx.js src/g0_net.js src/g_mp.js src/h_extra.js src/h_gfx.js src/h_ultra.js src/h_q.js src/h_phys.js src/f_flow.js > game.js && node --check game.js
V=$(cat game.js src/page.html | sha256sum | cut -c1-8)
TV=$(cat tex.js src/tex/*.jpg | sha256sum | cut -c1-8)
sed "s#<script src=\"three.min.js\"></script><script src=\"tex.js\"></script><script src=\"rt.min.js\"></script><script src=\"game.js\">#<script>window.VER='$V';window.TEXV='$TV'</script><script src=\"three.min.js\"></script><script src=\"tex.js?$TV\"></script><script src=\"rt.min.js\"></script><script src=\"game.js?$V\">#" src/page.html > index.html
grep -q "TEXV='$TV'" index.html || { echo "page.html: script eilutė nerasta"; exit 1; }
echo $V > version.txt; cp index.html game.js version.txt tex.js three.min.js rt.min.js /home/claude/gh/
mkdir -p /home/claude/gh/tex && cp src/tex/*.jpg /home/claude/gh/tex/   # nuotraukinės tekstūros ir dangus (tools/phtex.py, tools/phsky.py)
