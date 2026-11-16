"""
GERADOR DE CARROSSEL — Marins Engenharia
========================================

Monta as cartas de um carrossel 1080x1350 (4:5) a partir de um roteiro
em JSON, na identidade do site: fundo claro, Raleway, azul #00378A,
canto reto, traço fino de 1px e o amarelo só como filete de destaque,
nunca como bloco chapado.

  python ferramentas/marketing/carrossel.py roteiros/obra-nova.json

Tipos de carta:
  capa      foto inteira, título e subtítulo sobre ela
  foto      igual à capa, com rótulo em vez de título
  lista     passos numerados, separados por filete
  destaque  uma frase grande e o parágrafo que a sustenta
  opcoes    duas colunas comparando tipologias
  mapa      quarteirão desenhado, com os prédios como retângulos
  contato   endereço, redes e WhatsApp
"""

import json
import os
import sys

from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from story import (  # noqa: E402
    AMARELO, AZUL, AZUL_ESC, AZUL_NEVOA, BRANCO, CINZA, LINHA, LOGO, NEVE,
    NEVE_2, TINTA, ajusta, ajusta_marcado, cartao_foto, centraliza,
    escreve_espacado, escreve_marcado, fonte, largura, quebra,
)

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
AQUI = os.path.dirname(os.path.abspath(__file__))
SAIDA = os.path.join(AQUI, "saida")

L, A = 1080, 1350
MARGEM = 80
UTIL = L - MARGEM * 2


def caminho(p):
    return p if os.path.isabs(p) else os.path.join(RAIZ, p)


def base():
    return Image.new("RGB", (L, A), BRANCO)


def chapeu(d, y=52, cor=None):
    f = fonte(21, "SemiBold")
    txt = "MARINS ENGENHARIA  ·  SÃO CARLOS"
    esp = 4
    escreve_espacado(d, ((L - largura(d, txt, f, esp)) / 2, y), txt, f,
                     cor or AZUL, esp)


def filete(d, x, y, larg=72):
    """O único uso do amarelo: um traço curto de 2px."""
    d.rectangle([x, y, x + larg, y + 2], fill=AMARELO)


def marca(img, d, y=None):
    y = A - 104 if y is None else y
    try:
        logo = Image.open(LOGO).convert("RGBA")
        h = 54
        logo = logo.resize((round(logo.width * h / logo.height), h), Image.LANCZOS)
    except Exception:
        logo = None
    f1, f2 = fonte(26, "Bold"), fonte(14, "SemiBold")
    esp = 3
    larg_txt = max(d.textlength("Marins", font=f1), largura(d, "ENGENHARIA", f2, esp))
    total = (logo.width + 14 if logo else 0) + larg_txt
    x = (L - total) / 2
    if logo:
        img.paste(logo, (round(x), y), logo)
        x += logo.width + 14
    d.text((x, y + 2), "Marins", font=f1, fill=AZUL_ESC)
    escreve_espacado(d, (x + 2, y + 34), "ENGENHARIA", f2, CINZA, esp)


def rotulo_topo(d, texto, x, y):
    """Rótulo curto em caixa alta, azul, com filete embaixo."""
    f = fonte(22, "SemiBold")
    escreve_espacado(d, (x - largura(d, texto, f, 4) / 2, y), texto, f, AZUL, 4)
    filete(d, x - 36, y + f.size + 12)
    return f.size + 14


# ---------- as cartas ----------

def marca_centro(img, d, centro, y, altura=44, cor=None, cor_sub=None):
    """Assinatura centralizada, para ir dentro do cartão de texto."""
    try:
        logo = Image.open(LOGO).convert("RGBA")
        logo = logo.resize((round(logo.width * altura / logo.height), altura), Image.LANCZOS)
    except Exception:
        logo = None
    f1, f2 = fonte(22, "Bold"), fonte(12, "SemiBold")
    larg_txt = max(d.textlength("Marins", font=f1), largura(d, "ENGENHARIA", f2, 3))
    x = centro - ((logo.width + 12 if logo else 0) + larg_txt) / 2
    if logo:
        img.paste(logo, (round(x), round(y)), logo)
        x += logo.width + 12
    d.text((x, y + 1), "Marins", font=f1, fill=cor or AZUL_ESC)
    escreve_espacado(d, (x + 1, y + 27), "ENGENHARIA", f2, cor_sub or CINZA, 3)


