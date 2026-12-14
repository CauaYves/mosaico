"""Vetoriza a logo do Mosaico (public/brand/mosaico-logo.png, traço escuro sobre fundo claro)
num path SVG único, para usar com currentColor.

    python scripts/vectorize-logo.py public/brand/mosaico-logo.png

Imprime o viewBox e o atributo d. Marching squares com interpolação, simplificação
Ramer-Douglas-Peucker e curvas Catmull-Rom convertidas em cúbicas.
"""

import sys

import numpy as np
from PIL import Image

SIZE = 600  # resolução de trabalho
TOLERANCE = 0.35  # simplificação, em pixels da resolução de trabalho


def load(path):
    im = Image.open(path).convert("L").resize((SIZE, SIZE), Image.LANCZOS)
    a = 1.0 - np.asarray(im, dtype=np.float64) / 255.0  # 1 = traço
    return np.pad(a, 1)  # borda vazia fecha todos os contornos


def segments(f, t=0.5):
    h, w = f.shape
    edges = {}

    def point(edge):
        kind, x, y = edge
        if kind == "h":  # aresta horizontal entre (x,y) e (x+1,y)
            a, b = f[y, x], f[y, x + 1]
            return (x + (t - a) / (b - a), y)
        a, b = f[y, x], f[y + 1, x]
        return (x, y + (t - a) / (b - a))

    for y in range(h - 1):
        for x in range(w - 1):
            a, b, c, d = f[y, x], f[y, x + 1], f[y + 1, x + 1], f[y + 1, x]
            k = (a >= t) * 8 + (b >= t) * 4 + (c >= t) * 2 + (d >= t)
            if k in (0, 15):
                continue
            T, B, L, R = ("h", x, y), ("h", x, y + 1), ("v", x, y), ("v", x + 1, y)
            center = (a + b + c + d) / 4 >= t
            table = {
                1: [(L, B)], 2: [(B, R)], 3: [(L, R)], 4: [(R, T)], 6: [(B, T)],
                7: [(L, T)], 8: [(T, L)], 9: [(T, B)], 11: [(T, R)], 12: [(R, L)],
                13: [(R, B)], 14: [(B, L)],
                5: [(L, T), (R, B)] if center else [(L, B), (R, T)],
                10: [(B, L), (T, R)] if center else [(T, L), (B, R)],
            }
            for s, e in table[k]:
                edges[s] = e
    loops = []
    while edges:
        start, nxt = edges.popitem()
        loop = [point(start)]
        cur = nxt
        while cur != start and cur in edges:
            loop.append(point(cur))
            cur = edges.pop(cur)
        if len(loop) > 8:
            loops.append(np.array(loop))
    return loops


def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    a, b = pts[0], pts[-1]
    ab = b - a
    n = np.hypot(*ab) or 1.0
    v = pts - a
    d = np.abs(ab[0] * v[:, 1] - ab[1] * v[:, 0]) / n
    i = int(np.argmax(d))
    if d[i] > eps:
        return np.vstack([rdp(pts[: i + 1], eps)[:-1], rdp(pts[i:], eps)])
    return np.array([a, b])


def to_path(loop, scale):
    # Fecha o laço partindo-o ao meio para o RDP não colapsar os extremos.
    half = len(loop) // 2
    p = np.vstack([rdp(loop[: half + 1], TOLERANCE)[:-1], rdp(loop[half:], TOLERANCE)[:-1]])
    p = (p - 1) * scale  # desfaz o pad
    n = len(p)
    out = [f"M{p[0][0]:.1f} {p[0][1]:.1f}"]
    for i in range(n):
        p0, p1, p2, p3 = p[i - 1], p[i], p[(i + 1) % n], p[(i + 2) % n]
        c1 = p1 + (p2 - p0) / 6
        c2 = p2 - (p3 - p1) / 6
        out.append(
            f"C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}"
        )
    return "".join(out) + "Z"


def main():
    f = load(sys.argv[1])
    loops = segments(f)
    scale = 100 / SIZE  # caixa de 100 unidades
    xs = np.concatenate([(l[:, 0] - 1) * scale for l in loops])
    ys = np.concatenate([(l[:, 1] - 1) * scale for l in loops])
    pad = 1
    vb = (xs.min() - pad, ys.min() - pad, xs.max() - xs.min() + 2 * pad, ys.max() - ys.min() + 2 * pad)
    print(f"viewBox: {vb[0]:.1f} {vb[1]:.1f} {vb[2]:.1f} {vb[3]:.1f}")
    print("loops:", len(loops))
    print("d:", "".join(to_path(l, scale) for l in loops))


if __name__ == "__main__":
    main()
