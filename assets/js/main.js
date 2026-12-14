/* BANNISTER — funciones del sitio */
(function () {
  // Menú móvil
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.querySelector(".menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var abierto = menu.classList.toggle("abierto");
      toggle.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
  }

  // Año en el pie de página
  document.querySelectorAll("[data-anio]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  var ICONO_FOTO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M21 17l-5-5-8 7"/></svg>';
  var SIN_FOTO = '<div class="sin-foto">' + ICONO_FOTO + '<span>Foto próximamente</span></div>';
  window.BANNISTER_SIN_FOTO = SIN_FOTO;

  // Si una imagen no carga, se muestra el recuadro "Foto próximamente"
  document.addEventListener("error", function (e) {
    var img = e.target;
    if (img.tagName === "IMG" && img.dataset.respaldo !== undefined) {
      img.outerHTML = SIN_FOTO;
    }
  }, true);

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function logoMarca(c, clase) { return c.logo ? '<img class="' + clase + '" src="' + esc(c.logo) + '" alt="' + esc(c.marca || c.nombre) + '">' : ''; }
  function cat(id) { return (window.CATEGORIAS || []).find(function (c) { return c.id === id; }) || { nombre: "", marca: "" }; }

  function tarjetaProducto(p) {
    var c = cat(p.cat);
    var foto = p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.nombre) + '" loading="lazy" data-respaldo>' : SIN_FOTO;
    return '<a class="tarjeta" href="producto.html?p=' + encodeURIComponent(p.slug) + '">' +
      '<div class="tarjeta-img">' + foto + '</div>' +
      '<div class="tarjeta-cuerpo"><div class="marca">' + (c.logo ? logoMarca(c, "logo-marca-mini") : esc(c.marca || c.nombre)) + (p.nuevo ? ' <span class="nuevo">Nuevo</span>' : '') + '</div>' +
      '<h3>' + esc(p.nombre) + '</h3><p>' + esc(p.desc) + '</p><span class="mas">Ver equipo</span></div></a>';
  }
  window.BANNISTER_TARJETA = tarjetaProducto;

  // Portada: productos destacados
  var dest = document.getElementById("destacados");
  if (dest && window.PRODUCTOS) {
    dest.innerHTML = PRODUCTOS.filter(function (p) { return p.destacado; }).slice(0, 8).map(tarjetaProducto).join("");
  }

  // Portada y productos: tarjetas de categoría
  var cats = document.getElementById("categorias");
  if (cats && window.CATEGORIAS) {
    cats.innerHTML = CATEGORIAS.map(function (c, i) {
      var n = PRODUCTOS.filter(function (p) { return p.cat === c.id && !p.serie; }).length;
      return '<a class="cat-tarjeta" href="productos.html#' + c.id + '"><span class="num">' + String(i + 1).padStart(2, "0") + '</span>' +
        '<h3>' + esc(c.nombre) + '</h3><p>' + esc(c.resumen) + '</p><span class="marca">' + (c.logo ? logoMarca(c, "logo-marca-mini") + ' ' : esc(c.marca ? c.marca + " · " : "")) + n + ' equipos</span></a>';
    }).join("");
  }

  // Página general de una línea: chips con los equipos de cada subsección
  document.querySelectorAll("[data-productos-sub]").forEach(function (el) {
    var subs = el.dataset.productosSub.split(",");
    var lista = (window.PRODUCTOS || []).filter(function (p) { return subs.indexOf(p.sub) !== -1 && !p.serie; });
    if (!lista.length) { el.remove(); return; }
    el.innerHTML = '<strong>Equipos disponibles:</strong> ' + lista.map(function (p) {
      return '<a href="producto.html?p=' + encodeURIComponent(p.slug) + '">' + esc(p.nombre) + '</a>';
    }).join("");
  });

  // Página de productos: catálogo con filtros y buscador
  var catalogo = document.getElementById("catalogo");
  if (catalogo && window.PRODUCTOS) {
    var filtros = document.getElementById("filtros");
    var buscador = document.getElementById("buscador");
    var contador = document.getElementById("contador");
    var actual = (location.hash || "").replace("#", "") || "todos";

    filtros.innerHTML = '<button class="filtro" data-cat="todos">Todos</button>' +
      CATEGORIAS.map(function (c) { return '<button class="filtro" data-cat="' + c.id + '">' + esc(c.nombre) + '</button>'; }).join("");

    function pintar() {
      var q = (buscador.value || "").toLowerCase().trim();
      filtros.querySelectorAll(".filtro").forEach(function (b) { b.classList.toggle("activo", b.dataset.cat === actual); });
      var total = 0;
      var html = CATEGORIAS.filter(function (c) { return actual === "todos" || c.id === actual; }).map(function (c) {
        var lista = PRODUCTOS.filter(function (p) {
          return p.cat === c.id && !p.serie && (!q || (p.nombre + " " + p.desc + " " + c.nombre + " " + c.marca).toLowerCase().indexOf(q) !== -1);
        });
        total += lista.length;
        if (!lista.length && q) return "";
        return '<section class="grupo-cat" id="g-' + c.id + '"><h2>' + esc(c.nombre) + (c.logo ? ' ' + logoMarca(c, "logo-marca-grupo") : (c.marca ? ' <small>' + esc(c.marca) + '</small>' : '')) + '</h2>' +
          (c.pagina && !q ? '<div class="grilla cat-pagina"><a class="tarjeta" href="' + esc(c.pagina) + '">' +
            '<div class="tarjeta-img cubrir">' + (c.paginaImg ? '<img src="' + esc(c.paginaImg) + '" alt="' + esc(c.paginaTexto || c.nombre) + '" loading="lazy" data-respaldo>' : SIN_FOTO) + '</div>' +
            '<div class="tarjeta-cuerpo"><div class="marca">' + (c.logo ? logoMarca(c, "logo-marca-mini") : esc(c.marca || c.nombre)) + '</div>' +
            '<h3>' + esc(c.paginaTexto || c.nombre) + '</h3><p>' + esc(c.paginaDesc || "") + '</p><span class="mas">Ver guía</span></div></a></div>' : '') +
          (lista.length ? '' : '<p class="aviso">Muy pronto publicaremos los equipos de esta línea. Escríbanos y le asesoramos.</p>') +
          (lista.some(function (p) { return !p.sub; }) ? '<div class="grilla">' + lista.filter(function (p) { return !p.sub; }).map(tarjetaProducto).join("") + '</div>' : '') +
          (c.subsecciones || []).map(function (sc) {
            var sl = lista.filter(function (p) { return p.sub === sc.id; });
            return sl.length ? '<h3 class="subgrupo" id="' + c.id + '-' + sc.id + '">' + esc(sc.nombre) + (c.logo ? ' ' + logoMarca(c, "logo-marca-grupo") : '') + '</h3><div class="grilla">' + sl.map(tarjetaProducto).join("") + '</div>' : '';
          }).join("") + '</section>';
      }).join("");
      catalogo.innerHTML = html || '<p class="aviso">No encontramos equipos con esa búsqueda. Escríbanos y le ayudamos a encontrar la solución adecuada.</p>';
      contador.textContent = total + (total === 1 ? " equipo" : " equipos");
    }
    filtros.addEventListener("click", function (e) {
      var b = e.target.closest(".filtro"); if (!b) return;
      actual = b.dataset.cat;
      history.replaceState(null, "", actual === "todos" ? "productos.html" : "#" + actual);
      pintar();
    });
    buscador.addEventListener("input", pintar);
    window.addEventListener("hashchange", function () { actual = location.hash.replace("#", "") || "todos"; pintar(); });
    pintar();
  }

  // Ficha de producto
  var ficha = document.getElementById("ficha");
  if (ficha && window.PRODUCTOS) {
    var slug = new URLSearchParams(location.search).get("p");
    var p = PRODUCTOS.find(function (x) { return x.slug === slug || (x.alias || []).indexOf(slug) !== -1; });
    if (!p) {
      ficha.innerHTML = '<p class="aviso">No encontramos este equipo. <a href="productos.html">Volver al catálogo</a></p>';
    } else {
    var c = cat(p.cat);
    document.title = p.nombre + " | Bannister";
    document.getElementById("ficha-titulo").textContent = p.nombre;
    document.getElementById("ficha-migas").innerHTML = '<a href="index.html">Inicio</a> / <a href="productos.html">Productos</a> / <a href="productos.html#' + c.id + '">' + esc(c.nombre) + '</a>';
    var padre = p.serie ? PRODUCTOS.find(function (x) { return x.slug === p.serie; }) : null;
    if (padre) document.getElementById("ficha-migas").innerHTML += ' / <a href="producto.html?p=' + encodeURIComponent(padre.slug) + '">' + esc(padre.nombre) + '</a>';
    var hijos = PRODUCTOS.filter(function (x) { return x.serie === p.slug; });
    var docs = (p.docs || []).length
      ? '<ul class="docs">' + p.docs.map(function (d) { return '<li><a href="' + esc(d.url) + '" target="_blank" rel="noopener"><span class="pdf">PDF</span>' + esc(d.nombre) + '</a></li>'; }).join("") + '</ul>'
      : '<p class="aviso">El catálogo y el manual de este equipo estarán disponibles pronto. Solicítelos y se los enviamos.</p>';
    var fotos = [p.img].concat(p.galeria || []).filter(Boolean);
    var galeria = fotos.length > 1
      ? '<div class="miniaturas">' + fotos.map(function (f, i) { return '<button type="button" class="mini' + (i === 0 ? ' activa' : '') + '" data-src="' + esc(f) + '" aria-label="Ver foto ' + (i + 1) + '"><img src="' + esc(f) + '" alt="" data-respaldo></button>'; }).join("") + '</div>'
      : '';
    var carac = (p.caracteristicas || []).length
      ? '<h3>' + esc(p.caracTitulo || "Características principales") + '</h3><ul class="lista-check">' + p.caracteristicas.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : '';
    var tablaModelos = (p.specsColumnas && (p.specs || []).length)
        ? '<h2 id="datos-tecnicos">Datos técnicos por modelo</h2><div class="tabla-scroll"><table class="specs specs-comparativa"><thead><tr><th>Especificación</th>' + p.specsColumnas.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join("") + '</tr></thead><tbody>' +
          p.specs.map(function (r) { var v = r.slice(1), igual = v.every(function (x) { return x === v[0]; }); return '<tr><th scope="row">' + esc(r[0]) + '</th>' + (igual ? '<td class="todos" colspan="' + v.length + '">' + esc(v[0]) + '</td>' : v.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join("")) + '</tr>'; }).join("") + '</tbody></table></div>' : '';
    var specs = tablaModelos
      ? '<h3>Datos técnicos</h3><p><a class="btn btn-borde" href="#datos-tecnicos">Ver tabla comparativa de los ' + p.specsColumnas.length + ' modelos</a></p>'
      : (p.specs || []).length
      ? '<h3>Datos técnicos</h3><table class="specs">' + p.specs.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join("") + '</table>' : '';
    var incluye = (p.incluye || []).length
      ? '<h3>Contenido de la caja</h3><ul class="lista-check">' + p.incluye.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : '';
    var paquetes = (p.paquetes || []).length
      ? '<h3>Paquetes de funciones</h3><div class="paquetes">' + p.paquetes.map(function (k) { return '<div class="paquete"><strong>' + esc(k.nombre) + '</strong><ul>' + k.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div>'; }).join("") + '</div>' : '';
    ficha.innerHTML =
      '<div><div class="ficha-img">' + (p.img ? '<img id="foto-principal" src="' + esc(p.img) + '" alt="' + esc(p.nombre) + '" data-respaldo>' : SIN_FOTO) + '</div>' + galeria + '</div>' +
      '<div>' + logoMarca(c, "logo-marca-ficha") + '<div class="marca">' + esc(c.marca && !c.logo ? c.marca + " · " : "") + esc(c.nombre) + (p.nuevo ? ' <span class="nuevo">Nuevo</span>' : '') + '</div><h2>' + esc(p.nombre) + '</h2>' +
      '<p class="desc">' + esc(p.desc) + '</p>' + (p.texto || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join("") + carac + paquetes + specs + incluye + (p.sinCatalogo ? '' : '<h3>Catálogos y manuales</h3>' + docs) +
      '<div style="display:flex;gap:12px;flex-wrap:wrap">' + (p.sinCotizacion ? '' : '<a class="btn btn-primario" href="contacto.html?asunto=cotizacion&equipo=' + encodeURIComponent(p.nombre) + '">Solicitar cotización</a>') +
      '<a class="btn btn-borde" href="contacto.html?asunto=demo&equipo=' + encodeURIComponent(p.nombre) + '">Agendar demostración</a></div></div>';
    var cajaVideos = document.getElementById("ficha-videos");
    if (cajaVideos && tablaModelos) cajaVideos.innerHTML = tablaModelos;
    if (cajaVideos && hijos.length) {
      cajaVideos.innerHTML += '<h2>Modelos de la ' + esc(p.nombre) + '</h2><div class="grilla">' + hijos.map(tarjetaProducto).join("") + '</div>';
    }
    if (cajaVideos && (p.videos || []).length) {
      cajaVideos.innerHTML += '<h2>' + esc(p.videosTitulo || "Videos") + '</h2><div class="videos">' + p.videos.map(function (v) {
        var medio = v.youtube
          ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.youtube) + '" title="' + esc(v.titulo) + '" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>'
          : v.src
          ? '<video src="' + esc(v.src) + '"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + (v.bucle ? ' autoplay muted loop playsinline' : ' controls preload="none" playsinline') + '></video>'
          : '';
        return '<article class="video' + (v.src || v.youtube ? '' : ' sin-video') + '">' + medio + '<div class="video-cuerpo"><h3>' + esc(v.titulo) + '</h3><p>' + esc(v.texto || "") + '</p></div></article>';
      }).join("") + '</div>';
    }
    ficha.addEventListener("click", function (e) {
      var b = e.target.closest(".mini"); if (!b) return;
      var f = document.getElementById("foto-principal"); if (f) f.src = b.dataset.src;
      ficha.querySelectorAll(".mini").forEach(function (m) { m.classList.toggle("activa", m === b); });
    });

    var rel = document.getElementById("relacionados");
    if (rel) rel.innerHTML = PRODUCTOS.filter(function (x) { return x.cat === p.cat && x.slug !== p.slug && !x.serie; }).slice(0, 4).map(tarjetaProducto).join("");

    }
  }

  // Formulario de contacto: abre el correo del visitante con el mensaje listo
  var form = document.getElementById("form-contacto");
  if (form) {
    var params = new URLSearchParams(location.search);
    var mapa = { cotizacion: "Solicitud de cotización", demo: "Agendar demostración de equipo", soporte: "Soporte técnico", servicio: "Solicitud de servicio", curso: "Consulta por capacitación" };
    if (params.get("asunto") && mapa[params.get("asunto")]) form.asunto.value = mapa[params.get("asunto")];
    if (params.get("equipo")) form.mensaje.value = "Equipo: " + params.get("equipo") + "\n\n";
    if (params.get("curso")) form.mensaje.value = "Curso: " + params.get("curso") + "\n\n";
    if (params.get("servicio")) form.mensaje.value = "Servicio: " + params.get("servicio") + "\n\n";
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var cuerpo = "Nombre: " + form.nombre.value + "\nEmpresa: " + form.empresa.value + "\nTeléfono: " + form.telefono.value +
        "\nCorreo: " + form.correo.value + "\n\n" + form.mensaje.value;
      var esCurso = form.asunto.value === "Consulta por capacitación";
      var esSoporte = form.asunto.value === "Soporte técnico" || form.asunto.value === "Solicitud de servicio";
      location.href = "mailto:" + (esCurso ? "cursos@bannister.cl" : esSoporte ? "soporte@bannister.cl" : "ventas@bannister.cl") + "?" + (esCurso ? "cc=soporte@bannister.cl&" : "") + "subject=" + encodeURIComponent(form.asunto.value + " — " + form.empresa.value) + "&body=" + encodeURIComponent(cuerpo);
    });
  }

  /* Carrusel de la portada */
  var car = document.querySelector(".carrusel");
  if (car) {
    var items = car.querySelectorAll(".carrusel-item"), puntos = car.querySelector(".carrusel-puntos"), actual = 0, timer = null;
    var quieto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    items.forEach(function (it, i) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Ir a la diapositiva " + (i + 1));
      b.addEventListener("click", function () { ir(i); reiniciar(); }); puntos.appendChild(b);
    });
    function ir(n) {
      actual = (n + items.length) % items.length;
      items.forEach(function (it, i) { it.classList.toggle("activo", i === actual); it.setAttribute("aria-hidden", i === actual ? "false" : "true"); it.tabIndex = i === actual ? 0 : -1; });
      puntos.querySelectorAll("button").forEach(function (b, i) { b.classList.toggle("activo", i === actual); });
    }
    function reiniciar() { clearInterval(timer); if (!quieto) timer = setInterval(function () { ir(actual + 1); }, 5000); }
    car.querySelector(".prev").addEventListener("click", function () { ir(actual - 1); reiniciar(); });
    car.querySelector(".next").addEventListener("click", function () { ir(actual + 1); reiniciar(); });
    car.addEventListener("mouseenter", function () { clearInterval(timer); });
    car.addEventListener("mouseleave", reiniciar);
    ir(0); reiniciar();
  }
})();
