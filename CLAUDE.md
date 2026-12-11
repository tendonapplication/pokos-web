# pokos (antes POPS & CO) — página web pública

Página web de **pokos** (la marca se llamaba POPS & CO; cambió de nombre en dic 2026). Material de la marca: carpeta «POKOS MATERIAL» del escritorio (manual de logo, logos, etiquetas FINAL, ilustraciones); `herramientas/preparar_pokos.py` lo copia a `assets/` y `herramientas/generar_bolsas.py` dibuja las bolsas. Dominio: **popsandco.com.mx** (DNS en GoDaddy; antes estaba conectado a Canva).
**Proyecto independiente**: no tiene relación con otros proyectos de la carpeta TENDON; no tocar sus carpetas ni repositorios.

Se publica con GitHub Pages (rama `main`, carpeta raíz). El archivo `CNAME` fija el dominio. DNS en GoDaddy: 4 registros A a 185.199.108-111.153 y `www` CNAME a tendonapplication.github.io. **El repositorio es público**: nunca subir contraseñas, llaves ni datos privados.

Responder en español, con explicaciones cortas.

Fuentes: títulos en Fredoka (la del logo), nombres de sabor en Baloo 2 ExtraBold, textos en Inter. Colores del manual: morado uva `#4B1F73`, amarillo mantequilla `#FFC93C`, crema `#FFFBEA`, crema oscuro `#F3DFAE`, dorado `#E3A23B`, café `#5A3418`. Reglas del logo: no estirar, no rotar, una sola palomita por pieza, la palomita siempre a la izquierda del nombre.

## GitHub
- Repositorio público: https://github.com/tendonapplication/pops-and-co-web (rama `main`). Se trabaja desde Windows y desde la Mac.
- Al empezar: `git pull`. Al terminar: commit con mensaje claro y `git push`.
- Toda escritura de archivos desde scripts con `encoding='utf-8', newline='\n'` (ver `.gitattributes`).

- Pie: «Hecho por tendon» con enlace a https://tendon.digital (`.marca-agua` en `index.html` y `css/estilos.css`, logo `assets/img/tendon-blanco.png`). Es solo texto/imagen estática: aquí no va aviso de pago ni código de tendon (repositorio público).
