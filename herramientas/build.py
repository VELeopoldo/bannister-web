#!/usr/bin/env python3
"""Genera las páginas HTML del sitio estático de Bannister.
Uso: python3 build.py <carpeta_salida>
Cabecera y pie se comparten entre todas las páginas."""
import sys, os

OUT = sys.argv[1] if len(sys.argv) > 1 else "../bannister-web"
UP = "https://www.bannister.cl/wp-content/uploads/"

MENU = [("index.html", "Inicio"), ("empresa.html", "Empresa"), ("productos.html", "Productos"),
        ("servicios.html", "Servicios"), ("capacitaciones.html", "Capacitaciones")]

def cabecera(activo, titulo, descripcion):
    items = "".join(
        f'<li><a href="{h}"{" class=\"activo\"" if h == activo else ""}>{t}</a></li>' for h, t in MENU)
    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo}</title>
<meta name="description" content="{descripcion}">
<meta property="og:title" content="{titulo}">
<meta property="og:description" content="{descripcion}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CL">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Semi+Condensed:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/estilos.css">
<link rel="icon" type="image/png" href="assets/img/marca/favicon.png">
<link rel="apple-touch-icon" href="assets/img/marca/apple-touch-icon.png">
</head>
<body>
<div class="barra-sup"><div class="contenedor">
  <a href="tel:+56222099510">+56 2 2209 9510</a>
  <a href="mailto:ventas@bannister.cl">ventas@bannister.cl</a>
  <a href="https://www.linkedin.com/company/bannisterchile/about/" target="_blank" rel="noopener">LinkedIn</a>
</div></div>
<header class="cabecera"><div class="contenedor">
  <a class="logo" href="index.html" aria-label="Bannister, inicio">
    <img src="assets/img/marca/logo-bannister.png" alt="Bannister" width="54" height="55">
  </a>
  <button class="menu-toggle" aria-label="Abrir menú" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <ul class="menu">{items}<li><a class="btn btn-primario" href="contacto.html">Contacto</a></li></ul>
</div></header>
<main>
"""

PIE = """</main>
<footer class="pie"><div class="contenedor">
  <div class="pie-grilla">
    <div>
      <img class="logo-pie" src="assets/img/marca/logo-bannister-blanco.png" alt="Bannister" width="72" height="73">
      <p style="margin-top:14px">Más de 25 años entregando tecnología, servicios y capacitación para el mantenimiento predictivo en Chile.</p>
    </div>
    <div><h4>Sitio</h4><ul>
      <li><a href="empresa.html">Empresa</a></li><li><a href="productos.html">Productos</a></li>
      <li><a href="servicios.html">Servicios</a></li><li><a href="capacitaciones.html">Capacitaciones</a></li>
      <li><a href="contacto.html">Contacto y soporte</a></li></ul></div>
    <div><h4>Productos</h4><ul>
      <li><a href="productos.html#alineamiento-laser">Alineamiento láser</a></li>
      <li><a href="productos.html#monitoreo">Monitoreo de condición</a></li>
      <li><a href="productos.html#ultrasonido">Ultrasonido</a></li>
      <li><a href="productos.html#termografia">Termografía</a></li>
      <li><a href="productos.html#balanceadoras">Balanceadoras</a></li></ul></div>
    <div><h4>Contacto</h4><ul>
      <li>Av. Pedro de Valdivia 1215, Of. 803<br>Providencia, Santiago</li>
      <li><a href="tel:+56222099510">+56 2 2209 9510</a></li>
      <li><a href="mailto:ventas@bannister.cl">ventas@bannister.cl</a></li>
      <li><a href="https://www.linkedin.com/company/bannisterchile/about/" target="_blank" rel="noopener">LinkedIn</a></li></ul></div>
  </div>
  <div class="pie-legal"><span>© <span data-anio>2026</span> Bannister y Cía. Todos los derechos reservados.</span><span>Santiago, Chile</span></div>
