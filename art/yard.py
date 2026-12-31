# Draws the pixel-art banner, once for each way round.
# Run: python3 art/yard.py   (writes public/yard.png and public/yard-swapped.png, shown at 2x)
import random, zlib, struct, os, sys, subprocess
if len(sys.argv)<2:
    for way in ('plain','swapped'): subprocess.run([sys.executable,__file__,way],check=True)
    sys.exit()
SWAP=sys.argv[1]=='swapped'
BLUE,RED=('#1d4fa3','#163d80'),('#b8262c','#8f1c21')
LEFT,RIGHT=(RED,BLUE) if SWAP else (BLUE,RED)
W,H=480,62
C=lambda h:tuple(int(h[i:i+2],16) for i in (1,3,5))
px=[[C('#a9d8ee')]*W for _ in range(H)]
def R(x,y,w,h,c):
    c=C(c)
    for j in range(max(0,y),min(H,y+h)):
        for i in range(max(0,x),min(W,x+w)): px[j][i]=c
def art(x,y,rows,pal,flip=False):
    for j,r in enumerate(rows):
        for i,ch in enumerate(r[::-1] if flip else r):
            if ch in pal: R(x+i,y+j,1,1,pal[ch])
random.seed(4)
import math
# sky: three bands with dithered seams
for y in range(H):
    for x in range(W):
        b=y/15+((x+y)%2)*.35
        px[y][x]=C(['#8fcbe8','#a5d7ee','#bde3f3','#d3eef7','#d3eef7'][min(4,int(b))])
def cloud(x,y,w):
    R(x+3,y,w-10,2,'#ffffff');R(x+1,y+2,w-3,2,'#ffffff');R(x,y+4,w,2,'#ffffff');R(x+2,y+6,w-5,1,'#e3f1f7')
for a in ((18,6,30),(108,4,24),(338,7,28),(430,3,34)):cloud(*a)
# hills and lawn
for x in range(W):
    a=int(37+4*math.sin(x/38)+2*math.sin(x/17)); R(x,a,1,H-a,'#8cc06d'); R(x,a,1,1,'#a5d284')
    a=int(43+2*math.sin(x/29+2)); R(x,a,1,H-a,'#6fae52')
R(0,50,W,12,'#5b9c42')
for _ in range(330):
    x,y=random.randrange(W),random.randrange(51,H-1); R(x,y,1,2,random.choice(['#4b8a36','#74b357']))
def tree(x,y,s=1):
    R(x+8,y+18,4,14,'#6d4a2f');R(x+8,y+18,1,14,'#8a6241')
    for a,b,w,h in((3,2,14,20),(0,6,20,12),(6,0,8,4)):R(x+a,y+b,w,h,'#3d7a35')
    for a,b,w,h in((4,3,9,8),(2,7,8,6)):R(x+a,y+b,w,h,'#569a45')
    for a,b in((6,4),(9,6),(4,9),(12,3)):R(x+a,y+b,2,1,'#78b85c')
for x,y in((8,20),(74,17),(386,18),(448,21)):tree(x,y)
def house(x,y,door,dark):
    R(x+30,y+1,5,10,'#a5533c');R(x+29,y,7,2,'#7d3b2a')
    for i in range(14): # roof
        a=22-int(i*1.65)-1; R(x+a,y+3+i,44-2*a,1,'#4a5964' if i%3 else '#5d6e7a')
    R(x-1,y+17,46,2,'#36424b')
    R(x+2,y+19,40,17,'#f7edd2');R(x+36,y+19,6,17,'#e2d2aa')
    for j in range(22,36,3):R(x+2,y+j,40,1,'#ecdfbd')
    for a in(6,28):
        R(x+a,y+22,9,8,'#ffffff');R(x+a+1,y+23,7,6,'#5d88a8');R(x+a+1,y+23,3,2,'#a9d3e8');R(x+a+4,y+23,1,6,'#ffffff');R(x+a+1,y+26,7,1,'#ffffff')
    R(x+18,y+22,8,14,'#ffffff');R(x+19,y+23,6,13,door);R(x+20,y+24,4,4,dark);R(x+23,y+30,1,1,'#ffd83a')
    R(x+16,y+36,12,1,'#b9ab8b')
    for a in(3,28):R(x+a,y+32,12,5,'#3d7a35');R(x+a+2,y+31,8,1,'#569a45');R(x+a+2,y+33,3,1,'#78b85c')
house(150,15,*LEFT);house(286,15,*RIGHT)
# one fence for both of them
for x in range(204,278,6):R(x,45,3,8,'#ffffff');R(x+1,44,1,1,'#ffffff')
R(203,47,74,1,'#ffffff');R(203,50,74,1,'#ffffff')
def sign(x,c):
    R(x,50,13,7,'#ffffff');R(x+1,51,11,5,c);R(x+3,52,7,1,'#ffffff');R(x+3,54,5,1,'#ffffff');R(x+3,57,1,4,'#dfe4e6');R(x+9,57,1,4,'#dfe4e6')
sign(176,LEFT[0]);sign(291,RIGHT[0])
# the dog belongs to everybody
art(233,51,['........bb.','.......bbkb','b......bbbn','.bbbbbbbb..','.bbbbbbbb..','.bwwwwbb...','.b.b..b.b..','.b.b..b.b..'],{'b':'#8a5a33','w':'#c99a6b','k':'#1c1c1c','n':'#1c1c1c'})
# wagon on the left, truck on the right (cropped off on phones)
def wagon(x):
    R(x+3,43,26,6,'#2f6d5c');R(x,48,33,7,'#2f6d5c');R(x+5,44,9,4,'#bfe0ec');R(x+16,44,10,4,'#bfe0ec');R(x+4,41,23,1,'#333333');R(x+6,38,19,2,'#d98e32');R(x,52,33,1,'#245447');R(x+31,49,2,2,'#ffe9a8')
    wheels(x+4,x+24)
def truck(x):
    R(x+4,42,13,7,'#8c3a2b');R(x+6,43,9,5,'#bfe0ec');R(x,48,37,7,'#8c3a2b');R(x+18,47,19,1,'#5e241a');R(x,52,37,1,'#6d2b1f');R(x,49,2,2,'#ffe9a8')
    wheels(x+5,x+27)
def wheels(*xs):
    for a in xs:R(a,52,6,6,'#26262a');R(a+2,54,2,2,'#c9ced1')
if SWAP: truck(97);wagon(350)
else: wagon(99);truck(348)
R(0,H-1,W,1,'#3f742d')
# grow 2x so it stays crisp everywhere
rows=b''.join(b'\0'+b''.join(bytes(p)*2 for p in r) for r in px for _ in(0,1))
def ch(t,d):return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d))
open(os.path.join(os.path.dirname(__file__),'..','public','yard-swapped.png' if SWAP else 'yard.png'),'wb').write(b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',W*2,H*2,8,2,0,0,0))+ch(b'IDAT',zlib.compress(rows,9))+ch(b'IEND',b''))
