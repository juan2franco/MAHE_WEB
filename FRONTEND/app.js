const API_URL = "http://127.0.0.1:8000";

const paginaInicio = document.getElementById("pagina-inicio");
const paginaInterior = document.getElementById("pagina-interior");
const btnEntrar = document.getElementById("btn-entrar");
const btnInicio = document.getElementById("btn-inicio");
const espiralFx = document.getElementById("espiral-fx");
const apiStatusEl = document.getElementById("api-status");
const navButtons = document.querySelectorAll(".nav-sec");
const paneles = document.querySelectorAll(".sec-panel");
const gridProductosEl = document.getElementById("grid-productos");
const gridMasPedidosEl = document.getElementById("grid-mas-pedidos");
const gridRecomendadosEl = document.getElementById("grid-recomendados");
const bannerMasPedidosEl = document.getElementById("banner-mas-pedidos");
const bannerRecomendadosEl = document.getElementById("banner-recomendados");
const vistaDestacadosEl = document.getElementById("vista-destacados");
const vistaCatalogoEl = document.getElementById("vista-catalogo");
const btnVerCatalogoEl = document.getElementById("btn-ver-catalogo");
const btnVolverDestacadosEl = document.getElementById("btn-volver-destacados");
const botonesCategoria = document.querySelectorAll(".btn-cat");
const barraSubseleccionEl = document.getElementById("barra-subseleccion");
const contadorResultadosEl = document.getElementById("contador-resultados");
const contadorTopEl = document.getElementById("contador-top");
const tituloCategoriaActivaEl = document.getElementById("titulo-categoria-activa");
const btnToggleMenuEl = document.getElementById("btn-toggle-menu");
const megaMenuEl = document.getElementById("mega-menu-categorias");
const botonesMenuCat = document.querySelectorAll(".btn-menu-cat");
const formAsesoriaEl = document.getElementById("form-asesoria");
const asesoriaFeedbackEl = document.getElementById("asesoria-feedback");

// Modal de detalle
const modalProductoEl = document.getElementById("modal-producto");
const modalCajaEl = document.getElementById("modal-producto-caja");
const modalImgEl = document.getElementById("modal-img");
const modalSubtituloEl = document.getElementById("modal-subtitulo");
const modalTituloEl = document.getElementById("modal-titulo");
const modalPrecioEl = document.getElementById("modal-precio");
const modalIncluyeEl = document.getElementById("modal-incluye");
const modalArchivoInfoEl = document.getElementById("modal-archivo-info");
const btnCerrarModalEl = document.getElementById("btn-cerrar-modal");
const btnModalSeguirEl = document.getElementById("btn-modal-seguir");
const btnModalAsesoriaEl = document.getElementById("btn-modal-asesoria");