</div></footer>
<a class="flotante" href="contacto.html" aria-label="Contáctenos"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v12H7l-3 3z"/></svg></a>
<script src="assets/js/datos-productos.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>
"""

def pagina_cab(titulo, texto, migas):
    return f"""<section class="pagina-cab"><div class="contenedor">
  <div class="migas"><a href="index.html">Inicio</a> / {migas}</div>
  <h1>{titulo}</h1><p>{texto}</p>
</div></section>
"""

CTA = """<section class="seccion"><div class="contenedor"><div class="cta">
  <div><h2>¿Necesita una demostración en su planta?</h2><p>Nuestros especialistas le ayudan a elegir el equipo adecuado.</p></div>
  <a class="btn btn-claro" href="contacto.html?asunto=demo">Agendar demostración</a>
</div></div></section>
"""

MARCAS = ["Pruftechnik", "UE Systems", "RDI Technologies", "Schenck", "Symeo", "ITZAM"]

# ---------------------------------------------------------------- Inicio
INDEX = cabecera("index.html", "Bannister | Tecnología para el mantenimiento predictivo",
    "Representantes exclusivos en Chile de Pruftechnik, UE Systems, RDI, Schenck y más. Equipos, servicios y capacitación en mantenimiento predictivo.") + f"""
<section class="hero"><div class="contenedor">
  <div>
    <span class="etiqueta">Mantenimiento predictivo · Chile</span>
    <h1>Tecnología para que sus máquinas no se detengan</h1>
    <p class="lead">Equipos de alineación láser, análisis de vibraciones, ultrasonido, termografía y balanceo de las marcas líderes del mundo, con servicio técnico y capacitación certificada en Chile.</p>
    <div class="acciones">
      <a class="btn btn-primario" href="productos.html">Ver productos</a>
      <a class="btn btn-borde" href="contacto.html?asunto=cotizacion">Solicitar cotización</a>
    </div>
    <div class="hero-datos">
      <div><strong>+25</strong><span>años de experiencia</span></div>
      <div><strong>9</strong><span>líneas de productos</span></div>
      <div><strong>ISO 18436</strong><span>cursos certificados</span></div>
    </div>
  </div>
  <div class="hero-media">
    <video autoplay muted loop playsinline poster="{UP}2020/04/RDI-SERvice-768x496.jpg">
      <source src="https://www.bannister.cl/wp-content/themes/bannister/video/rdi-min.mp4" type="video/mp4">
    </video>
    <span class="sello">Amplificación de movimiento RDI: véalo, muéstrelo, repárelo</span>
  </div>
</div></section>

<section class="seccion"><div class="contenedor">
  <div class="seccion-cab"><div><span class="etiqueta">Productos</span><h2>Soluciones por aplicación</h2></div>
  <p>Somos representantes exclusivos en Chile de fabricantes líderes en tecnología para el mantenimiento.</p></div>
  <div class="grilla" id="categorias"></div>
</div></section>

<section class="seccion gris"><div class="contenedor">
  <div class="seccion-cab"><div><span class="etiqueta">Destacados</span><h2>Equipos destacados</h2></div>
  <a class="btn btn-borde" href="productos.html">Ver todo el catálogo</a></div>
  <div class="grilla" id="destacados"></div>
</div></section>

<section class="seccion oscura"><div class="contenedor">
  <div class="seccion-cab"><div><span class="etiqueta">Por qué Bannister</span><h2>Más que un proveedor de equipos</h2></div></div>
  <div class="ventajas">
    <div><h3>Representación exclusiva</h3><p>Marcas líderes mundiales con respaldo de fábrica y repuestos originales.</p></div>
    <div><h3>Servicios en terreno</h3><p>Alineación, vibraciones, termografía y ultrasonido realizados por especialistas.</p></div>
    <div><h3>Capacitación certificada</h3><p>Cursos según ISO 18436 en su planta o en nuestras oficinas.</p></div>
    <div><h3>Soporte y calibración</h3><p>Calibración de equipos y soporte técnico local en Santiago.</p></div>
  </div>
