const API_URL = "http://127.0.0.1:8000";
const WHATSAPP_NUMERO = "573127487264";

const paginaInicio = document.getElementById("pagina-inicio");
const paginaInterior = document.getElementById("pagina-interior");
const btnEntrar = document.getElementById("btn-entrar");
const btnInicio = document.getElementById("btn-inicio");
const espiralFx = document.getElementById("espiral-fx");
const apiStatusEl = document.getElementById("api-status");
const navButtons = document.querySelectorAll(".nav-sec");
const paneles = document.querySelectorAll(".sec-panel");

const bannerCatalogoEl = document.getElementById("banner-catalogo");
const contenedorCatalogoDesplegableEl = document.getElementById("contenedor-catalogo-desplegable");
const gridProductosEl = document.getElementById("grid-productos");
const botonesCategoria = document.querySelectorAll(".btn-cat");

const bannerVariedadesEl = document.getElementById("banner-variedades");
const contenedorVariedadesDesplegableEl = document.getElementById("contenedor-variedades-desplegable");
const barraSubseleccionEl = document.getElementById("barra-subseleccion");
const gridVariedadesEl = document.getElementById("grid-variedades");

const bannerMasPedidosEl = document.getElementById("banner-mas-pedidos");
const gridMasPedidosEl = document.getElementById("grid-mas-pedidos");

const bannerRecomendadosEl = document.getElementById("banner-recomendados");
const gridRecomendadosEl = document.getElementById("grid-recomendados");

const contadorResultadosEl = document.getElementById("contador-resultados");
const contadorTopEl = document.getElementById("contador-top");
const tituloCategoriaActivaEl = document.getElementById("titulo-categoria-activa");
const btnToggleMenuEl = document.getElementById("btn-toggle-menu");
const megaMenuEl = document.getElementById("mega-menu-categorias");
const botonesMenuCat = document.querySelectorAll(".btn-menu-cat");

const formAsesoriaEl = document.getElementById("form-asesoria");
const asesoriaFeedbackEl = document.getElementById("asesoria-feedback");
const asesoriaEtiquetaEl = document.getElementById("asesoria-etiqueta");
const asesoriaTituloEl = document.getElementById("asesoria-titulo");
const btnEnviarWhatsappEl = document.getElementById("btn-enviar-whatsapp");

// Modal de detalle
const modalProductoEl = document.getElementById("modal-producto");
const modalCajaEl = document.getElementById("modal-producto-caja");
const modalImgEl = document.getElementById("modal-img");
const modalSubtituloEl = document.getElementById("modal-subtitulo");
const modalTituloEl = document.getElementById("modal-titulo");
const modalPrecioEl = document.getElementById("modal-precio");
const modalIncluyeEl = document.getElementById("modal-incluye");
const modalArchivoInfoEl = document.getElementById("modal-archivo-info");
const modalEspecificacionesEl = document.getElementById("modal-especificaciones");
const btnCerrarModalEl = document.getElementById("btn-cerrar-modal");
const btnModalSeguirEl = document.getElementById("btn-modal-seguir");
const btnModalAsesoriaEl = document.getElementById("btn-modal-asesoria");
const btnModalComprarEl = document.getElementById("btn-modal-comprar");