// ============================================================================
// SOLO CAMBIA LOS VALORES DE `ajuste: { x: 0, y: 0, escala: 1 }` EN CADA ITEM
// x     -> izquierda (-) / derecha (+) en px
// y     -> arriba (-) / abajo (+) en px
// escala -> tamaño (1 = normal, 1.2 = más grande, 0.85 = más chico)
// ============================================================================
const CATALOGO_MAHE = [
  // Empaques — Rosas
  { archivo: "empaque_1_rosas.png", titulo: "1 Rosa", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 18000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -50, escala: 1.2 } },
  { archivo: "empaque_3_rosas.png", titulo: "3 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 37000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1.2 } },
  { archivo: "empaque_7_rosas.png", titulo: "7 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 80000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -30, escala: 1.2 } },
  { archivo: "empaque_12_rosas.png", titulo: "12 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 125000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -20, escala: 1.1 } },
  { archivo: "empaque_18_rosas.png", titulo: "18 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 165000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -40, escala: 1.3 } },
  { archivo: "empaque_24_rosas.png", titulo: "24 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 220000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1 } },
  { archivo: "empaque_30_rosas.png", titulo: "30 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 265000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -30, escala: 1.3 } },
  { archivo: "empaque_50_rosas.png", titulo: "50 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 420000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -10, escala: 1.1 } },
  { archivo: "empaque_100_rosas.png", titulo: "100 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 760000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: -10, y: 0, escala: 1 } },

  // Empaques — Gerberas
  { archivo: "empaque_1_gerberas.png", titulo: "1 Gerbera", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 18000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1.2 } },
  { archivo: "empaque_3_gerberas.png", titulo: "3 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 37000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -10, escala: 1.5 } },
  { archivo: "empaque_7_gerberas.png", titulo: "7 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 80000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -20, escala: 1.1 } },
  { archivo: "empaque_12_gerberas.png", titulo: "12 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 125000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -30, escala: 1.5 } },
  { archivo: "empaque_18_gerberas.png", titulo: "18 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 165000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -10, escala: 1.4 } },
  { archivo: "empaque_24_gerberas.png", titulo: "24 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 220000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -15, escala: 1 } },
  { archivo: "empaque_30_gerberas.png", titulo: "30 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 265000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -20, escala: 1.3 } },
  { archivo: "empaque_50_gerberas.png", titulo: "50 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 420000, incluye: "Incluye ruscus, papel, moño y tarjeta", ajuste: { x: 0, y: -30, escala: 1.4 } },

  // Empaques — Ferreros Rocher
  { archivo: "empaque_12_rosas_6_ferreros.png", titulo: "12 Rosas y 6 Ferreros", categoria: "empaque", variacion: "chocolates", subtitulo: "Empaque · Ferreros Rocher", precio: 155000, incluye: "Incluye ruscus, papel, Ferrero, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1 } },
  { archivo: "empaque_24_rosas_12_ferreros.png", titulo: "24 Rosas y 12 Ferreros", categoria: "empaque", variacion: "chocolates", subtitulo: "Empaque · Ferreros Rocher", precio: 280000, incluye: "Incluye ruscus, papel, Ferrero, moño y tarjeta", ajuste: { x: 0, y: -10, escala: 1.3 } },
  { archivo: "empaque_50_rosas_12_ferreros.png", titulo: "50 Rosas y 12 Ferreros", categoria: "empaque", variacion: "chocolates", subtitulo: "Empaque · Ferreros Rocher", precio: 480000, incluye: "Incluye ruscus, papel, Ferrero, moño y tarjeta", ajuste: { x: 6, y: -15, escala: 1.3 } },

  // Cajas — Rosas
  { archivo: "caja_6_rosas.png", titulo: "6 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 98000, incluye: "Incluye ruscus, caja, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1 } },
  { archivo: "caja_12_rosas.png", titulo: "12 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 150000, incluye: "Incluye ruscus, caja, moño y tarjeta", ajuste: { x: 0, y: -20, escala: 1.3 } },
  { archivo: "caja_18_rosas.png", titulo: "18 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 205000, incluye: "Incluye ruscus, caja, moño y tarjeta", ajuste: { x: 0, y: 10, escala: 1.2 } },
  { archivo: "caja_24_rosas.png", titulo: "24 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 240000, incluye: "Incluye ruscus, caja, moño y tarjeta", ajuste: { x: 0, y: 30, escala: 1.65 } },
  { archivo: "caja_30_rosas.png", titulo: "30 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 280000, incluye: "Incluye ruscus, caja, moño y tarjeta", ajuste: { x: 0, y: -10, escala: 1.65 } },
  { archivo: "caja_50_rosas.png", titulo: "50 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 420000, incluye: "Incluye ruscus, caja, moño y tarjeta", ajuste: { x: 0, y: -10, escala: 2.2 } },

  // Cajas — Gerberas
  { archivo: "caja_6_gerberas.png", titulo: "6 Gerberas", categoria: "caja", variacion: "gerberas", subtitulo: "Caja · Gerberas", precio: 98000, incluye: "Incluye ruscus, caja, moño y tarjeta", ajuste: { x: 0, y: -5, escala: 1.4 } },
  { archivo: "caja_12_gerberas.png", titulo: "12 Gerberas", categoria: "caja", variacion: "gerberas", subtitulo: "Caja · Gerberas", precio: 150000, incluye: "Incluye ruscus, caja, moño y tarjeta", ajuste: { x: -20, y: 0, escala: 1.9 } },
  { archivo: "caja_24_gerberas.png", titulo: "24 Gerberas", categoria: "caja", variacion: "gerberas", subtitulo: "Caja · Gerberas", precio: 240000, incluye: "Incluye ruscus, caja, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1.5 } },

  // Floreros — Rosas
  { archivo: "florero_12_rosas.png", titulo: "12 Rosas", categoria: "florero", variacion: "rosas", subtitulo: "Florero · Rosas", precio: 170000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1.46 } },
  { archivo: "florero_18_rosas.png", titulo: "18 Rosas", categoria: "florero", variacion: "rosas", subtitulo: "Florero · Rosas", precio: 215000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: -10, escala: 1.46 } },
  { archivo: "florero_24_rosas.png", titulo: "24 Rosas", categoria: "florero", variacion: "rosas", subtitulo: "Florero · Rosas", precio: 290000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: -35, escala: 1.9 } },
  { archivo: "florero_36_rosas.png", titulo: "36 Rosas", categoria: "florero", variacion: "rosas", subtitulo: "Florero · Rosas", precio: 350000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: -10, escala: 1.3 } },
  { archivo: "florero_50_rosas.png", titulo: "50 Rosas", categoria: "florero", variacion: "rosas", subtitulo: "Florero · Rosas", precio: 490000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1.1 } },

  // Floreros — Gerberas
  { archivo: "florero_12_gerberas.png", titulo: "12 Gerberas", categoria: "florero", variacion: "gerberas", subtitulo: "Florero · Gerberas", precio: 170000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: -55, escala: 1.7 } },
  { archivo: "florero_18_gerberas.png", titulo: "18 Gerberas", categoria: "florero", variacion: "gerberas", subtitulo: "Florero · Gerberas", precio: 215000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: -80, escala: 2 } },
  { archivo: "florero_24_gerberas.png", titulo: "24 Gerberas", categoria: "florero", variacion: "gerberas", subtitulo: "Florero · Gerberas", precio: 290000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: -40, escala: 1.4 } },
  { archivo: "florero_36_gerberas.png", titulo: "36 Gerberas", categoria: "florero", variacion: "gerberas", subtitulo: "Florero · Gerberas", precio: 350000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: -40, escala: 1.7 } },
  { archivo: "florero_50_gerberas.png", titulo: "50 Gerberas", categoria: "florero", variacion: "gerberas", subtitulo: "Florero · Gerberas", precio: 490000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: 88, escala: 2.1 } },

  // Floreros — Rosas y gerberas
  { archivo: "florero_12_rosas_gerberas.png", titulo: "12 Flores (Rosas y Gerberas)", categoria: "florero", variacion: "mixtas", subtitulo: "Florero · Rosas y Gerberas", precio: 170000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1.2 } },
  { archivo: "florero_24_rosas_gerberas.png", titulo: "24 Flores (Rosas y Gerberas)", categoria: "florero", variacion: "mixtas", subtitulo: "Florero · Rosas y Gerberas", precio: 290000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: 10, escala: 1.35 } },
  { archivo: "florero_36_rosas_gerberas.png", titulo: "36 Flores (Rosas y Gerberas)", categoria: "florero", variacion: "mixtas", subtitulo: "Florero · Rosas y Gerberas", precio: 350000, incluye: "Incluye ruscus, florero, moño y tarjeta", ajuste: { x: 0, y: -60, escala: 1.5 } },

  // Canastas y canasticas — Rosas
  { archivo: "canasta_50_rosas.png", titulo: "50 Rosas", categoria: "canasta", variacion: "rosas", subtitulo: "Canasta · Rosas", precio: 490000, incluye: "Incluye ruscus, canasta y tarjeta", ajuste: { x: 0, y: -15, escala: 1.6 } },
  { archivo: "canasta_76_rosas.png", titulo: "75 Rosas", categoria: "canasta", variacion: "rosas", subtitulo: "Canasta · Rosas", precio: 620000, incluye: "Incluye ruscus, canasta y tarjeta", ajuste: { x: 0, y: 0, escala: 1.4 } },
  { archivo: "canastica_24_rosas.png", titulo: "24 Rosas", categoria: "canasta", variacion: "rosas", subtitulo: "Canastica · Rosas", precio: 290000, incluye: "Incluye ruscus, base, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1.4 } },
  { archivo: "canastica_36_rosas.png", titulo: "36 Rosas", categoria: "canasta", variacion: "rosas", subtitulo: "Canastica · Rosas", precio: 350000, incluye: "Incluye ruscus, base, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1.5 } },
  { archivo: "canastica_50_rosas.png", titulo: "50 Rosas", categoria: "canasta", variacion: "rosas", subtitulo: "Canastica · Rosas", precio: 490000, incluye: "Incluye ruscus, base, moño y tarjeta", ajuste: { x: 0, y: -40, escala: 1.4 } },

  // Canastas y canasticas — Gerberas
  { archivo: "canasta_50_gerberas.png", titulo: "50 Gerberas", categoria: "canasta", variacion: "gerberas", subtitulo: "Canasta · Gerberas", precio: 490000, incluye: "Incluye ruscus, canasta y tarjeta", ajuste: { x: 0, y: -40, escala: 1.7 } },
  { archivo: "canasta_75_gerberas.png", titulo: "75 Gerberas", categoria: "canasta", variacion: "gerberas", subtitulo: "Canasta · Gerberas", precio: 620000, incluye: "Incluye ruscus, canasta y tarjeta", ajuste: { x: -20, y: 0, escala: 1.2 } },
  { archivo: "canastica_24_gerberas.png", titulo: "24 Gerberas", categoria: "canasta", variacion: "gerberas", subtitulo: "Canastica · Gerberas", precio: 290000, incluye: "Incluye base, moño y tarjeta", ajuste: { x: 0, y: -30, escala: 1.5 } },
  { archivo: "canastica_76_gerberas.png", titulo: "36 Gerberas", categoria: "canasta", variacion: "gerberas", subtitulo: "Canastica · Gerberas", precio: 350000, incluye: "Incluye base, moño y tarjeta", ajuste: { x: 0, y: -70, escala: 1.8 } },

  // Canastas y canasticas — Rosas y gerberas
  { archivo: "canasta_50_gerberas_rosas.png", titulo: "50 Gerberas y Rosas", categoria: "canasta", variacion: "mixtas", subtitulo: "Canasta · Rosas y Gerberas", precio: 490000, incluye: "Incluye ruscus, canasta y tarjeta", ajuste: { x: 0, y: 0, escala: 1 } },
  { archivo: "canasta_76_gerberas_rosas.png", titulo: "75 Gerberas y Rosas", categoria: "canasta", variacion: "mixtas", subtitulo: "Canasta · Rosas y Gerberas", precio: 620000, incluye: "Incluye ruscus, canasta y tarjeta", ajuste: { x: 0, y: 0, escala: 1 } },

  // Baúles — Rosas
  { archivo: "baul_50_rosas.png", titulo: "50 Rosas", categoria: "baul", variacion: "rosas", subtitulo: "Baúl · Rosas", precio: 490000, incluye: "Incluye ruscus, baúl y tarjeta", ajuste: { x: 0, y: -75, escala: 1.8 } },
  { archivo: "baul_75_rosas.png", titulo: "75 Rosas", categoria: "baul", variacion: "rosas", subtitulo: "Baúl · Rosas", precio: 620000, incluye: "Incluye ruscus, baúl y tarjeta", ajuste: { x: 0, y: -57, escala: 1.7 } },
  { archivo: "baul_100_rosas.png", titulo: "100 Rosas", categoria: "baul", variacion: "rosas", subtitulo: "Baúl · Rosas", precio: 870000, incluye: "Incluye ruscus, baúl y tarjeta", ajuste: { x: 0, y: 0, escala: 1.3 } },

  // Baúles — Gerberas
  { archivo: "baul_50_gerberas.png", titulo: "50 Gerberas", categoria: "baul", variacion: "gerberas", subtitulo: "Baúl · Gerberas", precio: 490000, incluye: "Incluye ruscus, baúl y tarjeta", ajuste: { x: 0, y: -30, escala: 1.6 } },
  { archivo: "baul_75_gerberas.png", titulo: "75 Gerberas", categoria: "baul", variacion: "gerberas", subtitulo: "Baúl · Gerberas", precio: 620000, incluye: "Incluye ruscus, baúl y tarjeta", ajuste: { x: 0, y: -20, escala: 1.8 } },

  // Baúles — Rosas y gerberas
  { archivo: "baul_50_gerberas_rosas.png", titulo: "50 Gerberas y Rosas", categoria: "baul", variacion: "mixtas", subtitulo: "Baúl · Rosas y Gerberas", precio: 490000, incluye: "Incluye ruscus, baúl y tarjeta", ajuste: { x: 0, y: 0, escala: 1.4 } },
  { archivo: "baul_75_gerberas_rosas.png", titulo: "75 Gerberas y Rosas", categoria: "baul", variacion: "mixtas", subtitulo: "Baúl · Rosas y Gerberas", precio: 620000, incluye: "Incluye ruscus, baúl y tarjeta", ajuste: { x: 0, y: -60, escala: 2 } },

  // Copa y corazón
  { archivo: "copa_75_rosas.png", titulo: "75 Rosas", categoria: "especial", variacion: "rosas", subtitulo: "Copa · Base de vidrio", precio: 620000, incluye: "Incluye ruscus, florero y tarjeta", ajuste: { x: 0, y: -30, escala: 1.4 } },
  { archivo: "copa_100_rosas.png", titulo: "100 Rosas", categoria: "especial", variacion: "rosas", subtitulo: "Copa · Base de vidrio", precio: 870000, incluye: "Incluye ruscus, florero y tarjeta", ajuste: { x: 0, y: -30, escala: 1.4 } },
  { archivo: "corazon_24_rosas.png", titulo: "24 Rosas", categoria: "especial", variacion: "rosas", subtitulo: "Corazón · Base de madera", precio: 225000, incluye: "Incluye base, moño y tarjeta", ajuste: { x: 0, y: -40, escala: 1.6 } },
  { archivo: "corazon_75_rosas.png", titulo: "75 Rosas", categoria: "especial", variacion: "rosas", subtitulo: "Corazón · Base de madera", precio: 510000, incluye: "Incluye base, moño y tarjeta", ajuste: { x: 0, y: 0, escala: 1 } },
];

const ETIQUETAS_VARIACION = {
  todos: "Todas",
  rosas: "Rosas",
  gerberas: "Gerberas",
  mixtas: "Rosas y gerberas",
  chocolates: "Ferreros Rocher",
};

const TITULOS_CATEGORIA = {
  todos: "Todos los arreglos",
  empaque: "Empaques",
  caja: "Cajas",
  florero: "Floreros",
  canasta: "Canastas y canasticas",
  baul: "Baúles",
  especial: "Copa y corazón",
};

let categoriaActiva = "todos";
let variacionActiva = "todos";
let productoEnModal = null;
let modoCatalogoActivo = false;

const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

// Parallax y progreso de scroll
let mx = 0;
let my = 0;
let sy = 0;
let scrollProgreso = 0;
let rafId = null;

function calcularProgresoScroll() {
  const doc = document.documentElement;
  const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
  return Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
}

function aplicarParallax() {
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--mx", mx.toFixed(3));
  rootStyle.setProperty("--my", my.toFixed(3));
  rootStyle.setProperty("--sy", `${sy.toFixed(1)}px`);
  rootStyle.setProperty("--scroll-progreso", scrollProgreso.toFixed(4));
  rafId = null;
}

function programarParallax() {
  if (!rafId) {
    rafId = requestAnimationFrame(aplicarParallax);
  }
}

window.addEventListener(
  "mousemove",
  (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
    programarParallax();
  },
  { passive: true }
);

window.addEventListener(
  "scroll",
  () => {
    sy = window.scrollY;
    scrollProgreso = calcularProgresoScroll();
    programarParallax();
  },
  { passive: true }
);

window.addEventListener("resize", () => {
  scrollProgreso = calcularProgresoScroll();
  programarParallax();
});

// Revelado escalonado e interacción táctil/cursor en tarjetas
const observadorTarjetas =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.remove("tarjeta-preparada");
            el.classList.add("tarjeta-revelada");
            observadorTarjetas.unobserve(el);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      )
    : null;

function activarInteraccionesTarjetas(contenedor) {
  if (!contenedor) return;
  const tarjetas = contenedor.querySelectorAll(".tarjeta-editorial");
  const reducirMovimiento = reduceMotionQuery.matches;

  tarjetas.forEach((tarjeta, idx) => {
    if (reducirMovimiento || !observadorTarjetas) {
      tarjeta.classList.remove("tarjeta-preparada");
      tarjeta.classList.add("tarjeta-revelada");
    } else {
      tarjeta.classList.remove("tarjeta-revelada");
      tarjeta.classList.add("tarjeta-preparada");
      tarjeta.style.setProperty("--delay-revelado", `${Math.min(idx * 55, 330)}ms`);
      observadorTarjetas.observe(tarjeta);
    }

    if (reducirMovimiento || tarjeta.dataset.fxBound === "1") return;
    tarjeta.dataset.fxBound = "1";

    const cajaImagen = tarjeta.querySelector(".caja-arreglo-centrada");

    tarjeta.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = tarjeta.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      tarjeta.style.setProperty("--tilt-x", `${(-ny * 4.5).toFixed(2)}deg`);
      tarjeta.style.setProperty("--tilt-y", `${(nx * 4.5).toFixed(2)}deg`);

      if (cajaImagen) {
        cajaImagen.style.setProperty("--bg-px", `${(50 + nx * 8).toFixed(1)}%`);
        cajaImagen.style.setProperty("--bg-py", `${(38 + ny * 8).toFixed(1)}%`);
      }
    });

    tarjeta.addEventListener("pointerleave", () => {
      tarjeta.style.setProperty("--tilt-x", "0deg");
      tarjeta.style.setProperty("--tilt-y", "0deg");
      if (cajaImagen) {
        cajaImagen.style.setProperty("--bg-px", "50%");
        cajaImagen.style.setProperty("--bg-py", "38%");
      }
    });
  });
}

// Profundidad suave del fondo dentro del modal al mover el cursor
(function () {
  if (!modalCajaEl) return;
  const cajaModal = modalCajaEl.querySelector(".caja-modal-centrada");
  if (!cajaModal) return;

  modalCajaEl.addEventListener("pointermove", (e) => {
    if (reduceMotionQuery.matches || e.pointerType !== "mouse") return;
    const rect = cajaModal.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));

    cajaModal.style.setProperty("--bg-px", `${(50 + nx * 9).toFixed(1)}%`);
    cajaModal.style.setProperty("--bg-py", `${(38 + ny * 9).toFixed(1)}%`);
  });

  modalCajaEl.addEventListener("pointerleave", () => {
    cajaModal.style.setProperty("--bg-px", "50%");
    cajaModal.style.setProperty("--bg-py", "38%");
  });
})();

function dispararEspiral() {
  if (!espiralFx) return;
  espiralFx.classList.remove("espiral-activa");
  void espiralFx.offsetWidth;
  espiralFx.classList.add("espiral-activa");
}

btnEntrar?.addEventListener("click", () => {
  dispararEspiral();
  setTimeout(() => {
    paginaInicio?.classList.add("hidden");
    paginaInterior?.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
    scrollProgreso = calcularProgresoScroll();
    programarParallax();
    activarInteraccionesTarjetas(vistaDestacadosEl);
  }, 260);
});

btnInicio?.addEventListener("click", () => {
  dispararEspiral();
  setTimeout(() => {
    paginaInterior?.classList.add("hidden");
    paginaInicio?.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, 260);
});

function mostrarSeccion(nombre) {
  paneles.forEach((panel) => {
    const coincide = panel.id === `sec-${nombre}`;
    panel.classList.toggle("hidden", !coincide);
  });

  navButtons.forEach((btn) => {
    const activa = btn.dataset.seccion === nombre;
    btn.classList.toggle("text-[#5c0e2e]", activa);
    btn.classList.toggle("font-semibold", activa);
    btn.classList.toggle("border-[#d91e63]", activa);
    btn.classList.toggle("border-transparent", !activa);
  });

  if (nombre === "productos" && !modoCatalogoActivo) {
    mostrarDestacados();
  }

  scrollProgreso = calcularProgresoScroll();
  programarParallax();
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.seccion === "productos") {
      modoCatalogoActivo = false;
    }
    mostrarSeccion(btn.dataset.seccion);
  });
});

btnToggleMenuEl?.addEventListener("click", () => {
  megaMenuEl?.classList.toggle("hidden");
});

botonesMenuCat.forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.menuCat || "todos";
    mostrarCatalogo();
    seleccionarCategoria(cat);
    mostrarSeccion("productos");
    megaMenuEl?.classList.add("hidden");
  });
});