</div></section>

<section class="seccion"><div class="contenedor">
  <div class="seccion-cab"><div><span class="etiqueta">Servicios</span><h2>Ingeniería de mantenimiento</h2></div>
  <a class="btn btn-borde" href="servicios.html">Ver servicios</a></div>
  <div class="grilla-3">
    <a class="tarjeta" href="servicios.html#alineamiento-laser"><div class="tarjeta-img cubrir"><img src="{UP}2019/05/AlineacionLaser-768x496.jpg" alt="Alineamiento láser de ejes" loading="lazy" data-respaldo></div><div class="tarjeta-cuerpo"><h3>Alineamiento láser</h3><p>Alineación de ejes y geometría con equipos Pruftechnik.</p><span class="mas">Ver más</span></div></a>
    <a class="tarjeta" href="servicios.html#vibraciones"><div class="tarjeta-img cubrir"><img src="{UP}2019/07/vibraciones-768x496.jpg" alt="Análisis de vibraciones" loading="lazy" data-respaldo></div><div class="tarjeta-cuerpo"><h3>Análisis de vibraciones</h3><p>Diagnóstico de motores, bombas, ventiladores y compresores.</p><span class="mas">Ver más</span></div></a>
    <a class="tarjeta" href="servicios.html#termografia"><div class="tarjeta-img cubrir"><img src="{UP}2019/07/termo-768x496.jpg" alt="Termografía infrarroja" loading="lazy" data-respaldo></div><div class="tarjeta-cuerpo"><h3>Termografía infrarroja</h3><p>Inspección térmica de instalaciones eléctricas y mecánicas.</p><span class="mas">Ver más</span></div></a>
  </div>
</div></section>

<section class="seccion gris"><div class="contenedor">
  <div class="seccion-cab"><div><span class="etiqueta">Marcas</span><h2>Representamos a los líderes</h2></div></div>
  <div class="marcas">{''.join(f'<span>{m}</span>' for m in MARCAS)}</div>
</div></section>
{CTA}""" + PIE

# ---------------------------------------------------------------- Empresa
EMPRESA = cabecera("empresa.html", "Nuestra empresa | Bannister",
    "Bannister: más de 25 años ofreciendo soluciones para el mantenimiento preventivo, predictivo y proactivo en Chile.") + \
    pagina_cab("Nuestra empresa", "Más de 25 años acompañando a la industria chilena en el cuidado de sus activos.", "Empresa") + f"""
<section class="seccion"><div class="contenedor dos-col">
  <div>
    <span class="etiqueta">Quiénes somos</span>
    <h2>Soluciones innovadoras para el mantenimiento</h2>
    <p>Bannister es una empresa con más de 25 años de experiencia, dedicada a ofrecer las mejores y más innovadoras soluciones para el mantenimiento preventivo, predictivo y proactivo de la industria.</p>
    <p>Lo hacemos a través de tres pilares: la venta de equipos de tecnología de punta, servicios de ingeniería en terreno y programas de capacitación certificada.</p>
    <p>Somos representantes exclusivos en Chile de fabricantes líderes a nivel mundial en equipos para el mantenimiento, como Pruftechnik, UE Systems, RDI Technologies, Schenck y Symeo.</p>
  </div>
  <img src="{UP}2020/04/img-bannister-768x420.png" alt="Equipo y equipos Bannister" data-respaldo>
</div></section>

<section class="seccion gris"><div class="contenedor">
  <div class="seccion-cab"><div><span class="etiqueta">Lo que hacemos</span><h2>Tres pilares</h2></div></div>
  <div class="grilla-3">
    <a class="cat-tarjeta" href="productos.html"><span class="num">01</span><h3>Productos</h3><p>Equipos de alineación, vibraciones, ultrasonido, termografía, balanceo y más.</p></a>
    <a class="cat-tarjeta" href="servicios.html"><span class="num">02</span><h3>Servicios</h3><p>Ingeniería de mantenimiento en terreno con especialistas certificados.</p></a>
    <a class="cat-tarjeta" href="capacitaciones.html"><span class="num">03</span><h3>Capacitaciones</h3><p>Cursos certificados según normas ISO, en su planta o en Santiago.</p></a>
  </div>
