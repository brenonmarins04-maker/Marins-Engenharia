"""
GERADOR DE STORIES — Marins Engenharia
======================================

Monta um story 1080x1920 pronto para postar, no padrão visual do
carrossel do Instagram. Dois modelos:

  obra  — atualização de andamento de obra
  blog  — chamada de um texto novo do blog

Uso:
  python ferramentas/marketing/story.py obra \
      --foto fotos/obra-15-11.jpg \
      --titulo "Fundação concluída" \
      --texto "Sapatas e baldrames prontos. A estrutura começa na semana que vem." \
      --data "15 de novembro"

  python ferramentas/marketing/story.py blog \
      --foto assets/img/blog/itbi-sao-carlos.webp \
      --titulo "ITBI: o que é e quando se paga" \
      --categoria "Compra de imóvel"

Saída: ferramentas/marketing/saida/<modelo>-<data>.png

As cores vieram da medição dos slides do carrossel, não de chute.
"""

import argparse
import os
import sys
from datetime import date

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
AQUI = os.path.dirname(os.path.abspath(__file__))
FONTE = os.path.join(AQUI, "fontes", "Raleway-var.ttf")
LOGO = os.path.join(RAIZ, "assets", "img", "logo-marins.png")
SAIDA = os.path.join(AQUI, "saida")

L, A = 1080, 1920

# A paleta é a do site (assets/css/style.css), não a do carrossel antigo:
# fundo claro, azul escuro no texto, traço fino e canto reto. O amarelo
# fica reservado a filete de destaque, nunca a bloco chapado.
AZUL = (0x00, 0x37, 0x8A)
AZUL_ESC = (0x00, 0x22, 0x55)
AZUL_NEVOA = (0xE7, 0xED, 0xF8)
AMARELO = (0xFF, 0xCC, 0x02)
NEVE = (0xF3, 0xF5, 0xFA)
NEVE_2 = (0xE6, 0xEB, 0xF4)
TINTA = (0x0C, 0x16, 0x26)
CINZA = (0x5A, 0x64, 0x78)
LINHA = (0xDC, 0xE1, 0xE9)
BRANCO = (255, 255, 255)

# nome antigo ainda usado pelo carrossel enquanto migra
AZUL_MED = AZUL

# o Instagram cobre o topo e o rodapé com a própria interface
TOPO_SEGURO = 250
BASE_SEGURA = 1700


def fonte(tamanho, peso="Bold"):
    f = ImageFont.truetype(FONTE, tamanho)
    try:
        f.set_variation_by_name(peso)
    except Exception:
        pass
    return f


def largura(d, texto, f, espaco=0):
    if not espaco:
        return d.textlength(texto, font=f)
    return sum(d.textlength(c, font=f) + espaco for c in texto) - espaco


def escreve_espacado(d, xy, texto, f, cor, espaco):
    """PIL não tem entrelinha de caractere; desenha letra a letra."""
    x, y = xy
    for c in texto:
        d.text((x, y), c, font=f, fill=cor)
        x += d.textlength(c, font=f) + espaco


def quebra(d, texto, f, limite):
    linhas, atual = [], ""
    for palavra in texto.split():
        teste = (atual + " " + palavra).strip()
        if d.textlength(teste, font=f) <= limite:
            atual = teste
        else:
            if atual:
                linhas.append(atual)
            atual = palavra
    if atual:
        linhas.append(atual)
    return linhas


def ajusta(d, texto, limite_px, maximo, minimo, peso="Bold", max_linhas=3):
    """Maior corpo de letra que ainda cabe em max_linhas."""
    for tam in range(maximo, minimo - 1, -2):
        f = fonte(tam, peso)
        linhas = quebra(d, texto, f, limite_px)
        if len(linhas) <= max_linhas:
            return f, linhas
    f = fonte(minimo, peso)
    return f, quebra(d, texto, f, limite_px)


def fundo():
    """Fundo claro liso, como o site. Sem degradê e sem textura."""
    return Image.new("RGB", (L, A), BRANCO)


