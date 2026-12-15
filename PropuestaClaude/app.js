/* =========================================================
   app.js · Se carga en TODAS las páginas.
   1. Datos de los libros
   2. Carrito (se guarda en el navegador y se comparte entre páginas)
   3. Menú, carrito lateral y pie de página (se escriben aquí para no repetirlos)
   4. Catálogo y filtros
   5. Detalles: estado "Abierto ahora", lomos decorativos, formularios
   ========================================================= */

/* ===== 1. Datos (añade o cambia los libros que quieras) ===== */
const libros = [
  {id:1, titulo:"La casa de los faroles",       autor:"Inés Valdés",  genero:"Novela",   precio:18.90, color:"#8C2F39"},
  {id:2, titulo:"El invierno de las gaviotas",  autor:"Pablo Ferrer", genero:"Novela",   precio:16.50, color:"#2F5D8C"},
  {id:3, titulo:"Mapas para perderse",          autor:"Elena Roca",   genero:"Ensayo",   precio:21.00, color:"#5E4B8B"},
  {id:4, titulo:"Breve historia del pan",       autor:"Hugo Marín",   genero:"Ensayo",   precio:19.50, color:"#A8641E"},
  {id:5, titulo:"Nube y el zorro",              autor:"Carla Nieto",  genero:"Infantil", precio:14.00, color:"#2E7D6B"},
  {id:6, titulo:"El dragón que no sabía rugir", autor:"Tomás Gil",    genero:"Infantil", precio:12.95, color:"#C2541B"},
  {id:7, titulo:"Ciudad en minúsculas",         autor:"Noa Ibáñez",   genero:"Cómic",    precio:22.00, color:"#3A3F4B"},
  {id:8, titulo:"Verano en la azotea",          autor:"Raúl Pastor",  genero:"Cómic",    precio:17.80, color:"#8A6D1D"}
];

const $ = id => document.getElementById(id);
const euros = n => n.toFixed(2).replace(".", ",") + " €";

/* ===== 2. Carrito ===== */
let carrito = JSON.parse(localStorage.getItem("carritoLomo") || "{}"); // {idLibro: cantidad}

function guardar(){ localStorage.setItem("carritoLomo", JSON.stringify(carrito)); pintarCarrito(); }

function avisar(texto, ms){
  $("avisoTexto").textContent = texto;
  bootstrap.Toast.getOrCreateInstance($("aviso"), {delay: ms || 1800}).show();
}
function anadir(id){
  carrito[id] = (carrito[id] || 0) + 1;
  guardar();
  avisar("«" + libros.find(x => x.id === id).titulo + "» añadido al carrito");
}
function cambiar(id, delta){
  carrito[id] = (carrito[id] || 0) + delta;
  if (carrito[id] <= 0) delete carrito[id];
  guardar();
}
function vaciar(){ carrito = {}; guardar(); }

function pintarCarrito(){
  let total = 0, unidades = 0, html = "";
  Object.keys(carrito).forEach(id => {
    const l = libros.find(x => x.id == id), q = carrito[id];
    total += l.precio * q; unidades += q;
    html += `<div class="d-flex align-items-center gap-3 mb-3">
      <div style="width:36px;height:52px;background:${l.color};border-radius:2px;flex:none"></div>
      <div class="flex-grow-1"><div class="fw-bold">${l.titulo}</div><small>${euros(l.precio)}</small></div>
      <div class="btn-group btn-group-sm">
        <button class="btn btn-outline-dark" onclick="cambiar(${l.id},-1)" aria-label="Quitar uno">−</button>
        <span class="btn btn-light disabled">${q}</span>
        <button class="btn btn-outline-dark" onclick="cambiar(${l.id},1)" aria-label="Añadir uno">+</button>
      </div></div>`;
  });
  if (!html) html = "<p>Tu carrito está vacío. Añade un libro del catálogo.</p>";
  // Se rellenan todos los sitios donde aparece el carrito (panel lateral y página carrito)
  document.querySelectorAll(".lineas-carrito").forEach(el => el.innerHTML = html);
  document.querySelectorAll(".total-carrito").forEach(el => el.textContent = euros(total));
  document.querySelectorAll(".contador-carrito").forEach(el => el.textContent = unidades);
}

/* ===== 3. Menú, carrito lateral y pie (iguales en todas las páginas) ===== */
const menu = [["index.html","Inicio"],["libros.html","Libros"],["eventos.html","Eventos"],["visita.html","Visítanos"]];