</div></section>

<section class="seccion"><div class="contenedor">
  <div class="seccion-cab"><div><span class="etiqueta">Marcas</span><h2>Representaciones</h2></div></div>
  <div class="marcas">{''.join(f'<span>{m}</span>' for m in MARCAS)}</div>
</div></section>
{CTA}""" + PIE

# ---------------------------------------------------------------- Productos
PRODUCTOS = cabecera("productos.html", "Productos | Bannister",
    "Catálogo de equipos para mantenimiento predictivo: alineación láser, vibraciones, ultrasonido, termografía, balanceadoras y más.") + \
    pagina_cab("Productos", "Equipos de las marcas líderes para cada etapa del mantenimiento. Filtre por línea o busque por nombre.", "Productos") + """
<section class="seccion"><div class="contenedor">
  <input class="buscador" id="buscador" type="search" placeholder="Buscar equipo, por ejemplo: ROTALIGN, cámara térmica…" aria-label="Buscar equipo">
  <div class="filtros" id="filtros"></div>
  <div class="contador" id="contador"></div>
  <div id="catalogo"></div>
</div></section>
""" + CTA + PIE

# ---------------------------------------------------------------- Ficha
FICHA = cabecera("productos.html", "Producto | Bannister", "Ficha técnica, catálogo y cotización del equipo.") + """
<section class="pagina-cab"><div class="contenedor">
  <div class="migas" id="ficha-migas"><a href="index.html">Inicio</a> / <a href="productos.html">Productos</a></div>
  <h1 id="ficha-titulo">Producto</h1>
</div></section>
<section class="seccion"><div class="contenedor"><div class="ficha" id="ficha"></div></div></section>
<section class="seccion gris"><div class="contenedor">
  <div class="seccion-cab"><div><span class="etiqueta">Misma línea</span><h2>Equipos relacionados</h2></div></div>
  <div class="grilla" id="relacionados"></div>