def cartao_foto(caminho, caixa_l, caixa_a, raio=24, borda=0):
    """Foto cortada para preencher a caixa, canto arredondado e filete branco."""
    im = Image.open(caminho).convert("RGB")
    escala = max(caixa_l / im.width, caixa_a / im.height)
    nova = (max(1, round(im.width * escala)), max(1, round(im.height * escala)))
    im = im.resize(nova, Image.LANCZOS)
    esq = (im.width - caixa_l) // 2
    topo = (im.height - caixa_a) // 2
    im = im.crop((esq, topo, esq + caixa_l, topo + caixa_a))

    # Sem filete a foto rende mais na tela do celular, que é onde isso é
    # visto. O fundo branco só existe para desenhar o filete: com borda 0
    # ele apareceria nos cantos arredondados.
    if not borda:
        if not raio:
            return im.convert("RGBA")
        mascara = Image.new("L", (caixa_l, caixa_a), 0)
        ImageDraw.Draw(mascara).rounded_rectangle([0, 0, caixa_l - 1, caixa_a - 1], raio, fill=255)
        cartao = Image.new("RGBA", (caixa_l, caixa_a), (0, 0, 0, 0))
        cartao.paste(im, (0, 0), mascara)
        return cartao

    mascara = Image.new("L", (caixa_l, caixa_a), 0)
    ImageDraw.Draw(mascara).rounded_rectangle([0, 0, caixa_l - 1, caixa_a - 1], raio, fill=255)
    cartao = Image.new("RGBA", (caixa_l + borda * 2, caixa_a + borda * 2), (0, 0, 0, 0))
    ImageDraw.Draw(cartao).rounded_rectangle(
        [0, 0, cartao.width - 1, cartao.height - 1], raio + borda, fill=BRANCO + (255,))
    cartao.paste(im, (borda, borda), mascara)
    return cartao


def chapeu(img, d):
    """Linha de topo: MARINS ENGENHARIA · SÃO CARLOS."""
    f = fonte(24, "SemiBold")
    txt = "MARINS ENGENHARIA  ·  SÃO CARLOS"
    esp = 5
    larg = largura(d, txt, f, esp)
    escreve_espacado(d, ((L - larg) / 2, TOPO_SEGURO - 90), txt, f, AZUL, esp)


def rodape(img, d):
    """Logo + nome, centralizados, como no pé dos slides."""
    y = BASE_SEGURA + 40
    try:
        logo = Image.open(LOGO).convert("RGBA")
        h = 74
        logo = logo.resize((round(logo.width * h / logo.height), h), Image.LANCZOS)
    except Exception:
        logo = None

    f1 = fonte(34, "Bold")
    f2 = fonte(19, "SemiBold")
    nome, sub = "Marins", "ENGENHARIA"
    esp = 4
    larg_txt = max(d.textlength(nome, font=f1), largura(d, sub, f2, esp))
    larg_total = (logo.width + 18 if logo else 0) + larg_txt
    x = (L - larg_total) / 2

    if logo:
        img.paste(logo, (round(x), y), logo)
        x += logo.width + 18
    d.text((x, y + 4), nome, font=f1, fill=AZUL_ESC)
    escreve_espacado(d, (x + 2, y + 48), sub, f2, CINZA, esp)


def selo(d, texto, x, y, f, cor_texto=None, pad=(0, 0)):
    """Rótulo em caixa alta espaçada, no lugar do bloco amarelo.

    O site não usa etiqueta chapada: usa texto curto em azul com um
    filete fino embaixo.
    """
    escreve_espacado(d, (x, y), texto, f, cor_texto or AZUL, 4)
    yy = y + f.size + 14
    d.rectangle([x, yy, x + 72, yy + 2], fill=AMARELO)
    return (yy + 2) - y


# O cartão de texto não divide o story em foto-em-cima/texto-embaixo:
# ele flutua sobre a foto e é cortado pela borda esquerda, como se
# continuasse fora do quadro. Daí SANGRA ser negativo.
SANGRA = -70
CARTAO_DIR = 900
CARTAO_PAD = 60
MARGEM = 80


def marca_canto(img, d, x, y, altura=48):
    """Assinatura à esquerda, para ir dentro do cartão."""
    try:
        logo = Image.open(LOGO).convert("RGBA")
        logo = logo.resize((round(logo.width * altura / logo.height), altura), Image.LANCZOS)
    except Exception:
        logo = None
    f1, f2 = fonte(24, "Bold"), fonte(13, "SemiBold")
    if logo:
        img.paste(logo, (round(x), round(y)), logo)
        x += logo.width + 13
    d.text((x, y + 2), "Marins", font=f1, fill=AZUL_ESC)
    escreve_espacado(d, (x + 1, y + 30), "ENGENHARIA", f2, CINZA, 3)