// Catálogo completo con escala calibrada para uniformidad en tarjetas
const CATALOGO_MAHE = [
  // Empaques — Rosas
  { archivo: "empaque_1_rosas.png", titulo: "1 Rosa", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 18000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.28 },
  { archivo: "empaque_3_rosas.png", titulo: "3 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 37000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.32 },
  { archivo: "empaque_7_rosas.png", titulo: "7 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 80000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.24 },
  { archivo: "empaque_12_rosas.png", titulo: "12 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 125000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.22 },
  { archivo: "empaque_18_rosas.png", titulo: "18 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 165000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.35 },
  { archivo: "empaque_24_rosas.png", titulo: "24 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 220000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.18 },
  { archivo: "empaque_30_rosas.png", titulo: "30 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 265000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.22 },
  { archivo: "empaque_50_rosas.png", titulo: "50 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 420000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.16 },
  { archivo: "empaque_100_rosas.png", titulo: "100 Rosas", categoria: "empaque", variacion: "rosas", subtitulo: "Empaque · Rosas", precio: 760000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.08 },

  // Empaques — Gerberas
  { archivo: "empaque_1_gerberas.png", titulo: "1 Gerbera", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 18000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.26 },
  { archivo: "empaque_3_gerberas.png", titulo: "3 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 37000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.32 },
  { archivo: "empaque_7_gerberas.png", titulo: "7 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 80000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.2 },
  { archivo: "empaque_12_gerberas.png", titulo: "12 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 125000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.3 },
  { archivo: "empaque_18_gerberas.png", titulo: "18 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 165000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.25 },
  { archivo: "empaque_24_gerberas.png", titulo: "24 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 220000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.15 },
  { archivo: "empaque_30_gerberas.png", titulo: "30 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 265000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.2 },
  { archivo: "empaque_50_gerberas.png", titulo: "50 Gerberas", categoria: "empaque", variacion: "gerberas", subtitulo: "Empaque · Gerberas", precio: 420000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.22 },

  // Empaques — Ferreros Rocher
  { archivo: "empaque_12_rosas_6_ferreros.png", titulo: "12 Rosas y 6 Ferreros", categoria: "empaque", variacion: "chocolates", subtitulo: "Empaque · Ferreros Rocher", precio: 155000, incluye: "Incluye ruscus, papel, Ferrero, moño y tarjeta", escala: 1.18 },
  { archivo: "empaque_24_rosas_12_ferreros.png", titulo: "24 Rosas y 12 Ferreros", categoria: "empaque", variacion: "chocolates", subtitulo: "Empaque · Ferreros Rocher", precio: 280000, incluye: "Incluye ruscus, papel, Ferrero, moño y tarjeta", escala: 1.22 },
  { archivo: "empaque_50_rosas_12_ferreros.png", titulo: "50 Rosas y 12 Ferreros", categoria: "empaque", variacion: "chocolates", subtitulo: "Empaque · Ferreros Rocher", precio: 480000, incluye: "Incluye ruscus, papel, Ferrero, moño y tarjeta", escala: 1.2 },

  // Cajas — Rosas
  { archivo: "caja_6_rosas.png", titulo: "6 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 98000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.16 },
  { archivo: "caja_12_rosas.png", titulo: "12 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 150000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.15 },
  { archivo: "caja_18_rosas.png", titulo: "18 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 205000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.18 },
  { archivo: "caja_24_rosas.png", titulo: "24 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 240000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.16 },
  { archivo: "caja_30_rosas.png", titulo: "30 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 280000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.16 },
  { archivo: "caja_50_rosas.png", titulo: "50 Rosas", categoria: "caja", variacion: "rosas", subtitulo: "Caja · Rosas", precio: 420000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.16 },

  // Cajas — Gerberas
  { archivo: "caja_6_gerberas.png", titulo: "6 Gerberas", categoria: "caja", variacion: "gerberas", subtitulo: "Caja · Gerberas", precio: 98000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.22 },
  { archivo: "caja_12_gerberas.png", titulo: "12 Gerberas", categoria: "caja", variacion: "gerberas", subtitulo: "Caja · Gerberas", precio: 150000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.16 },
  { archivo: "caja_24_gerberas.png", titulo: "24 Gerberas", categoria: "caja", variacion: "gerberas", subtitulo: "Caja · Gerberas", precio: 240000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.16 },

  // Floreros — Rosas
  { archivo: "florero_12_rosas.png", titulo: "12 Rosas", categoria: "florero", variacion: "rosas", subtitulo: "Florero · Rosas", precio: 170000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.18 },
  { archivo: "florero_18_rosas.png", titulo: "18 Rosas", categoria: "florero", variacion: "rosas", subtitulo: "Florero · Rosas", precio: 215000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.2 },
  { archivo: "florero_24_rosas.png", titulo: "24 Rosas", categoria: "florero", variacion: "rosas", subtitulo: "Florero · Rosas", precio: 290000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.22 },
  { archivo: "florero_36_rosas.png", titulo: "36 Rosas", categoria: "florero", variacion: "rosas", subtitulo: "Florero · Rosas", precio: 350000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.18 },
  { archivo: "florero_50_rosas.png", titulo: "50 Rosas", categoria: "florero", variacion: "rosas", subtitulo: "Florero · Rosas", precio: 490000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.08 },

  // Floreros — Gerberas
  { archivo: "florero_12_gerberas.png", titulo: "12 Gerberas", categoria: "florero", variacion: "gerberas", subtitulo: "Florero · Gerberas", precio: 170000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.32 },
  { archivo: "florero_18_gerberas.png", titulo: "18 Gerberas", categoria: "florero", variacion: "gerberas", subtitulo: "Florero · Gerberas", precio: 215000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.38 },
  { archivo: "florero_24_gerberas.png", titulo: "24 Gerberas", categoria: "florero", variacion: "gerberas", subtitulo: "Florero · Gerberas", precio: 290000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.22 },
  { archivo: "florero_36_gerberas.png", titulo: "36 Gerberas", categoria: "florero", variacion: "gerberas", subtitulo: "Florero · Gerberas", precio: 350000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.18 },
  { archivo: "florero_50_gerberas.png", titulo: "50 Gerberas", categoria: "florero", variacion: "gerberas", subtitulo: "Florero · Gerberas", precio: 490000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.36 },

  // Floreros — Rosas y gerberas
  { archivo: "florero_12_rosas_gerberas.png", titulo: "12 Flores (Rosas y Gerberas)", categoria: "florero", variacion: "mixtas", subtitulo: "Florero · Rosas y Gerberas", precio: 170000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.2 },
  { archivo: "florero_24_rosas_gerberas.png", titulo: "24 Flores (Rosas y Gerberas)", categoria: "florero", variacion: "mixtas", subtitulo: "Florero · Rosas y Gerberas", precio: 290000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.24 },
  { archivo: "florero_36_rosas_gerberas.png", titulo: "36 Flores (Rosas y Gerberas)", categoria: "florero", variacion: "mixtas", subtitulo: "Florero · Rosas y Gerberas", precio: 350000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.24 },

  // Canastas y canasticas — Rosas
  { archivo: "canasta_50_rosas.png", titulo: "50 Rosas", categoria: "canasta", variacion: "rosas", subtitulo: "Canasta · Rosas", precio: 490000, incluye: "Incluye ruscus, canasta y tarjeta", escala: 1.3 },
  { archivo: "canasta_76_rosas.png", titulo: "75 Rosas", categoria: "canasta", variacion: "rosas", subtitulo: "Canasta · Rosas", precio: 620000, incluye: "Incluye ruscus, canasta y tarjeta", escala: 1.12 },
  { archivo: "canastica_24_rosas.png", titulo: "24 Rosas", categoria: "canasta", variacion: "rosas", subtitulo: "Canastica · Rosas", precio: 290000, incluye: "Incluye ruscus, base, moño y tarjeta", escala: 1.22 },
  { archivo: "canastica_36_rosas.png", titulo: "36 Rosas", categoria: "canasta", variacion: "rosas", subtitulo: "Canastica · Rosas", precio: 350000, incluye: "Incluye ruscus, base, moño y tarjeta", escala: 1.26 },
  { archivo: "canastica_50_rosas.png", titulo: "50 Rosas", categoria: "canasta", variacion: "rosas", subtitulo: "Canastica · Rosas", precio: 490000, incluye: "Incluye ruscus, base, moño y tarjeta", escala: 1.2 },

  // Canastas y canasticas — Gerberas
  { archivo: "canasta_50_gerberas.png", titulo: "50 Gerberas", categoria: "canasta", variacion: "gerberas", subtitulo: "Canasta · Gerberas", precio: 490000, incluye: "Incluye ruscus, canasta y tarjeta", escala: 1.24 },
  { archivo: "canasta_75_gerberas.png", titulo: "75 Gerberas", categoria: "canasta", variacion: "gerberas", subtitulo: "Canasta · Gerberas", precio: 620000, incluye: "Incluye ruscus, canasta y tarjeta", escala: 1.12 },
  { archivo: "canastica_24_gerberas.png", titulo: "24 Gerberas", categoria: "canasta", variacion: "gerberas", subtitulo: "Canastica · Gerberas", precio: 290000, incluye: "Incluye base, moño y tarjeta", escala: 1.22 },
  { archivo: "canastica_76_gerberas.png", titulo: "36 Gerberas", categoria: "canasta", variacion: "gerberas", subtitulo: "Canastica · Gerberas", precio: 350000, incluye: "Incluye base, moño y tarjeta", escala: 1.3 },

  // Canastas y canasticas — Rosas y gerberas
  { archivo: "canasta_50_gerberas_rosas.png", titulo: "50 Gerberas y Rosas", categoria: "canasta", variacion: "mixtas", subtitulo: "Canasta · Rosas y Gerberas", precio: 490000, incluye: "Incluye ruscus, canasta y tarjeta", escala: 1.08 },
  { archivo: "canasta_76_gerberas_rosas.png", titulo: "75 Gerberas y Rosas", categoria: "canasta", variacion: "mixtas", subtitulo: "Canasta · Rosas y Gerberas", precio: 620000, incluye: "Incluye ruscus, canasta y tarjeta", escala: 1.06 },

  // Baúles — Rosas
  { archivo: "baul_50_rosas.png", titulo: "50 Rosas", categoria: "baul", variacion: "rosas", subtitulo: "Baúl · Rosas", precio: 490000, incluye: "Incluye ruscus, baúl y tarjeta", escala: 1.15 },
  { archivo: "baul_75_rosas.png", titulo: "75 Rosas", categoria: "baul", variacion: "rosas", subtitulo: "Baúl · Rosas", precio: 620000, incluye: "Incluye ruscus, baúl y tarjeta", escala: 1.12 },
  { archivo: "baul_100_rosas.png", titulo: "100 Rosas", categoria: "baul", variacion: "rosas", subtitulo: "Baúl · Rosas", precio: 870000, incluye: "Incluye ruscus, baúl y tarjeta", escala: 1.1 },

  // Baúles — Gerberas
  { archivo: "baul_50_gerberas.png", titulo: "50 Gerberas", categoria: "baul", variacion: "gerberas", subtitulo: "Baúl · Gerberas", precio: 490000, incluye: "Incluye ruscus, baúl y tarjeta", escala: 1.15 },
  { archivo: "baul_75_gerberas.png", titulo: "75 Gerberas", categoria: "baul", variacion: "gerberas", subtitulo: "Baúl · Gerberas", precio: 620000, incluye: "Incluye ruscus, baúl y tarjeta", escala: 1.15 },

  // Baúles — Rosas y gerberas
  { archivo: "baul_50_gerberas_rosas.png", titulo: "50 Gerberas y Rosas", categoria: "baul", variacion: "mixtas", subtitulo: "Baúl · Rosas y Gerberas", precio: 490000, incluye: "Incluye ruscus, baúl y tarjeta", escala: 1.12 },
  { archivo: "baul_75_gerberas_rosas.png", titulo: "75 Gerberas y Rosas", categoria: "baul", variacion: "mixtas", subtitulo: "Baúl · Rosas y Gerberas", precio: 620000, incluye: "Incluye ruscus, baúl y tarjeta", escala: 1.15 },

  // Copa y corazón
  { archivo: "copa_75_rosas.png", titulo: "75 Rosas", categoria: "especial", variacion: "rosas", subtitulo: "Copa · Base de vidrio", precio: 620000, incluye: "Incluye ruscus, florero y tarjeta", escala: 1.14 },
  { archivo: "copa_100_rosas.png", titulo: "100 Rosas", categoria: "especial", variacion: "rosas", subtitulo: "Copa · Base de vidrio", precio: 870000, incluye: "Incluye ruscus, florero y tarjeta", escala: 1.14 },
  { archivo: "corazon_24_rosas.png", titulo: "24 Rosas", categoria: "especial", variacion: "rosas", subtitulo: "Corazón · Base de madera", precio: 225000, incluye: "Incluye base, moño y tarjeta", escala: 1.18 },
  { archivo: "corazon_75_rosas.png", titulo: "75 Rosas", categoria: "especial", variacion: "rosas", subtitulo: "Corazón · Base de madera", precio: 510000, incluye: "Incluye base, moño y tarjeta", escala: 1.1 },

  // Variedades
  { archivo: "empaque_3_lirios.png", titulo: "3 Lirios", categoria: "variedades", formatoVar: "empaque", variacion: "lirios", subtitulo: "Variedades · Empaque", precio: 40000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.12 },
  { archivo: "empaque_7_lirios.png", titulo: "7 Lirios", categoria: "variedades", formatoVar: "empaque", variacion: "lirios", subtitulo: "Variedades · Empaque", precio: 87000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.12 },
  { archivo: "empaque_7_lirios_rosas_o_gerberas.png", titulo: "7 Flores (Lirios, Rosas o Gerberas)", categoria: "variedades", formatoVar: "empaque", variacion: "mixtas", subtitulo: "Variedades · Empaque", precio: 83000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.12 },
  { archivo: "empaque_12_lirios_rosas_o_gerberas.png", titulo: "12 Flores (Lirios, Rosas o Gerberas)", categoria: "variedades", formatoVar: "empaque", variacion: "mixtas", subtitulo: "Variedades · Empaque", precio: 131000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.12 },
  { archivo: "empaque_24_lirios_rosas_o_gerberas.png", titulo: "24 Flores (Lirios, Rosas o Gerberas)", categoria: "variedades", formatoVar: "empaque", variacion: "mixtas", subtitulo: "Variedades · Empaque", precio: 232000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.12 },
  { archivo: "empaque_7_anturios.png", titulo: "7 Anturios", categoria: "variedades", formatoVar: "empaque", variacion: "anturios", subtitulo: "Variedades · Empaque", precio: 80000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.12 },
  { archivo: "empaque_12_anturios.png", titulo: "12 Anturios", categoria: "variedades", formatoVar: "empaque", variacion: "anturios", subtitulo: "Variedades · Empaque", precio: 125000, incluye: "Incluye ruscus, papel, moño y tarjeta", escala: 1.12 },
  { archivo: "caja_variedad_6.png", titulo: "6 Flores Variedad", categoria: "variedades", formatoVar: "caja", variacion: "mixtas", subtitulo: "Variedades · Caja", precio: 101000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.12 },
  { archivo: "caja_variedad_12.png", titulo: "12 Flores Variedad", categoria: "variedades", formatoVar: "caja", variacion: "mixtas", subtitulo: "Variedades · Caja", precio: 156000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.12 },
  { archivo: "caja_variedad_24.png", titulo: "24 Flores Variedad", categoria: "variedades", formatoVar: "caja", variacion: "mixtas", subtitulo: "Variedades · Caja", precio: 252000, incluye: "Incluye ruscus, caja, moño y tarjeta", escala: 1.12 },
  { archivo: "florero_12_lirios.png", titulo: "12 Lirios", categoria: "variedades", formatoVar: "florero", variacion: "lirios", subtitulo: "Variedades · Florero", precio: 182000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.12 },
  { archivo: "florero_12_lirios_gerberas.png", titulo: "12 Gerberas y Lirios", categoria: "variedades", formatoVar: "florero", variacion: "mixtas", subtitulo: "Variedades · Florero", precio: 176000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.12 },
  { archivo: "florero_12_lirios_rosas.png", titulo: "12 Rosas y Lirios", categoria: "variedades", formatoVar: "florero", variacion: "mixtas", subtitulo: "Variedades · Florero", precio: 176000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.12 },
  { archivo: "florero_12_anturios.png", titulo: "12 Anturios", categoria: "variedades", formatoVar: "florero", variacion: "anturios", subtitulo: "Variedades · Florero", precio: 170000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.12 },
  { archivo: "florero_12_anturios_gerberas.png", titulo: "12 Anturios y Gerberas", categoria: "variedades", formatoVar: "florero", variacion: "mixtas", subtitulo: "Variedades · Florero", precio: 170000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.12 },
  { archivo: "florero_12_lirios_anturios.png", titulo: "12 Anturios y Lirios", categoria: "variedades", formatoVar: "florero", variacion: "mixtas", subtitulo: "Variedades · Florero", precio: 176000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.12 },
  { archivo: "florero_variedad_24.png", titulo: "24 Flores Variedad", categoria: "variedades", formatoVar: "florero", variacion: "mixtas", subtitulo: "Variedades · Florero", precio: 300000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.12 },
  { archivo: "florero_variedad_36.png", titulo: "36 Flores Variedad", categoria: "variedades", formatoVar: "florero", variacion: "mixtas", subtitulo: "Variedades · Florero", precio: 360000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.12 },
  { archivo: "florero_variedad_50.png", titulo: "50 Flores Variedad", categoria: "variedades", formatoVar: "florero", variacion: "mixtas", subtitulo: "Variedades · Florero", precio: 510000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.12 },
  { archivo: "florero_24_anturios_rosas.png", titulo: "24 Anturios y Rosas", categoria: "variedades", formatoVar: "florero", variacion: "mixtas", subtitulo: "Variedades · Florero", precio: 290000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.12 },
  { archivo: "florero_24_anturios_lirios.png", titulo: "24 Anturios y Lirios", categoria: "variedades", formatoVar: "florero", variacion: "mixtas", subtitulo: "Variedades · Florero", precio: 300000, incluye: "Incluye ruscus, florero, moño y tarjeta", escala: 1.12 },
  { archivo: "canastica_variedad_24.png", titulo: "24 Flores Variedad", categoria: "variedades", formatoVar: "canastica", variacion: "mixtas", subtitulo: "Variedades · Canastica", precio: 300000, incluye: "Incluye ruscus, base, moño y tarjeta", escala: 1.12 },
  { archivo: "canastica_variedad_75.png", titulo: "75 Flores Variedad", categoria: "variedades", formatoVar: "canastica", variacion: "mixtas", subtitulo: "Variedades · Canastica", precio: 360000, incluye: "Incluye ruscus, base, moño y tarjeta", escala: 1.12 },
  { archivo: "baul_variedad_50.png", titulo: "50 Flores Variedad", categoria: "variedades", formatoVar: "baul", variacion: "mixtas", subtitulo: "Variedades · Baúl", precio: 500000, incluye: "Incluye ruscus, baúl y tarjeta", escala: 1.12 },
  { archivo: "baul_variedad_75.png", titulo: "75 Flores Variedad", categoria: "variedades", formatoVar: "baul", variacion: "mixtas", subtitulo: "Variedades · Baúl", precio: 630000, incluye: "Incluye ruscus, baúl y tarjeta", escala: 1.12 },
];

const FILTROS_VARIEDADES = [
  { key: "todos", label: "Todas" },
  { key: "florero", label: "Floreros" },
  { key: "lirios", label: "Lirios" },
  { key: "anturios", label: "Anturios" },
  { key: "mixtas", label: "Mixtas / Variedad" },
];

const TITULOS_CATEGORIA = {
  todos: "Todos los arreglos",
  empaque: "Empaques",
  caja: "Cajas",
  florero: "Floreros",
  canasta: "Canastas y canasticas",
  baul: "Baúles",
  especial: "Copa y corazón",
  variedades: "Variedades",
};

let categoriaCatalogoActiva = "todos";
let filtroVariedadActiva = "todos";
let productoEnModal = null;
let modoAtencion = "asesoria";

const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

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

    tarjeta.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = tarjeta.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      tarjeta.style.setProperty("--tilt-x", `${(-ny * 4.5).toFixed(2)}deg`);
      tarjeta.style.setProperty("--tilt-y", `${(nx * 4.5).toFixed(2)}deg`);
    });

    tarjeta.addEventListener("pointerleave", () => {
      tarjeta.style.setProperty("--tilt-x", "0deg");
      tarjeta.style.setProperty("--tilt-y", "0deg");
    });
  });
}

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
    activarInteraccionesTarjetas(gridProductosEl);
    activarInteraccionesTarjetas(gridVariedadesEl);
    activarInteraccionesTarjetas(gridMasPedidosEl);
    activarInteraccionesTarjetas(gridRecomendadosEl);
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

  scrollProgreso = calcularProgresoScroll();
  programarParallax();
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    mostrarSeccion(btn.dataset.seccion);
  });
});

btnToggleMenuEl?.addEventListener("click", () => {
  megaMenuEl?.classList.toggle("hidden");
});

function configurarBannerDesplegable(botonBanner, contenedorDesplegable, abiertoPorDefecto = false) {
  if (!botonBanner || !contenedorDesplegable) return { setEstado: () => {} };

  function setEstado(abierto) {
    contenedorDesplegable.classList.toggle("hidden", !abierto);
    botonBanner.classList.toggle("banner-abierto", abierto);
    botonBanner.setAttribute("aria-expanded", String(abierto));

    const textoEstado = botonBanner.querySelector(".banner-estado-texto");
    if (textoEstado) {
      textoEstado.textContent = abierto ? "Ocultar diseños" : "Ver diseños";
    }

    if (abierto) {
      activarInteraccionesTarjetas(contenedorDesplegable);
    }

    scrollProgreso = calcularProgresoScroll();
    programarParallax();
  }

  setEstado(abiertoPorDefecto);

  if (botonBanner.dataset.toggleBound !== "1") {
    botonBanner.dataset.toggleBound = "1";
    botonBanner.addEventListener("click", () => {
      const estaAbierto = !contenedorDesplegable.classList.contains("hidden");
      setEstado(!estaAbierto);
    });
  }

  return { setEstado };
}

let controlBannerCatalogo = { setEstado: () => {} };
let controlBannerVariedades = { setEstado: () => {} };
let controlBannerMasPedidos = { setEstado: () => {} };
let controlBannerRecomendados = { setEstado: () => {} };

botonesMenuCat.forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.menuCat || "todos";
    mostrarSeccion("productos");
    megaMenuEl?.classList.add("hidden");

    if (cat === "variedades") {
      filtroVariedadActiva = "todos";
      renderizarSubseleccionVariedades();
      renderizarVariedades();
      controlBannerVariedades.setEstado(true);
      contenedorVariedadesDesplegableEl?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
      seleccionarCategoriaCatalogo(cat);
      controlBannerCatalogo.setEstado(true);
      contenedorCatalogoDesplegableEl?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
});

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

function estiloEscalaTarjeta(item) {
  const escala = Math.max(0.9, Math.min(1.42, Number(item?.escala ?? 1.15)));
  return `transform: scale(${escala}); transform-origin: center center;`;
}

function obtenerEspecificacionesItem(item) {
  const presentacionPorCat = {
    empaque: "Papel decorativo de mano y moño",
    caja: "Caja rígida de presentación y moño",
    florero: "Florero y moño decorativo",
    canasta: "Canasta o base decorativa y moño",
    baul: "Baúl de madera gran formato",
    especial: "Base especial (copa o corazón)",
    variedades: item.subtitulo.replace(/^Variedades\s*·\s*/i, "") || "Diseño especial",
  };

  const composicionPorVar = {
    rosas: "Rosas frescas (botón cerrado para abrir en casa)",
    gerberas: "Gerberas frescas de temporada",
    lirios: "Lirios frescos",
    anturios: "Anturios frescos",
    mixtas: "Combinación floral selecta",
    chocolates: "Flores y bombones Ferrero Rocher",
  };

  return [
    { label: "Línea", valor: TITULOS_CATEGORIA[item.categoria] || "Colección Venus MAHE" },
    { label: "Presentación", valor: presentacionPorCat[item.categoria] || item.subtitulo },
    { label: "Composición", valor: composicionPorVar[item.variacion] || "Selección floral MAHE" },
    { label: "Follaje y detalle", valor: "Ruscus fresco y tarjeta personalizada" },
  ];
}

function abrirModalProducto(item) {
  if (!modalProductoEl || !item) return;
  productoEnModal = item;

  if (modalImgEl) {
    modalImgEl.src = `./imagenes/${item.archivo}`;
    modalImgEl.alt = `${item.titulo} (${item.subtitulo})`;
    modalImgEl.style.transformOrigin = "center center";
    modalImgEl.style.transform = "scale(1.18)";
  }
  if (modalSubtituloEl) modalSubtituloEl.textContent = item.subtitulo;
  if (modalTituloEl) modalTituloEl.textContent = item.titulo;
  if (modalPrecioEl) modalPrecioEl.textContent = formatMoney(item.precio);
  if (modalIncluyeEl) modalIncluyeEl.textContent = item.incluye;
  if (modalArchivoInfoEl) modalArchivoInfoEl.textContent = "";

  if (modalEspecificacionesEl) {
    const specs = obtenerEspecificacionesItem(item);
    modalEspecificacionesEl.innerHTML = specs
      .map(
        (s) => `
        <div class="flex items-start justify-between gap-4 py-2.5">
          <dt class="text-stone-500 shrink-0">${s.label}</dt>
          <dd class="text-stone-900 font-medium text-right">${s.valor}</dd>
        </div>
      `
      )
      .join("");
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

function configurarModoAtencion(modo, item = null) {
  modoAtencion = modo === "compra" ? "compra" : "asesoria";

  const ocasInput = document.getElementById("asesoria-ocasion");
  const msgInput = document.getElementById("asesoria-mensaje");

  if (item) {
    const ref = `${item.titulo} (${item.subtitulo}) — ${formatMoney(item.precio)}`;
    if (ocasInput) ocasInput.value = ref;
  }

  if (modoAtencion === "compra") {
    if (asesoriaEtiquetaEl) asesoriaEtiquetaEl.textContent = "Pedido directo";
    if (asesoriaTituloEl) asesoriaTituloEl.textContent = "Completa tus datos para pedir";
    if (btnEnviarWhatsappEl) btnEnviarWhatsappEl.textContent = "Pedir por WhatsApp";
    if (msgInput && (!msgInput.value.trim() || msgInput.value.startsWith("Hola, quisiera asesoría"))) {
      msgInput.value = "Quiero comprar este arreglo. Indícame disponibilidad, colores y envío.";
    }
  } else {
    if (asesoriaEtiquetaEl) asesoriaEtiquetaEl.textContent = "Asesórate";
    if (asesoriaTituloEl) asesoriaTituloEl.textContent = "Te ayudamos a elegir";
    if (btnEnviarWhatsappEl) btnEnviarWhatsappEl.textContent = "Enviar consulta por WhatsApp";
    if (msgInput && (!msgInput.value.trim() || msgInput.value.startsWith("Quiero comprar este arreglo"))) {
      msgInput.value = "Hola, quisiera asesoría sobre este diseño, colores y detalles.";
    }
  }
}

btnModalComprarEl?.addEventListener("click", () => {
  if (!productoEnModal) return;
  const item = productoEnModal;
  cerrarModalProducto();
  configurarModoAtencion("compra", item);
  mostrarSeccion("asesorate");
  document.getElementById("asesoria-nombre")?.focus();
});

btnModalAsesoriaEl?.addEventListener("click", () => {
  if (!productoEnModal) return;
  const item = productoEnModal;
  cerrarModalProducto();
  configurarModoAtencion("asesoria", item);
  mostrarSeccion("asesorate");
  document.getElementById("asesoria-nombre")?.focus();
});

formAsesoriaEl?.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("asesoria-nombre")?.value.trim() || "Cliente";
  const referencia = document.getElementById("asesoria-ocasion")?.value.trim() || "Sin referencia";
  const mensaje = document.getElementById("asesoria-mensaje")?.value.trim() || "";

  const encabezado =
    modoAtencion === "compra"
      ? "Hola Venus MAHE, quiero comprar este arreglo:"
      : "Hola Venus MAHE, necesito asesoría con una consulta:";

  const textoWhatsapp = [
    encabezado,
    `• Nombre: ${nombre}`,
    `• Arreglo: ${referencia}`,
    `• Detalle: ${mensaje}`,
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(textoWhatsapp)}`;
  window.open(url, "_blank", "noopener,noreferrer");

  if (asesoriaFeedbackEl) {
    asesoriaFeedbackEl.textContent = `Abriendo WhatsApp con tu mensaje, ${nombre}...`;
  }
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
            style="${estiloEscalaTarjeta(item)}"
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
          class="${claseBtn} btn-consultar-tarjeta shrink-0 uppercase tracking-[0.14em] font-medium cursor-pointer"
        >
          Consultar
        </button>
      </div>
    </article>
  `;
}

function renderizarProductos() {
  if (!gridProductosEl) return;

  const baseCatalogo = CATALOGO_MAHE.filter((item) => item.categoria !== "variedades");
  const filtrados =
    categoriaCatalogoActiva === "todos"
      ? baseCatalogo
      : baseCatalogo.filter((item) => item.categoria === categoriaCatalogoActiva);

  if (tituloCategoriaActivaEl) {
    tituloCategoriaActivaEl.textContent =
      categoriaCatalogoActiva === "todos"
        ? "Nuestra selección"
        : TITULOS_CATEGORIA[categoriaCatalogoActiva] || "Todos los arreglos";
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

function seleccionarCategoriaCatalogo(cat) {
  categoriaCatalogoActiva = cat || "todos";

  botonesCategoria.forEach((b) => {
    const activa = b.dataset.cat === categoriaCatalogoActiva;
    b.className = activa
      ? "btn-cat btn-filtro-editorial activo px-4 py-2 text-xs cursor-pointer"
      : "btn-cat btn-filtro-editorial px-4 py-2 text-xs cursor-pointer";
  });

  renderizarProductos();
}

botonesCategoria.forEach((btn) => {
  btn.addEventListener("click", () => {
    seleccionarCategoriaCatalogo(btn.dataset.cat || "todos");
    controlBannerCatalogo.setEstado(true);
  });
});

function renderizarSubseleccionVariedades() {
  if (!barraSubseleccionEl) return;

  barraSubseleccionEl.innerHTML = `
    <span class="text-[11px] uppercase tracking-[0.16em] text-stone-500 mr-1">Filtrar:</span>
    ${FILTROS_VARIEDADES.map((op) => {
      const activa = op.key === filtroVariedadActiva;
      const clases = activa
        ? "btn-var btn-subfiltro-editorial activa px-3.5 py-1.5 text-xs font-medium cursor-pointer"
        : "btn-var btn-subfiltro-editorial px-3.5 py-1.5 text-xs cursor-pointer";
      return `<button type="button" data-var="${op.key}" class="${clases}">${op.label}</button>`;
    }).join("")}
  `;

  barraSubseleccionEl.querySelectorAll(".btn-var").forEach((btn) => {
    btn.addEventListener("click", () => {
      filtroVariedadActiva = btn.dataset.var || "todos";
      renderizarSubseleccionVariedades();
      renderizarVariedades();
    });
  });
}

function renderizarVariedades() {
  if (!gridVariedadesEl) return;

  const itemsVariedades = CATALOGO_MAHE.filter((item) => {
    if (item.categoria !== "variedades") return false;
    if (filtroVariedadActiva === "todos") return true;
    if (filtroVariedadActiva === "florero") return item.formatoVar === "florero";
    return item.variacion === filtroVariedadActiva;
  });

  gridVariedadesEl.innerHTML = itemsVariedades
    .map((item, idx) => crearTarjetaHtml(item, idx, "btn-consultar-variedad"))
    .join("");

  gridVariedadesEl.querySelectorAll(".btn-consultar-variedad").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = itemsVariedades[Number(btn.dataset.idx)];
      if (item) abrirModalProducto(item);
    });
  });

  activarInteraccionesTarjetas(gridVariedadesEl);
}

function renderizarDestacadosExtra() {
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
}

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

(async function init() {
  seleccionarCategoriaCatalogo("todos");
  renderizarSubseleccionVariedades();
  renderizarVariedades();
  renderizarDestacadosExtra();

  controlBannerCatalogo = configurarBannerDesplegable(
    bannerCatalogoEl,
    contenedorCatalogoDesplegableEl,
    false
  );
  controlBannerVariedades = configurarBannerDesplegable(
    bannerVariedadesEl,
    contenedorVariedadesDesplegableEl,
    false
  );
  controlBannerMasPedidos = configurarBannerDesplegable(
    bannerMasPedidosEl,
    gridMasPedidosEl,
    false
  );
  controlBannerRecomendados = configurarBannerDesplegable(
    bannerRecomendadosEl,
    gridRecomendadosEl,
    false
  );

  mostrarSeccion("productos");
  scrollProgreso = calcularProgresoScroll();
  programarParallax();
  await verificarSalud();
})();