# O cartão de texto não divide a carta em duas faixas: ele flutua sobre a
# foto e é cortado pelas duas bordas laterais, como se continuasse fora
# do quadro. Por isso é mais largo que a peça.
SANGRA = -70
CARTAO_DIR = L + 70
CARTAO_PAD = 56


def foto_cheia(img, caminho_foto):
    cartao = cartao_foto(caminho_foto, L, A, raio=0)
    img.paste(cartao, (0, 0), cartao)


def cartao_texto(img, d, titulo, nota, ancora=0.62, tam=(70, 42), linhas_max=3):
    """Desenha o cartão branco por cima da foto e devolve a caixa usada."""
    centro = L / 2
    larg_texto = 820

    f_t, linhas = ajusta_marcado(d, titulo, larg_texto, tam[0], tam[1], "Bold", linhas_max)
    passo_t = round(f_t.size * 1.16)
    f_n = fonte(26, "Regular")
    linhas_n = quebra(d, nota, f_n, larg_texto) if nota else []
    passo_n = round(f_n.size * 1.42)

    alt = (CARTAO_PAD                       # respiro de cima
           + 2 + 30                         # filete amarelo
           + len(linhas) * passo_t
           + (18 + len(linhas_n) * passo_n if linhas_n else 0)
           + 34 + 1 + 24                    # fio e assinatura
           + 46
           + CARTAO_PAD)

    topo = round(A * ancora - alt / 2)
    topo = max(60, min(A - alt - 60, topo))
    d.rectangle([SANGRA, topo, CARTAO_DIR, topo + alt], fill=BRANCO)

    y = topo + CARTAO_PAD
    filete(d, centro - 36, y)
    y += 32
    y = escreve_marcado(d, linhas, f_t, centro, y, passo_t)
    if linhas_n:
        y = centraliza(d, nota, f_n, larg_texto, centro, y + 18, passo_n, CINZA)
    y += 34
    d.rectangle([centro - larg_texto / 2, y, centro + larg_texto / 2, y + 1], fill=LINHA)
    marca_centro(img, d, centro, y + 24)
    return topo, topo + alt


def veu(img, topo, altura, alfa_max, de_cima=True):
    """Degradê escuro sobre a foto, para o texto branco ter contraste.

    O ImageDraw não interpola alfa, então o degradê sai de uma tira de
    1px esticada e entra como máscara de uma camada chapada.
    """
    tira = Image.new("L", (1, altura))
    for y in range(altura):
        u = y / max(1, altura - 1)
        tira.putpixel((0, y), int(alfa_max * ((1 - u if de_cima else u) ** 0.85)))
    camada = Image.new("RGBA", (L, altura), AZUL_ESC + (255,))
    camada.putalpha(tira.resize((L, altura)))
    base = img.convert("RGBA")
    base.alpha_composite(camada, (0, topo))
    return base.convert("RGB")