// Ocultar y desvanecer progresivamente el menú de líneas al hacer scroll
(function () {
  const menuLineas = document.getElementById("mega-menu-categorias");
  if (!menuLineas) return;

  let ultimoScrollY = window.scrollY;

  function actualizarMenuAlScroll() {
    if (menuLineas.classList.contains("hidden")) {
      menuLineas.style.opacity = "";
      menuLineas.style.transform = "";
      menuLineas.style.pointerEvents = "";
      ultimoScrollY = window.scrollY;
      return;
    }

    const actualY = window.scrollY;
    const bajando = actualY > ultimoScrollY;
    ultimoScrollY = actualY;

    const rangoDesvanecer = 90;
    const progreso = Math.min(Math.max(actualY / rangoDesvanecer, 0), 1);
    const opacidad = 1 - progreso;
    const desplazamientoY = -(progreso * 14);

    menuLineas.style.transition = "opacity 0.12s linear, transform 0.12s linear";
    menuLineas.style.opacity = opacidad.toFixed(2);
    menuLineas.style.transform = `translate3d(0, ${desplazamientoY.toFixed(1)}px, 0)`;

    if (bajando && actualY > 55) {
      menuLineas.classList.add("hidden");
      menuLineas.style.opacity = "";
      menuLineas.style.transform = "";
      menuLineas.style.pointerEvents = "";
    } else {
      menuLineas.style.pointerEvents = opacidad < 0.15 ? "none" : "auto";
    }
  }

  window.addEventListener("scroll", actualizarMenuAlScroll, { passive: true });
})();

