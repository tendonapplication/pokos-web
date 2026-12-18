# pokos — página web

Sitio web de pokos, antes POPS & CO (palomitas, Delicias, Chihuahua) para el dominio **popsandco.com.mx**.

Página estática: no necesita instalar nada ni compilar.

## Archivos
- `index.html`: todo el contenido (textos, sabores, secciones).
- `css/estilos.css`: diseño y colores (morado uva `#4B1F73`, amarillo `#FFC93C`, crema `#FFFBEA`).
- `js/main.js`: menú del celular, animaciones y formulario → WhatsApp
  (el número está en la constante `WHATSAPP`).
- `assets/img/logo/`: logos de pokos en SVG (combinado, nombre solo y palomita).
- `assets/img/ingredientes/`: ilustraciones de plastilina de cada sabor.
- `assets/img/fotos/`: fotos de palomitas de Pexels (uso comercial libre): portada 35793292, blancas 806880, mantequilla 6981622.
- `assets/img/bolsas/`: bolsas de celofán con la etiqueta de cada sabor (generadas).
- `assets/original/etiquetas/`: etiquetas FINAL de pokos (de los PDF por sabor).
- `herramientas/preparar_pokos.py`: copia logos, etiquetas e ilustraciones desde «POKOS MATERIAL» del escritorio (requiere `pip install pillow pymupdf`).
- `herramientas/generar_bolsas.py`: vuelve a dibujar las bolsas si cambia una etiqueta.
  Correr primero `preparar_pokos.py` y luego `python herramientas/generar_bolsas.py` (requiere `pip install pillow numpy`).

## Verla en la computadora
Dentro de esta carpeta:

```
python -m http.server 8090
```

y abrir http://127.0.0.1:8090 (en Mac usar `python3`).