def carta_capa(c):
    """Título sobre a foto, subtítulo embaixo dele e a assinatura no pé.

    É o formato do primeiro post do perfil: a foto ocupa a peça inteira e
    o texto vive sobre ela, sem cartão. Sobre fundo escuro a cor de
    destaque do título é o amarelo; sobre fundo claro é o azul.
    """
    img = base()
    foto_cheia(img, caminho(c["foto"]))
    d = ImageDraw.Draw(img)

    f_t, linhas = ajusta_marcado(d, c["titulo"], 880, 78, 46, "Bold", 3)
    passo_t = round(f_t.size * 1.16)
    f_s = fonte(33, "SemiBold")
    linhas_s = quebra(d, c["subtitulo"], f_s, 820) if c.get("subtitulo") else []
    f_n = fonte(23, "Regular")
    linhas_n = quebra(d, c["nota"], f_n, 820) if c.get("nota") else []

    y0 = 146
    fim_texto = (y0 + len(linhas) * passo_t
                 + (30 + len(linhas_s) * round(f_s.size * 1.34) if linhas_s else 0)
                 + (20 + len(linhas_n) * round(f_n.size * 1.4) if linhas_n else 0))

    img = veu(img, 0, min(A, fim_texto + 240), 242)
    img = veu(img, A - 360, 360, 215, de_cima=False)
    d = ImageDraw.Draw(img)

    chapeu(d, 56, BRANCO)
    y = escreve_marcado(d, linhas, f_t, L / 2, y0, passo_t, BRANCO, AMARELO)
    if linhas_s:
        y = centraliza(d, c["subtitulo"], f_s, 820, L / 2, y + 30,
                       round(f_s.size * 1.34), BRANCO)
    if linhas_n:
        centraliza(d, c["nota"], f_n, 820, L / 2, y + 20,
                   round(f_n.size * 1.4), (222, 230, 243))

    marca_centro(img, d, L / 2, A - 162, 52, BRANCO, (205, 214, 230))
    return img


def carta_foto(c):
    img = base()
    foto_cheia(img, caminho(c["foto"]))
    d = ImageDraw.Draw(img)
    cartao_texto(img, d, c.get("rotulo") or c.get("titulo", ""), c.get("texto", ""),
                 c.get("ancora", 0.64), (58, 38), 3)
    return img


def titulo_bloco(d, texto, y, maximo=68, minimo=42, linhas_max=3):
    f, linhas = ajusta_marcado(d, texto, UTIL, maximo, minimo, "Bold", linhas_max)
    y = escreve_marcado(d, linhas, f, L / 2, y, round(f.size * 1.16))
    filete(d, L / 2 - 36, y + 18)
    return y + 56


def carta_lista(c):
    img = base()
    d = ImageDraw.Draw(img)
    chapeu(d)
    y = titulo_bloco(d, c["titulo"], 140)

    itens = c["itens"]
    f_n = fonte(24, "Bold")
    f_i = fonte(34, "SemiBold")
    disponivel = (A - 190) - y
    passo = max(86, min(190, round(disponivel / (len(itens) + 0.6))))
    y += max(0, min(220, round((disponivel - passo * len(itens)) / 2)))

    for i, item in enumerate(itens, 1):
        n = "%02d" % i
        d.text((MARGEM, y + 6), n, font=f_n, fill=AZUL)
        d.text((MARGEM + 72, y), item, font=f_i, fill=TINTA)
        if i < len(itens):
            d.rectangle([MARGEM, y + passo - 26, L - MARGEM, y + passo - 25], fill=LINHA)
        y += passo
    marca(img, d)
    return img


def carta_destaque(c):
    img = base()
    d = ImageDraw.Draw(img)
    chapeu(d)

    f, linhas = ajusta_marcado(d, c["titulo"], UTIL, 78, 46, "Bold", 4)
    alt = len(linhas) * round(f.size * 1.16)
    f_s, linhas_s = (None, [])
    if c.get("texto"):
        f_s, linhas_s = ajusta(d, c["texto"], UTIL, 34, 24, "Regular", 7)
    alt_s = len(linhas_s) * round(f_s.size * 1.48) if linhas_s else 0

    y = (A - alt - alt_s - 90) / 2
    y = escreve_marcado(d, linhas, f, L / 2, y, round(f.size * 1.16))
    if linhas_s:
        filete(d, L / 2 - 36, y + 22)
        y = centraliza(d, c["texto"], f_s, UTIL, L / 2, y + 62,
                       round(f_s.size * 1.48), CINZA)
    marca(img, d)
    return img