function formatMoney(value) {
  return Number(value || 0).toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  });
}

function estiloAjusteManual(item) {
  const x = Number(item?.ajuste?.x ?? 0);
  const y = Number(item?.ajuste?.y ?? 0);
  const escala = Number(item?.ajuste?.escala ?? 1);
  return `transform: translate3d(${x}px, ${y}px, 0) scale(${escala});`;
}

function abrirModalProducto(item) {
  if (!modalProductoEl || !item) return;
  productoEnModal = item;

  if (modalImgEl) {
    modalImgEl.src = `./imagenes/${item.archivo}`;
    modalImgEl.alt = `${item.titulo} (${item.subtitulo})`;
    modalImgEl.setAttribute("style", estiloAjusteManual(item));
  }
  if (modalSubtituloEl) modalSubtituloEl.textContent = item.subtitulo;
  if (modalTituloEl) modalTituloEl.textContent = item.titulo;
  if (modalPrecioEl) modalPrecioEl.textContent = formatMoney(item.precio);
  if (modalIncluyeEl) modalIncluyeEl.textContent = item.incluye;
  if (modalArchivoInfoEl) modalArchivoInfoEl.textContent = "";

  const cajaModal = modalCajaEl?.querySelector(".caja-modal-centrada");
  if (cajaModal) {
    cajaModal.style.setProperty("--bg-px", "50%");
    cajaModal.style.setProperty("--bg-py", "38%");
  }

  modalProductoEl.classList.remove("hidden");
}