function pintarLayout(){
  const actual = location.pathname.split("/").pop() || "index.html";
  const enlaces = menu.map(([url, texto]) =>
    `<li class="nav-item"><a class="nav-link ${url === actual ? "active" : ""}" href="${url}">${texto}</a></li>`).join("");

  $("cabecera").innerHTML = `
  <nav class="navbar navbar-expand-lg sticky-top" data-bs-theme="dark">
    <div class="container">
      <a class="navbar-brand titulo fs-4" href="index.html">Lomo</a>
      <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Abrir menú">
        <span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav me-auto">${enlaces}</ul>
        <span class="estado-abierto estado me-3 d-none d-lg-inline"></span>
        <button class="btn btn-mostaza" data-bs-toggle="offcanvas" data-bs-target="#carrito">
          Carrito <span class="contador-carrito badge text-bg-dark">0</span></button>
      </div>
    </div>
  </nav>

  <div class="offcanvas offcanvas-end" tabindex="-1" id="carrito" aria-labelledby="tituloCarrito">
    <div class="offcanvas-header">
      <h5 class="offcanvas-title titulo" id="tituloCarrito">Tu carrito</h5>
      <button class="btn-close" data-bs-dismiss="offcanvas" aria-label="Cerrar"></button>
    </div>
    <div class="offcanvas-body d-flex flex-column">
      <div class="lineas-carrito flex-grow-1"></div>
      <div class="border-top pt-3">
        <div class="d-flex justify-content-between fs-5 mb-3"><span>Total</span><strong class="total-carrito">0,00 €</strong></div>
        <a class="btn btn-mostaza w-100" href="carrito.html">Ir a reservar</a>
        <button class="btn btn-link w-100 mt-1" onclick="vaciar()">Vaciar carrito</button>
      </div>
    </div>
  </div>

  <div class="toast-container position-fixed bottom-0 start-0 p-3" style="z-index:1100">
    <div id="aviso" class="toast text-bg-dark" role="status"><div class="toast-body" id="avisoTexto"></div></div>
  </div>`;

  $("pie").innerHTML = `
  <footer class="pt-4">
    <div class="container pb-3 d-flex flex-wrap justify-content-between gap-2">
      <span class="titulo fs-5">Lomo</span>
      <span>${menu.map(([u, t]) => `<a href="${u}" class="me-3">${t}</a>`).join("")}</span>
      <small>© 2026 Lomo · Plantilla de práctica</small>
    </div>
    <div class="estante mt-0 px-3" id="estante-pie" aria-hidden="true" style="border:0"></div>
  </footer>`;
}

/* ===== 4. Catálogo y filtros ===== */
function tarjeta(l){
  return `<div class="col-6 col-md-4 col-lg-3"><article class="libro pb-3">
    <div class="tapa" style="background:${l.color}">${l.titulo}</div>
    <div class="px-3 pt-3">
      <h3 class="fs-6 mb-0">${l.titulo}</h3><small>${l.autor} · ${l.genero}</small>
      <div class="d-flex justify-content-between align-items-center mt-2">
        <span class="precio">${euros(l.precio)}</span>
        <button class="btn btn-sm btn-mostaza" onclick="anadir(${l.id})">Añadir</button>
      </div></div></article></div>`;
}

function pintarCatalogo(){
  const genero = document.querySelector("#filtros .activo").dataset.genero;
  const texto = $("buscador").value.trim().toLowerCase();
  const lista = libros.filter(l =>
    (genero === "todos" || l.genero === genero) &&
    (l.titulo + " " + l.autor).toLowerCase().includes(texto));
  $("catalogo").innerHTML = lista.map(tarjeta).join("") ||
    "<p>No hay libros con esa búsqueda. Prueba con otro título o autor.</p>";
}

/* ===== 5. Detalles ===== */
function pintarLomos(id, n, altoMax){
  const colores = libros.map(l => l.color).concat(["#E3A82B", "#F2EFE4", "#6B8F71"]);
  let h = "";
  for (let i = 0; i < n; i++){
    h += `<div class="lomo" style="height:${40 + (i * 37 % altoMax)}px;background:${colores[(i * 5) % colores.length]}"></div>`;
  }
  $(id).innerHTML = h;
}

function pintarEstado(){
  const d = new Date(), dia = d.getDay(), hora = d.getHours() + d.getMinutes() / 60;
  let abierto = false;
  if (dia >= 1 && dia <= 5) abierto = hora >= 9 && hora < 20;
  if (dia === 6)            abierto = hora >= 10 && hora < 14;
  document.querySelectorAll(".estado-abierto").forEach(el => {
    el.textContent = abierto ? "Abierto ahora" : "Cerrado ahora";
    el.classList.toggle("cerrado", !abierto);
  });
}

/* ===== Arranque: cada bloque solo se ejecuta si esa página tiene el elemento ===== */
pintarLayout();
pintarCarrito();
pintarEstado();
setInterval(pintarEstado, 60000);
pintarLomos("estante-pie", 40, 30);

if ($("estante")) pintarLomos("estante", 28, 110);                 // portada de inicio

if ($("destacados")) $("destacados").innerHTML = libros.slice(0, 4).map(tarjeta).join("");  // inicio

if ($("catalogo")){                                                // página libros
  pintarCatalogo();
  $("buscador").addEventListener("input", pintarCatalogo);
  $("filtros").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll("#filtros .btn").forEach(x => x.classList.remove("activo"));
    b.classList.add("activo");
    pintarCatalogo();
  });
}

if ($("enviarPedido")){                                            // página visita
  $("enviarPedido").onclick = () => avisar("Pedido enviado. Te escribiremos por email.", 3000);
}

if ($("formReserva")){                                             // página carrito
  $("formReserva").addEventListener("submit", e => {
    e.preventDefault();
    if (!Object.keys(carrito).length){ avisar("Añade al menos un libro antes de reservar.", 3000); return; }
    if (!e.target.checkValidity()){ e.target.classList.add("was-validated"); return; }
    vaciar();
    e.target.reset(); e.target.classList.remove("was-validated");
    $("confirmacion").classList.remove("d-none");
  });
}