def carta_opcoes(c):
    img = base()
    d = ImageDraw.Draw(img)
    chapeu(d)
    y = titulo_bloco(d, c["titulo"], 140, 66, 42, 2)

    ops = c["opcoes"][:2]
    alt = 192 + max(len(o["itens"]) for o in ops) * 42
    larg = (UTIL - 34) // 2
    f_area = fonte(58, "Bold")
    f_qtd = fonte(22, "SemiBold")
    f_it = fonte(25, "Regular")

    for i, op in enumerate(ops):
        x = MARGEM + i * (larg + 34)
        d.rectangle([x, y, x + larg, y + alt], outline=LINHA, width=1)
        d.rectangle([x, y, x + larg, y + 3], fill=AZUL)

        yy = y + 38
        d.text((x + 28, yy), op["area"], font=f_area, fill=AZUL)
        yy += 72
        escreve_espacado(d, (x + 30, yy), op["quantas"].upper(), f_qtd, CINZA, 3)
        yy += 52
        for it in op["itens"]:
            d.rectangle([x + 30, yy + 13, x + 40, yy + 15], fill=AMARELO)
            d.text((x + 54, yy), it, font=f_it, fill=TINTA)
            yy += 42

    y += alt + 46
    if c.get("resumo"):
        f_r = fonte(26, "SemiBold")
        d.rectangle([MARGEM, y, L - MARGEM, y + 1], fill=LINHA)
        yy = y + 24
        for it in c["resumo"]:
            d.text((MARGEM, yy), it, font=f_r, fill=CINZA)
            yy += 42
    marca(img, d)
    return img


def seta(d, de, para, cor, grossura=3):
    """Linha com ponta, para apontar o prédio no mapa."""
    import math
    d.line([de, para], fill=cor, width=grossura)
    ang = math.atan2(para[1] - de[1], para[0] - de[0])
    tam, abertura = 20, 0.42
    p1 = (para[0] - tam * math.cos(ang - abertura), para[1] - tam * math.sin(ang - abertura))
    p2 = (para[0] - tam * math.cos(ang + abertura), para[1] - tam * math.sin(ang + abertura))
    d.polygon([para, p1, p2], fill=cor)


def carta_mapa(c):
    """Quarteirão desenhado: ruas em cinza claro, prédios como retângulos."""
    img = base()
    d = ImageDraw.Draw(img)
    chapeu(d)
    y = titulo_bloco(d, c["titulo"], 140, 66, 42, 2)

    topo, baixo = y + 30, A - 230
    esq, dir_ = MARGEM, L - MARGEM
    px = lambda v: esq + (dir_ - esq) * v            # noqa: E731
    py = lambda v: topo + (baixo - topo) * v          # noqa: E731

    f_rua = fonte(19, "SemiBold")
    via = 22

    for h in c.get("horizontais", []):
        yy = py(h["em"])
        d.rectangle([esq, yy - via / 2, dir_, yy + via / 2], fill=NEVE_2)
    for v in c.get("verticais", []):
        xx = px(v["em"])
        d.rectangle([xx - via / 2, topo, xx + via / 2, baixo], fill=NEVE_2)

    for h in c.get("horizontais", []):
        yy = py(h["em"])
        d.text((esq + 8, yy - via / 2 - 28), h["nome"], font=f_rua, fill=CINZA)
    for v in c.get("verticais", []):
        xx = px(v["em"])
        txt = v["nome"]
        d.text((xx - d.textlength(txt, font=f_rua) / 2, topo - 30), txt, font=f_rua, fill=CINZA)

    # prédios: retângulo com o nome dentro
    for p in c.get("predios", []):
        x0, y0 = px(p["x"]), py(p["y"])
        x1, y1 = px(p["x"] + p["l"]), py(p["y"] + p["a"])
        destaque = p.get("destaque")
        f_p = fonte(p.get("corpo", 22), "Bold" if destaque else "SemiBold")

        if destaque:
            d.rectangle([x0, y0, x1, y1], fill=AZUL)
            cor_txt = BRANCO
        else:
            d.rectangle([x0, y0, x1, y1], fill=AZUL_NEVOA, outline=AZUL, width=2)
            cor_txt = AZUL_ESC

        linhas = quebra(d, p["nome"], f_p, (x1 - x0) - 20)
        th = len(linhas) * round(f_p.size * 1.2)
        ty = y0 + ((y1 - y0) - th) / 2
        for ln in linhas:
            d.text((x0 + ((x1 - x0) - d.textlength(ln, font=f_p)) / 2, ty), ln,
                   font=f_p, fill=cor_txt)
            ty += round(f_p.size * 1.2)

    # seta apontando o destaque
    for s in c.get("setas", []):
        seta(d, (px(s["de"][0]), py(s["de"][1])), (px(s["para"][0]), py(s["para"][1])), AZUL)
        if s.get("texto"):
            f_s = fonte(26, "Bold")
            tx, ty = px(s["de"][0]), py(s["de"][1])
            larg = d.textlength(s["texto"], font=f_s)
            d.text((min(max(esq, tx - larg / 2), dir_ - larg), ty - 40), s["texto"],
                   font=f_s, fill=AZUL)

    if c.get("rodape"):
        f_p = fonte(27, "Regular")
        yy = A - 196
        for ln in quebra(d, c["rodape"], f_p, UTIL):
            d.text((MARGEM, yy), ln, font=f_p, fill=CINZA)
            yy += round(f_p.size * 1.42)
    marca(img, d)
    return img