function cerrarModalProducto() {
  modalProductoEl?.classList.add("hidden");
  productoEnModal = null;
}

btnCerrarModalEl?.addEventListener("click", cerrarModalProducto);
btnModalSeguirEl?.addEventListener("click", cerrarModalProducto);

modalProductoEl?.addEventListener("click", (e) => {
  if (e.target === modalProductoEl) {
    cerrarModalProducto();
  }
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalProductoEl?.classList.contains("hidden")) {
    cerrarModalProducto();
  }
});

btnModalAsesoriaEl?.addEventListener("click", () => {
  if (!productoEnModal) return;
  const ref = `${productoEnModal.titulo} (${productoEnModal.subtitulo})`;
  const ocasInput = document.getElementById("asesoria-ocasion");
  const msgInput = document.getElementById("asesoria-mensaje");
  if (ocasInput) ocasInput.value = ref;
  if (msgInput && !msgInput.value) {
    msgInput.value = `Quiero consultar disponibilidad y detalles de ${ref}.`;
  }
  cerrarModalProducto();
  mostrarSeccion("asesorate");
});

function crearTarjetaHtml(item, idx, claseBtn = "btn-consultar-arreglo") {
  const etiquetaCompleta = `${item.titulo} (${item.subtitulo})`;
  return `
    <article class="tarjeta-editorial group">
      <div>
        <div class="caja-arreglo-centrada">
          <img
            src="./imagenes/${item.archivo}"
            alt="${etiquetaCompleta}"
            loading="lazy"
            style="${estiloAjusteManual(item)}"
            onerror="this.style.display='none';"
            class="img-centrada"
          />
        </div>

        <div class="pt-3.5 px-1 text-center space-y-1">
          <h3 class="text-xs font-semibold uppercase tracking-[0.14em] text-stone-900 truncate">
            ${item.titulo}
          </h3>
          <p class="text-xs text-stone-500">
            ${formatMoney(item.precio)}
          </p>
        </div>
      </div>

      <div class="mt-3 pt-2.5 px-1 border-t border-stone-100 flex items-center justify-between gap-2 text-[11px] text-stone-400">
        <span class="truncate">${item.incluye}</span>
        <button
          type="button"
          data-idx="${idx}"
          class="${claseBtn} shrink-0 uppercase tracking-[0.14em] font-medium text-[#5c0e2e] hover:text-[#d91e63] transition-colors cursor-pointer"
        >
          Consultar
        </button>
      </div>
    </article>
  `;
}

