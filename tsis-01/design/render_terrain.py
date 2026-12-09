"""Render the original decorative terrain. Optional art tool: NumPy and Pillow."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

W, H = 1600, 720
Y, X = np.mgrid[0:H, 0:W]
x = X / W
y = Y / H
rgb = np.zeros((H, W, 3)) + [13, 25, 24]
for cx, cy, sx, sy, colour in [
    (.68,.42,.29,.48,[14,80,67]), (.85,.38,.20,.30,[125,53,26]),
    (.83,.38,.08,.12,[67,33,13]), (.99,.10,.23,.5,[2,13,24])
]:
    glow = np.exp(-((x-cx)/sx)**2-((y-cy)/sy)**2)
    rgb += glow[:,:,None] * colour
rng = np.random.default_rng(2408)
rgb += rng.normal(0, 1.35, (H, W, 1))
im = Image.fromarray(np.clip(rgb, 0, 255).astype("uint8"))
draw = ImageDraw.Draw(im)
# A low, warm disc breaks the skyline behind the perspective grid.
cx, cy, radius = int(.827*W), int(.39*H), 51
for dy in range(-radius, radius+1):
    dx = int((radius**2-dy**2)**.5)
    f = (dy+radius)/(2*radius)
    c = tuple(round(a*(1-f)+b*f) for a,b in zip((255,218,155),(249,139,83)))
    draw.line((cx-dx,cy+dy,cx+dx,cy+dy), fill=c)

xs = np.arange(-8, W+10, 5)
u = xs / W
def elevation(u, z):
    ridge = (.28*np.exp(-((u-.64-.14*z)/.115)**2)
             + .17*np.exp(-((u-.93+.045*z)/.125)**2)
             + .12*np.exp(-((u-.40+.09*z)/.16)**2))
    folds = .037*np.sin(18*u + 5*z)+.026*np.cos(36*u-5.4*z)+.014*np.sin(64*u+3*z)
    return (ridge+folds) * (.68+.32*np.cos(4.4*z)) + .045*np.sin(10*u-9*z)

prev = None
for row in range(99):
    z = row / 98
    ys = H * (.59 + .51*z**1.6 - elevation(u,z))
    pts = [(int(a),int(b)) for a,b in zip(xs,ys)]
    fill = (int(23-10*z), int(52-28*z), int(46-24*z))
    draw.polygon(pts + [(W+10,H+100),(-8,H+100)], fill=fill)
    # Short continuous spans let the crest change from sea green to copper.
    for i in range(0, len(pts)-1, 3):
        q = u[i]
        amber = np.exp(-((q-.85+.02*z)/.14)**2) * (.85-.25*z)
        light = .52 + .43*(1-z) + .13*np.cos(26*q-2*z)
        a = np.array([88,184,156]) * light
        b = np.array([251,165,101]) * light
        colour = tuple(int(v) for v in (a*(1-amber)+b*amber))
        draw.line(pts[i:i+4], fill=colour, width=1)
    if prev is not None:
        for i in range(0,len(pts),4):
            draw.line([prev[i],pts[i]], fill=(45,78,65),width=1)
    prev = pts
im.save(Path(__file__).with_name("terrain.webp"), quality=90, method=6)