def carta_contato(c):
    img = base()
    d = ImageDraw.Draw(img)
    chapeu(d)

    y = titulo_bloco(d, c.get("titulo", "Entre em contato"), 150, 66, 42, 2) + 14

    if c.get("texto"):
        f_t = fonte(29, "Regular")
        y = centraliza(d, c["texto"], f_t, UTIL, L / 2, y, round(f_t.size * 1.44), CINZA)
        y += 26

    f_r = fonte(19, "SemiBold")
    f_v = fonte(31, "SemiBold")
    for item in c.get("itens", []):
        d.rectangle([MARGEM, y, L - MARGEM, y + 1], fill=LINHA)
        y += 24
        rot = item["rotulo"].upper()
        escreve_espacado(d, (L / 2 - largura(d, rot, f_r, 3) / 2, y), rot, f_r, AZUL, 3)
        y += 32
        y = centraliza(d, item["valor"], f_v, UTIL, L / 2, y, round(f_v.size * 1.3), TINTA)
        y += 22
    d.rectangle([MARGEM, y, L - MARGEM, y + 1], fill=LINHA)
    marca(img, d)
    return img


TIPOS = {"capa": carta_capa, "foto": carta_foto, "lista": carta_lista,
         "destaque": carta_destaque, "opcoes": carta_opcoes,
         "mapa": carta_mapa, "contato": carta_contato}


def principal():
    if len(sys.argv) < 2:
        print("uso: python carrossel.py <roteiro.json>")
        return False
    roteiro = json.load(open(caminho(sys.argv[1]), encoding="utf-8"))
    pasta = os.path.join(SAIDA, roteiro.get("nome", "carrossel"))
    os.makedirs(pasta, exist_ok=True)

    for i, c in enumerate(roteiro["cartas"], 1):
        tipo = c.get("tipo", "destaque")
        if tipo not in TIPOS:
            print(f"   carta {i}: tipo '{tipo}' desconhecido")
            continue
        img = TIPOS[tipo](c)
        dest = os.path.join(pasta, f"{i:02d}-{tipo}.png")
        img.save(dest, "PNG", optimize=True)
        print(f"   {i:02d}  {tipo:9} {os.path.getsize(dest)//1024:5} KB")
    print(f"\n   {len(roteiro['cartas'])} cartas em {pasta}")
    return True


if __name__ == "__main__":
    sys.exit(0 if principal() else 1)
