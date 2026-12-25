"""Música instrumental + whooshes generados por código (sin derechos). Salida: aud.wav (mono, 48 kHz, 11,4 s).
Progresión Am–F–C–G a 96 BPM: pad + arpegio + bombo suave; whoosh en 0, 2.8, 5.0, 7.0, 9.0 s; golpe en 9.0 s (logo)."""
import numpy as np, wave
sr=48000; T=11.4
t=np.arange(int(sr*T))/sr
def note(f,t0,d,a=.12):
    m=(t>=t0)&(t<t0+d); x=np.zeros_like(t); tt=t[m]-t0
    x[m]=a*np.sin(2*np.pi*f*tt)*np.exp(-3*tt/d)*np.minimum(1,tt*60); return x
chords=[(220,261.6,329.6),(174.6,220,261.6),(261.6,329.6,392),(196,246.9,293.7)]
beat=60/96; mus=np.zeros_like(t)
for i in range(int(T/(beat*4))+1):
    ch=chords[i%4]; s=i*beat*4
    for f in ch: mus+=note(f,s,beat*4,.07)
    for k in range(8): mus+=note(ch[k%3]*2,s+k*beat/2,beat/2,.06)
    for k in range(4):
        tt=t-(s+k*beat); m=(tt>=0)&(tt<.25)
        mus[m]+=.25*np.sin(2*np.pi*(55+60*np.exp(-tt[m]*30))*tt[m])*np.exp(-tt[m]*14)
mus*=np.minimum(1,t/1)*np.minimum(1,(T-t)/1.2)
rng=np.random.default_rng(1); sfx=np.zeros_like(t)
for c in [0.0,2.8,5.0,7.0,9.0]:
    d=.5; m=(t>=c)&(t<c+d); tt=t[m]-c
    n=rng.standard_normal(m.sum()); n=n-np.convolve(n,np.ones(40)/40,'same')
    sfx[m]+=.35*n*np.sin(np.pi*tt/d)**2
tt=t-9.0; m=(tt>=0)&(tt<.4)
sfx[m]+=.5*np.sin(2*np.pi*(90*np.exp(-tt[m]*6))*tt[m]*3)*np.exp(-tt[m]*9)
y=mus*.8+sfx; y=y/np.abs(y).max()*.8
w=wave.open('aud.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
w.writeframes((y*32767).astype('<i2').tobytes()); w.close()