function configurarBannerDesplegable(botonBanner, contenedorGrid, abiertoPorDefecto = false) {
  if (!botonBanner || !contenedorGrid) return;

  function setEstado(abierto) {
    contenedorGrid.classList.toggle("hidden", !abierto);
    botonBanner.classList.toggle("banner-abierto", abierto);
    botonBanner.setAttribute("aria-expanded", String(abierto));

    const textoEstado = botonBanner.querySelector(".banner-estado-texto");
    if (textoEstado) {
      textoEstado.textContent = abierto ? "Ocultar diseños" : "Ver diseños";
    }

    if (abierto) {
      activarInteraccionesTarjetas(contenedorGrid);
    }

    scrollProgreso = calcularProgresoScroll();
    programarParallax();
  }

  setEstado(abiertoPorDefecto);

  if (botonBanner.dataset.toggleBound === "1") return;
  botonBanner.dataset.toggleBound = "1";

  botonBanner.addEventListener("click", () => {
    const estaAbierto = !contenedorGrid.classList.contains("hidden");
    setEstado(!estaAbierto);
  });
}

function renderizarDestacados() {
  const masPedidos = [
    CATALOGO_MAHE.find((i) => i.archivo === "empaque_24_rosas.png"),
    CATALOGO_MAHE.find((i) => i.archivo === "florero_12_rosas.png"),
    CATALOGO_MAHE.find((i) => i.archivo === "canastica_24_rosas.png"),
  ].filter(Boolean);

  const recomendados = [
    CATALOGO_MAHE.find((i) => i.archivo === "empaque_12_rosas.png"),
    CATALOGO_MAHE.find((i) => i.archivo === "empaque_7_gerberas.png"),
    CATALOGO_MAHE.find((i) => i.archivo === "empaque_12_rosas_6_ferreros.png"),
    CATALOGO_MAHE.find((i) => i.archivo === "florero_24_rosas.png"),
    CATALOGO_MAHE.find((i) => i.archivo === "florero_12_rosas_gerberas.png"),
    CATALOGO_MAHE.find((i) => i.archivo === "copa_75_rosas.png"),
    CATALOGO_MAHE.find((i) => i.archivo === "copa_100_rosas.png"),
  ].filter(Boolean);

  if (gridMasPedidosEl) {
    gridMasPedidosEl.innerHTML = masPedidos
      .map((item, idx) => crearTarjetaHtml(item, idx, "btn-consultar-pedido"))
      .join("");

    gridMasPedidosEl.querySelectorAll(".btn-consultar-pedido").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = masPedidos[Number(btn.dataset.idx)];
        if (item) abrirModalProducto(item);
      });
    });
    activarInteraccionesTarjetas(gridMasPedidosEl);
  }

  if (gridRecomendadosEl) {
    gridRecomendadosEl.innerHTML = recomendados
      .map((item, idx) => crearTarjetaHtml(item, idx, "btn-consultar-recomendado"))
      .join("");

    gridRecomendadosEl.querySelectorAll(".btn-consultar-recomendado").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = recomendados[Number(btn.dataset.idx)];
        if (item) abrirModalProducto(item);
      });
    });
    activarInteraccionesTarjetas(gridRecomendadosEl);
  }

  // Cambia true/false si quieres que alguno empiece abierto al entrar
  configurarBannerDesplegable(bannerMasPedidosEl, gridMasPedidosEl, false);
  configurarBannerDesplegable(bannerRecomendadosEl, gridRecomendadosEl, false);
}

