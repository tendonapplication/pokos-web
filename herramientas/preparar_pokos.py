"""Copia el material de la marca Pokos a la página web.

Toma los archivos de la carpeta «POKOS MATERIAL» del escritorio (logos,
etiquetas finales e ilustraciones) y los deja listos en assets/.
Después hay que correr generar_bolsas.py para dibujar las bolsas.

Uso (desde la carpeta del proyecto):
    python herramientas/preparar_pokos.py ["ruta a POKOS MATERIAL"]
Requiere:  python -m pip install pillow pymupdf
"""
import os
import re
import sys

import pymupdf
from PIL import Image

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MATERIAL = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.expanduser('~'), 'Desktop', 'POKOS MATERIAL')
IMG = os.path.join(RAIZ, 'assets', 'img')
ORIGINAL = os.path.join(RAIZ, 'assets', 'original')

SABORES = [  # (clave en la web, nombre en los archivos del material)
    ('tradicional', '1-Tradicional', 'tradicional'),
    ('cheddar', '2-Cheddar', 'cheddar'),
    ('queso-jalapeno', '3-Queso-Jalapeno', 'jalapeno'),
    ('habanero', '4-Habanero', 'habanero'),
    ('adobado', '5-Adobado', 'adobado'),
]


def leer(ruta):
    with open(ruta, encoding='utf-8') as f:
        return f.read()


def escribir(ruta, texto):
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    with open(ruta, 'w', encoding='utf-8', newline='\n') as f:
        f.write(texto)
    print('listo:', os.path.relpath(ruta, RAIZ))


def svg_limpio(ruta, quitar_fondo=False):
    """SVG sin metadatos de C2PA y, si se pide, sin el rectángulo de fondo."""
    s = leer(ruta)
    s = s.replace(' xmlns:c2pa="http://c2pa.org/manifest"', '')
    s = re.sub(r'<metadata.*?</metadata>', '', s, flags=re.S)
    if quitar_fondo:
        s = re.sub(r'<rect width="\d+" height="\d+" fill="#[0-9A-Fa-f]{6}"/>', '', s, count=1)
    return s.strip() + '\n'


def webp(origen, destino, lado):
    im = Image.open(origen).convert('RGBA')
    im.thumbnail((lado, lado), Image.LANCZOS)
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    im.save(destino, 'WEBP', quality=88, method=6)
    print('listo:', os.path.relpath(destino, RAIZ))


def main():
    logos = os.path.join(MATERIAL, 'Logos')
    destino_logo = os.path.join(IMG, 'logo')
    # Encabezado sobre morado: palomita a color + nombre crema (sin el fondo morado)
    escribir(os.path.join(destino_logo, 'pokos-combinado-claro.svg'),
             svg_limpio(os.path.join(logos, '2-combinado', 'Pokos-combinado-sobre-morado.svg'), quitar_fondo=True))
    escribir(os.path.join(destino_logo, 'pokos-combinado-color.svg'),
             svg_limpio(os.path.join(logos, '2-combinado', 'Pokos-combinado-color.svg')))
    for color in ('crema', 'morado'):
        escribir(os.path.join(destino_logo, f'pokos-nombre-{color}.svg'),
                 svg_limpio(os.path.join(logos, '1-nombre', f'Pokos-nombre-{color}.svg')))
    escribir(os.path.join(destino_logo, 'pokos-palomita.svg'),
             svg_limpio(os.path.join(logos, '3-palomita', 'Pokos-palomita-color.svg')))
    escribir(os.path.join(RAIZ, 'favicon.svg'),
             svg_limpio(os.path.join(logos, '3-palomita', 'Pokos-palomita-color.svg')))

    # Imagen para compartir en redes (1200 x 630)
    og = Image.new('RGB', (1200, 630), (75, 31, 115))
    logo = Image.open(os.path.join(logos, '2-combinado', 'Pokos-combinado-sobre-morado.png')).convert('RGBA')
    logo.thumbnail((900, 400), Image.LANCZOS)
    og.paste(logo, ((1200 - logo.width) // 2, (630 - logo.height) // 2), logo)
    og.save(os.path.join(IMG, 'pokos-compartir.png'), optimize=True)
    print('listo: assets/img/pokos-compartir.png')

    # Etiquetas finales (8 x 12 cm) en PNG para generar_bolsas.py
    for clave, archivo, ilustracion in SABORES:
        pdf = pymupdf.open(os.path.join(MATERIAL, 'Etiquetas FINAL', 'Por sabor', f'Etiqueta-{archivo}.pdf'))
        pix = pdf[0].get_pixmap(dpi=240)
        ruta = os.path.join(ORIGINAL, 'etiquetas', f'{clave}.png')
        os.makedirs(os.path.dirname(ruta), exist_ok=True)
        pix.save(ruta)
        print('listo:', os.path.relpath(ruta, RAIZ))
        # Ilustración de plastilina de cada sabor
        webp(os.path.join(MATERIAL, 'Ilustraciones', 'Plastilina (recortadas)', f'Ilustracion-{ilustracion}.png'),
             os.path.join(IMG, 'ingredientes', f'{clave}.webp'), 560)

    # Palomita de plastilina para la lluvia de la portada
    webp(os.path.join(MATERIAL, 'Ilustraciones', 'Plastilina (recortadas)', 'Ilustracion-tradicional.png'),
         os.path.join(IMG, 'palomitas', 'palomita.webp'), 200)


if __name__ == '__main__':
    main()
