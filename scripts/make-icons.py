"""Génère les icônes d'app (écran d'accueil du téléphone) : les deux casques de Draft Punk.

Usage : python3 scripts/make-icons.py  (nécessite Pillow)
"""
from PIL import Image, ImageDraw, ImageFilter


def lerp(a, b, t):
    return tuple(int(a[i] * (1 - t) + b[i] * t) for i in range(3))


def icon(size, maskable=False):
    S = 4 * size  # dessin en 4× puis réduction, pour l'anticrénelage
    im = Image.new("RGBA", (S, S))
    d = ImageDraw.Draw(im)
    for y in range(S):
        d.line([(0, y), (S, y)], fill=lerp((0x2a, 0x10, 0x55), (0x0b, 0x04, 0x18), y / S) + (255,))
    halo = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(halo).ellipse([S * .1, -S * .35, S * .9, S * .45], fill=(255, 61, 129, 80))
    im = Image.alpha_composite(im, halo.filter(ImageFilter.GaussianBlur(S * .08)))

    sc = .72 if maskable else .95  # les icônes masquables gardent le dessin dans la zone sûre

    def helmet(cx, top, bottom, visor):
        lay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        w, h = S * .29 * sc, S * .35 * sc
        x0, y0 = cx - w / 2, S / 2 - h / 2
        box = [x0, y0, x0 + w, y0 + h]
        shadow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        ImageDraw.Draw(shadow).rounded_rectangle([x0, y0 + S * .03, x0 + w, y0 + h + S * .03], radius=w * .46, fill=(0, 0, 0, 140))
        lay = Image.alpha_composite(lay, shadow.filter(ImageFilter.GaussianBlur(S * .025)))
        mask = Image.new("L", (S, S), 0)
        ImageDraw.Draw(mask).rounded_rectangle(box, radius=w * .46, fill=255)
        grad = Image.new("RGBA", (S, S))
        gd = ImageDraw.Draw(grad)
        for y in range(int(y0), int(y0 + h) + 1):
            gd.line([(x0, y), (x0 + w, y)], fill=lerp(top, bottom, (y - y0) / h) + (255,))
        lay.paste(grad, (0, 0), mask)
        visor(lay, x0, y0, w, h)
        return lay

    def visor_neon(lay, x0, y0, w, h):
        vb = [x0 + w * .15, y0 + h * .36, x0 + w * .85, y0 + h * .6]
        glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        ImageDraw.Draw(glow).rounded_rectangle(vb, radius=h * .1, fill=(255, 61, 129, 200))
        lay.alpha_composite(glow.filter(ImageFilter.GaussianBlur(S * .02)))
        mask = Image.new("L", (S, S), 0)
        ImageDraw.Draw(mask).rounded_rectangle(vb, radius=h * .1, fill=255)
        grad = Image.new("RGBA", (S, S))
        gd = ImageDraw.Draw(grad)
        for x in range(int(vb[0]), int(vb[2]) + 1):
            gd.line([(x, vb[1]), (x, vb[3])], fill=lerp((45, 226, 230), (255, 61, 129), (x - vb[0]) / (vb[2] - vb[0])) + (255,))
        lay.paste(grad, (0, 0), mask)

    def visor_dark(lay, x0, y0, w, h):
        vb = [x0 + w * .15, y0 + h * .3, x0 + w * .85, y0 + h * .64]
        glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        ImageDraw.Draw(glow).rounded_rectangle(vb, radius=h * .12, fill=(255, 207, 63, 170))
        lay.alpha_composite(glow.filter(ImageFilter.GaussianBlur(S * .012)))
        ImageDraw.Draw(lay).rounded_rectangle(vb, radius=h * .12, fill=(18, 10, 31, 255))

    gap = S * .17 * sc
    im = Image.alpha_composite(im, helmet(S / 2 - gap, (0xe8, 0xe8, 0xef), (0x8f, 0x8f, 0xa3), visor_neon))
    im = Image.alpha_composite(im, helmet(S / 2 + gap, (0xff, 0xe5, 0x8a), (0xb8, 0x86, 0x0b), visor_dark))
    return im.resize((size, size), Image.LANCZOS)


if __name__ == "__main__":
    for n in (180, 192, 512):
        icon(n).convert("RGB").save(f"icons/icon-{n}.png", optimize=True)
    icon(512, maskable=True).convert("RGB").save("icons/icon-maskable-512.png", optimize=True)
    icon(64).convert("RGB").save("icons/favicon-64.png", optimize=True)
