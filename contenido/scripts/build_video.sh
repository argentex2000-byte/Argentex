#!/usr/bin/env bash
# Montaje del video "porta lapicera columna" (v3). Uso: ./build_video.sh clipA.mov clipB.mov
# Requiere en el directorio actual: end.png h1.png h2.png h3.png aud.wav (ver build_overlays.js y make_music.py)
# Los .mov de iPhone vienen 1920x1080 con rotación -90: ffmpeg autorota, por eso se escala a 1080x1920.
set -e
A=$1; B=$2
ffmpeg -y -i "$A" -i "$B" -loop 1 -t 2.2 -framerate 30 -i end.png -i h1.png -i h2.png -i h3.png -i aud.wav -filter_complex "
[0:v]scale=1080:1920,fps=30,setsar=1,zoompan=z='1+0.00045*on':d=1:s=1080x1920:fps=30[a];
[1:v]scale=1080:1920,fps=30,setsar=1[b];
[2:v]fps=30,format=yuv420p,setsar=1[e];
[a][b][e]concat=n=3:v=1:a=0[v];
[v][3:v]overlay=enable='between(t,0.3,2.8)'[v1];
[v1][4:v]overlay=enable='between(t,2.9,5)'[v2];
[v2][5:v]overlay=enable='between(t,5.1,7.1)'[v3];
[v3]fade=t=in:d=0.2,format=yuv420p[vo]" -map "[vo]" -map 6:a -c:v libx264 -crf 17 -c:a aac -b:a 192k -shortest argentex_columna.mp4
# Cuadro para la portada: ffmpeg -ss 0.5 -i clipA.mov -frames:v 1 -vf scale=1080:1920 -q:v 2 frame.jpg