function mostrarDestacados() {
  modoCatalogoActivo = false;
  vistaCatalogoEl?.classList.add("hidden");
  vistaDestacadosEl?.classList.remove("hidden");
  btnVolverDestacadosEl?.classList.add("hidden");
  btnVerCatalogoEl?.classList.remove("hidden");
  if (tituloCategoriaActivaEl) {
    tituloCategoriaActivaEl.textContent = "Nuestra selección";
  }
  renderizarDestacados();
}

function mostrarCatalogo() {
  modoCatalogoActivo = true;
  vistaDestacadosEl?.classList.add("hidden");
  vistaCatalogoEl?.classList.remove("hidden");
  btnVerCatalogoEl?.classList.add("hidden");
  btnVolverDestacadosEl?.classList.remove("hidden");
  renderizarSubseleccion();
  renderizarProductos();
}

btnVerCatalogoEl?.addEventListener("click", () => {
  mostrarCatalogo();
});

btnVolverDestacadosEl?.addEventListener("click", () => {
  mostrarDestacados();
});

function obtenerVariacionesDisponibles(cat) {
  const base =
    cat === "todos"
      ? CATALOGO_MAHE
      : CATALOGO_MAHE.filter((item) => item.categoria === cat);

  const presentes = new Set(base.map((item) => item.variacion));
  const orden = ["todos", "rosas", "gerberas", "mixtas", "chocolates"];
  return orden.filter((v) => v === "todos" || presentes.has(v));
}