</div></section>
""" + PIE

# ---------------------------------------------------------------- Servicios
SERV = [
    ("alineamiento-laser", "Alineamiento láser", "2019/05/AlineacionLaser-768x496.jpg",
     "Alineación de ejes de máquinas rotativas con sistemas láser Pruftechnik, reduciendo vibraciones, consumo de energía y fallas prematuras de rodamientos, sellos y acoplamientos.",
     ["Alineación de ejes acoplados", "Corrección de pata coja", "Informe con mediciones antes y después"]),
    ("alineamiento-geometrico", "Alineamiento geométrico", "2019/06/CENTRALIGN-Ultra-RS5-768x496.jpg",
     "Medición de rectitud, planitud, nivelación y paralelismo de bancadas, rodillos, descansos y estructuras con equipos de alta precisión.",
     ["Rectitud y planitud", "Paralelismo de rodillos", "Centrado de descansos y diafragmas"]),
    ("paralign", "Alineamiento geométrico PARALIGN", "2019/07/Paraling-768x496.jpg",
     "Medición de paralelismo de rodillos con dispositivo inercial, sin necesidad de línea de vista, ideal para la industria del papel, acero y plásticos.",
     ["No requiere línea de vista", "Mediciones rápidas en líneas de proceso"]),
    ("amplificacion", "Amplificación de movimiento", "2020/04/RDI-SERvice-768x496.jpg",
     "Mediante video de alta velocidad hacemos visible el movimiento imperceptible de máquinas, cañerías y estructuras, para identificar la causa raíz de las vibraciones.",
     ["Sin contacto con la máquina", "Resultados visuales fáciles de comunicar"]),
    ("ultrasonido", "Inspección ultrasónica pasiva", "2019/07/Ultra-768x496.jpg",
     "Detección de fugas de aire y gases, inspección de trampas de vapor, inspección eléctrica, condición de rodamientos y lubricación por ultrasonido.",
     ["Fugas de aire comprimido y gases", "Trampas de vapor", "Inspección eléctrica", "Lubricación guiada"]),
    ("termografia", "Termografía infrarroja", "2019/07/termo-768x496.jpg",
     "Inspección termográfica de tableros e instalaciones eléctricas, equipos mecánicos y procesos, para detectar puntos calientes antes de que provoquen una falla.",
     ["Tableros e instalaciones eléctricas", "Equipos mecánicos", "Informe con imágenes y recomendaciones"]),
    ("vibraciones", "Análisis de vibraciones", "2019/07/vibraciones-768x496.jpg",
     "Diagnóstico de la condición de maquinaria rotativa: motores, bombas, ventiladores, compresores, decantadores y más.",
     ["Rutas de monitoreo periódico", "Diagnóstico de desbalance, desalineación y rodamientos"]),
    ("vibraciones-avanzado", "Análisis de vibraciones avanzado (ODS)", "2019/07/ODS-768x496.jpg",
     "Análisis de forma de deflexión en operación (ODS) y análisis modal para resolver problemas de resonancia y vibraciones estructurales.",
     ["ODS y análisis modal", "Recomendaciones de modificación estructural"]),
    ("calibraciones", "Calibraciones", "2019/07/calibraciones-768x496.jpg",
     "Gestionamos la calibración de los equipos que vendemos y que requieren calibración de fábrica, para que sus mediciones sigan siendo confiables.",
     ["Equipos Pruftechnik, UE Systems y otros", "Certificado de calibración"]),
]
serv_html = "".join(f"""
<article class="servicio" id="{i}">
  <div class="servicio-img"><img src="{UP}{img}" alt="{t}" loading="lazy" data-respaldo></div>
  <div><h2>{t}</h2><p>{d}</p><ul>{''.join(f'<li>{x}</li>' for x in li)}</ul>
  <a class="btn btn-primario" href="contacto.html?asunto=cotizacion&equipo={t}">Solicitar este servicio</a></div>
</article>""" for i, t, img, d, li in SERV)
SERVICIOS = cabecera("servicios.html", "Servicios | Bannister",
    "Servicios de alineamiento láser, análisis de vibraciones, termografía, ultrasonido, amplificación de movimiento y calibración en Chile.") + \
    pagina_cab("Servicios", "Ingeniería de mantenimiento en terreno, realizada por especialistas con los mejores equipos del mercado.", "Servicios") + \
    f'<section class="seccion"><div class="contenedor">{serv_html}</div></section>' + CTA + PIE

# ---------------------------------------------------------------- Capacitaciones
CURSOS = [
    ("Termografía infrarroja", "2019/05/Termografia-IR-768x496.jpg", "Curso en línea certificado por ITZAM, categorías I y II.", ["ISO 18436-7", "Categoría I y II", "En línea"]),
    ("Análisis de vibraciones", "2019/05/Analisis-de-Vibraciones-768x496.jpg", "Curso en línea certificado por ITZAM, categorías I y II.", ["ISO 18436-2", "Categoría I y II", "En línea"]),
    ("Ultrasonido propagado en aire y estructuras", "2020/01/Ultrasonido-Propagado-en-Aire-768x496.jpg", "Certificación de UE Systems, categorías I y II.", ["ISO 18436-8", "Categoría I y II"]),
    ("Análisis causa raíz", "2019/05/Analisis-de-Causa-raiz-768x496.png", "Metodología de análisis causa raíz de ITZAM para eliminar fallas recurrentes.", ["ITZAM"]),
    ("Mantenimiento centrado en la confiabilidad (RCM)", "2019/05/RCM-768x496.png", "Curso de RCM según las normas SAE JA-1011 y SAE JA-1012.", ["SAE JA-1011", "SAE JA-1012"]),
    ("Mantenimiento productivo total (TPM)", "2019/05/TPM-768x496.png", "Curso de TPM según la metodología del JIPM.", ["JIPM"]),
]
cursos_html = "".join(f"""
<div class="tarjeta"><div class="tarjeta-img cubrir"><img src="{UP}{img}" alt="{t}" loading="lazy" data-respaldo></div>
<div class="tarjeta-cuerpo"><h3>{t}</h3><div>{''.join(f'<span class="norma">{n}</span>' for n in nor)}</div><p>{d}</p>
<a class="btn btn-borde" style="margin-top:16px;align-self:flex-start" href="contacto.html?asunto=curso&curso={t}">Consultar fechas</a></div></div>""" for t, img, d, nor in CURSOS)
CAPAC = cabecera("capacitaciones.html", "Capacitaciones | Bannister",
    "Cursos certificados de termografía, vibraciones y ultrasonido según ISO 18436, además de RCM, TPM y análisis causa raíz.") + \
    pagina_cab("Capacitaciones", "Formación certificada para su equipo de mantenimiento, en su planta, en nuestras oficinas de Santiago o en línea.", "Capacitaciones") + \
    f'<section class="seccion"><div class="contenedor"><div class="grilla-3">{cursos_html}</div></div></section>' + CTA + PIE

# ---------------------------------------------------------------- Contacto
CONTACTO = cabecera("contacto.html", "Contacto | Bannister",
    "Contáctenos para cotizaciones, demostraciones de equipos, soporte técnico y capacitaciones. Providencia, Santiago.") + \
    pagina_cab("Contacto y soporte", "Cotizaciones, demostraciones, soporte técnico o capacitación: complete el formulario y le responderemos a la brevedad.", "Contacto") + """