def monta(modelo, foto, titulo, texto, extra):
    img = fundo()
    if foto and os.path.exists(foto):
        cartao = cartao_foto(foto, L, A, raio=0)
        img.paste(cartao, (0, 0), cartao)
    else:
        print("   aviso: foto nao encontrada, story sai sem imagem")
    d = ImageDraw.Draw(img)

    larg = CARTAO_DIR - MARGEM - CARTAO_PAD
    etiqueta = "ACOMPANHE A OBRA" if modelo == "obra" else "NOVO NO BLOG"
    f_et = fonte(26, "Bold")

    f_tit, linhas = ajusta(d, titulo, larg, 76, 46, "Bold", 3)
    passo_tit = round(f_tit.size * 1.16)
    f_txt = fonte(32, "Regular")
    linhas_txt = quebra(d, texto, f_txt, larg) if texto else []
    passo_txt = round(f_txt.size * 1.42)
    f_ex = fonte(28, "SemiBold")

    alt = (CARTAO_PAD
           + f_et.size + 16 + 2 + 34           # etiqueta e filete
           + len(linhas) * passo_tit
           + (22 + len(linhas_txt) * passo_txt if linhas_txt else 0)
           + (30 + f_ex.size + 14 if extra else 0)
           + 32 + 1 + 26 + 50                  # fio e assinatura
           + CARTAO_PAD)

    topo = round(A * 0.60 - alt / 2)
    topo = max(TOPO_SEGURO, min(BASE_SEGURA - alt, topo))
    d.rectangle([SANGRA, topo, CARTAO_DIR, topo + alt], fill=BRANCO)

    y = topo + CARTAO_PAD
    y += selo(d, etiqueta, MARGEM, y, f_et) + 34

    for ln in linhas:
        d.text((MARGEM, y), ln, font=f_tit, fill=AZUL_ESC)
        y += passo_tit
    if linhas_txt:
        y += 22
        for ln in linhas_txt:
            d.text((MARGEM, y), ln, font=f_txt, fill=CINZA)
            y += passo_txt

    if extra:
        y += 30
        if modelo == "obra":
            d.text((MARGEM, y), extra, font=f_ex, fill=CINZA)
        else:
            d.text((MARGEM, y), extra, font=f_ex, fill=AZUL)
            # a Raleway nao traz o glifo U+2192: saia um quadradinho.
            sx = MARGEM + d.textlength(extra, font=f_ex) + 18
            sy = y + f_ex.size * 0.62
            d.line([sx, sy, sx + 26, sy], fill=AZUL, width=3)
            d.polygon([(sx + 32, sy), (sx + 20, sy - 7), (sx + 20, sy + 7)], fill=AZUL)
        y += f_ex.size + 14

    y += 32
    d.rectangle([MARGEM, y, CARTAO_DIR - CARTAO_PAD, y + 1], fill=LINHA)
    marca_canto(img, d, MARGEM, y + 26)
    return img


def principal():
    p = argparse.ArgumentParser(description="Gera stories da Marins Engenharia")
    p.add_argument("modelo", choices=["obra", "blog"])
    p.add_argument("--foto", required=True)
    p.add_argument("--titulo", required=True)
    p.add_argument("--texto", default="")
    p.add_argument("--data", default="")
    p.add_argument("--categoria", default="")
    p.add_argument("--saida", default="")
    a = p.parse_args()

    foto = a.foto if os.path.isabs(a.foto) else os.path.join(RAIZ, a.foto)
    extra = a.data if a.modelo == "obra" else (a.categoria or "Leia no site")

    img = monta(a.modelo, foto, a.titulo, a.texto, extra)

    os.makedirs(SAIDA, exist_ok=True)
    destino = a.saida or os.path.join(SAIDA, f"{a.modelo}-{date.today():%Y-%m-%d}.png")
    img.save(destino, "PNG", optimize=True)
    print(f"   {destino}  ({img.width}x{img.height}, {os.path.getsize(destino)//1024} KB)")
    return destino


if __name__ == "__main__":
    sys.exit(0 if principal() else 1)