function renderizarSubseleccion() {
  if (!barraSubseleccionEl) return;

  const disponibles = obtenerVariacionesDisponibles(categoriaActiva);
  if (!disponibles.includes(variacionActiva)) {
    variacionActiva = "todos";
  }

  barraSubseleccionEl.innerHTML = `
    <span class="text-[11px] uppercase tracking-[0.16em] text-stone-500 mr-1">Variedad:</span>
    ${disponibles
      .map((v) => {
        const activa = v === variacionActiva;
        const clases = activa
          ? "btn-var pildora-sub-activa px-3.5 py-1 rounded-full text-xs font-medium border cursor-pointer"
          : "btn-var border-stone-200 text-stone-600 hover:border-[#d91e63] hover:text-[#d91e63] px-3.5 py-1 rounded-full text-xs border transition-colors cursor-pointer";
        return `<button type="button" data-var="${v}" class="${clases}">${ETIQUETAS_VARIACION[v] || v}</button>`;
      })
      .join("")}
  `;

  barraSubseleccionEl.querySelectorAll(".btn-var").forEach((btn) => {
    btn.addEventListener("click", () => {
      variacionActiva = btn.dataset.var || "todos";
      renderizarSubseleccion();
      renderizarProductos();
    });
  });
}

function renderizarProductos() {
  if (!gridProductosEl) return;

  const filtrados = CATALOGO_MAHE.filter((item) => {
    const pasaCat = categoriaActiva === "todos" || item.categoria === categoriaActiva;
    const pasaVar = variacionActiva === "todos" || item.variacion === variacionActiva;
    return pasaCat && pasaVar;
  });

  if (tituloCategoriaActivaEl) {
    tituloCategoriaActivaEl.textContent = TITULOS_CATEGORIA[categoriaActiva] || "Todos los arreglos";
  }

  const textoConteo = `${filtrados.length} ${filtrados.length === 1 ? "resultado" : "resultados"}`;
  if (contadorResultadosEl) contadorResultadosEl.textContent = textoConteo;
  if (contadorTopEl) contadorTopEl.textContent = textoConteo;

  gridProductosEl.innerHTML = filtrados
    .map((item, index) => crearTarjetaHtml(item, index, "btn-consultar-arreglo"))
    .join("");

  gridProductosEl.querySelectorAll(".btn-consultar-arreglo").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.idx);
      const item = filtrados[idx];
      if (item) abrirModalProducto(item);
    });
  });
  activarInteraccionesTarjetas(gridProductosEl);
}

function seleccionarCategoria(cat) {
  categoriaActiva = cat || "todos";
  variacionActiva = "todos";

  botonesCategoria.forEach((b) => {
    const activa = b.dataset.cat === categoriaActiva;
    b.className = activa
      ? "btn-cat pildora-activa px-4 py-1.5 rounded-full border text-xs transition-colors cursor-pointer"
      : "btn-cat border-stone-300 text-stone-700 hover:border-[#d91e63] hover:text-[#d91e63] px-4 py-1.5 rounded-full border text-xs transition-colors cursor-pointer";
  });

  renderizarSubseleccion();
  renderizarProductos();
}

botonesCategoria.forEach((btn) => {
  btn.addEventListener("click", () => {
    mostrarCatalogo();
    seleccionarCategoria(btn.dataset.cat || "todos");
  });
});

async function verificarSalud() {
  if (!apiStatusEl) return;
  try {
    const res = await fetch(`${API_URL}/health`);
    if (!res.ok) throw new Error();
    apiStatusEl.textContent = "MAHE online";
  } catch {
    apiStatusEl.textContent = "Good";
  }
}

formAsesoriaEl?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!asesoriaFeedbackEl) return;
  const nombre = document.getElementById("asesoria-nombre")?.value.trim();
  asesoriaFeedbackEl.textContent = `Gracias, ${nombre || "cliente"}. Tomamos nota de tu solicitud.`;
  formAsesoriaEl.reset();
});

(async function init() {
  seleccionarCategoria("todos");
  mostrarDestacados();
  mostrarSeccion("productos");
  scrollProgreso = calcularProgresoScroll();
  programarParallax();
  await verificarSalud();
})();