<section class="seccion"><div class="contenedor dos-col" style="align-items:start">
  <form class="formulario" id="form-contacto">
    <div class="campo"><label for="nombre">Nombre completo</label><input id="nombre" name="nombre" required autocomplete="name"></div>
    <div class="campo"><label for="empresa">Empresa</label><input id="empresa" name="empresa" required autocomplete="organization"></div>
    <div class="campo"><label for="telefono">Teléfono</label><input id="telefono" name="telefono" type="tel" autocomplete="tel"></div>
    <div class="campo"><label for="correo">Correo</label><input id="correo" name="correo" type="email" required autocomplete="email"></div>
    <div class="campo ancho"><label for="asunto">Asunto</label><select id="asunto" name="asunto">
      <option>Solicitud de cotización</option><option>Agendar demostración de equipo</option>
      <option>Soporte técnico</option><option>Consulta por capacitación</option><option>Otra consulta</option></select></div>
    <div class="campo ancho"><label for="mensaje">Mensaje</label><textarea id="mensaje" name="mensaje" required></textarea></div>
    <div class="campo ancho"><button class="btn btn-primario" type="submit">Enviar mensaje</button></div>
  </form>
  <div class="datos-contacto">
    <div><strong>Dirección</strong>Av. Pedro de Valdivia 1215, Of. 803<br>Providencia, Santiago</div>
    <div><strong>Teléfono</strong><a href="tel:+56222099510">+56 2 2209 9510</a></div>
    <div><strong>Correo</strong><a href="mailto:ventas@bannister.cl">ventas@bannister.cl</a></div>
    <iframe class="mapa" title="Mapa de la oficina" loading="lazy" src="https://www.google.com/maps?q=Av.+Pedro+de+Valdivia+1215,+Providencia,+Santiago&output=embed"></iframe>
  </div>
</div></section>
""" + PIE

PAGINAS = {"index.html": INDEX, "empresa.html": EMPRESA, "productos.html": PRODUCTOS, "producto.html": FICHA,
           "servicios.html": SERVICIOS, "capacitaciones.html": CAPAC, "contacto.html": CONTACTO}
for nombre, html in PAGINAS.items():
    with open(os.path.join(OUT, nombre), "w", encoding="utf-8") as f:
        f.write(html)
print("Generadas:", ", ".join(PAGINAS))
