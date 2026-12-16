// ═══════════════════════════════════════════════════════════════════
// OFERTAS — Fuente de verdad de las ofertas de afiliados
// ═══════════════════════════════════════════════════════════════════
//
// CÓMO CARGAR UNA OFERTA:
// 1. Generá el link de afiliado desde el portal de ML Afiliados
//    (o pedíselo a Claude, que ya sabe usar la API con la sesión abierta).
// 2. Agregá la entrada AL INICIO del array (las nuevas van arriba).
// 3. Cuando una oferta vence o cambia el precio: activa: false
//    (no la borres — sirve de historial para saber qué funcionó).
// 4. Deploy normal: python3 deploy-github.py
//
// Links generados el 12/07/2026 con la cuenta JULIRD24 (tag julird24).
//
// PRECIOS: se muestran con la fecha de revisión (PRECIOS_REVISADOS abajo).
// En Argentina cambian seguido: revisarlos al menos una vez por mes.
// Si una oferta no tiene precio (null), la card dice "Precio y cuotas en la tienda".
// Linkear siempre a la ficha de catálogo (/p/MLA...), que no vence aunque
// cambie el vendedor.
//
// Campos nuevos (dic 2026): specs (3 datos cortos), perfil (etiqueta:
// Precio/calidad, Para arrancar, Oferta, Upgrade, Joya escondida),
// rating y opiniones (de la ficha de Mercado Libre).
//
// REVISIÓN MENSUAL (10 min, desde Chrome con la cuenta de afiliados abierta):
// abrir cada link, confirmar que el producto sigue disponible; si no,
// activa: false y generar uno nuevo.
//
// ═══════════════════════════════════════════════════════════════════

const PRECIOS_REVISADOS = '2026-12-16';

const OFERTAS = [
  // ── Setup Spawn — revisado el 16/12/2026 en Mercado Libre ──────────────
  // url: ficha de catálogo. PENDIENTE: reemplazar por el link de afiliado
  // (meli.la) antes de publicar. La del M607 ya es de afiliado (julio).
  {
    id: 'vxe-r1-se-plus-dic-2026',
    titulo: 'Mouse VXE R1 SE+ inalámbrico',
    descripcion: 'Inalámbrico, sensor PAW3395 y hasta 130 horas de batería, por lo que sale un mouse con cable de marca. El que le recomendaríamos a un amigo.',
    specs: ['2.4 GHz + Bluetooth', 'PAW3395', '130 h de batería'],
    perfil: 'Precio/calidad',
    precio: '$51.965',
    precioAnterior: '$54.999',
    descuento: '-5%',
    rating: '4,9',
    opiniones: '648',
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_867974-MLA95394632236_102025-O.webp',
    url: 'https://www.mercadolibre.com.ar/p/MLA55503789',
    tienda: 'mercadolibre',
    categoria: 'perifericos',
    destacada: true,
    fechaAgregada: '2026-12-16',
    activa: true
  },
  {
    id: 'redragon-griffin-m607-dic-2026',
    titulo: 'Mouse Redragon Griffin M607',
    descripcion: 'El clásico para arrancar: con cable, 7 botones y 7200 DPI. Tiene más de 10.000 opiniones en Mercado Libre y casi todas buenas.',
    specs: ['Con cable', '7 botones', '7200 DPI'],
    perfil: 'Para arrancar',
    precio: '$27.999',
    precioAnterior: '$30.192',
    descuento: '-7%',
    rating: '4,8',
    opiniones: '10.504',
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_887028-MLA96081302505_102025-O.webp',
    url: 'https://meli.la/1twRArs',
    tienda: 'mercadolibre',
    categoria: 'perifericos',
    destacada: false,
    fechaAgregada: '2026-12-16',
    activa: true
  },
  {
    id: 'aula-f75-dic-2026',
    titulo: 'Teclado mecánico Aula F75',
    descripcion: 'Mecánico 75%: entra en cualquier escritorio y te deja lugar para mover el mouse. Switch red, lineal, de los que van bien para jugar.',
    specs: ['75%', 'Switch red', 'Con cable'],
    perfil: 'Precio/calidad',
    precio: '$65.549',
    precioAnterior: '$68.999',
    descuento: '-5%',
    rating: '4,8',
    opiniones: '1.172',
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_809831-MLA99472720552_112025-O.webp',
    url: 'https://www.mercadolibre.com.ar/p/MLA58573558',
    tienda: 'mercadolibre',
    categoria: 'perifericos',
    destacada: false,
    fechaAgregada: '2026-12-16',
    activa: true
  },
  {
    id: 'razer-blackshark-v2-x-dic-2026',
    titulo: 'Auriculares Razer BlackShark V2 X',
    descripcion: 'Micrófono flexible, cable de 1,3 m y casi 11.000 opiniones con 4,8. La apuesta segura si no querés pensar mucho, y hoy con descuento.',
    specs: ['Con cable', 'Micrófono flexible', 'PC y consolas'],
    perfil: 'Oferta',
    precio: '$110.000',
    precioAnterior: '$132.773',
    descuento: '-17%',
    rating: '4,8',
    opiniones: '10.962',
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_640861-MLA99990155459_112025-O.webp',
    url: 'https://www.mercadolibre.com.ar/p/MLA16280514',
    tienda: 'mercadolibre',
    categoria: 'perifericos',
    destacada: false,
    fechaAgregada: '2026-12-16',
    activa: true
  },
  {
    id: 'gigabyte-gs27fa-dic-2026',
    titulo: 'Monitor Gigabyte GS27FA 27" 180 Hz',
    descripcion: '27 pulgadas, panel IPS y 180 Hz por menos de 300 lucas. Si venís de un monitor de 60 Hz, es el cambio que más se nota.',
    specs: ['27" Full HD', 'IPS', '180 Hz · 1 ms'],
    perfil: 'Precio/calidad',
    precio: '$281.899',
    precioAnterior: '$316.968',
    descuento: '-11%',
    rating: '4,8',
    opiniones: '408',
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_967902-MLA106978445262_022026-O.webp',
    url: 'https://www.mercadolibre.com.ar/p/MLA48944295',
    tienda: 'mercadolibre',
    categoria: 'monitores',
    destacada: true,
    fechaAgregada: '2026-12-16',
    activa: true
  },
  {
    id: 'ktc-27gt670-dic-2026',
    titulo: 'Monitor KTC 27GT670 27" 2K 180 Hz',
    descripcion: '2K a 180 Hz con 32% de descuento. Si tu placa de video lo banca, es el upgrade que se disfruta todos los días, jugando y fuera del juego.',
    specs: ['27" 2560x1440', 'IPS', 'G-Sync / FreeSync'],
    perfil: 'Oferta',
    precio: '$359.628',
    precioAnterior: '$531.022',
    descuento: '-32%',
    rating: '4,8',
    opiniones: '98',
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_851157-MLA99993110807_112025-O.webp',
    url: 'https://www.mercadolibre.com.ar/p/MLA53189469',
    tienda: 'mercadolibre',
    categoria: 'monitores',
    destacada: false,
    fechaAgregada: '2026-12-16',
    activa: true
  },
  {
    id: 'kingston-nv3-1tb-dic-2026',
    titulo: 'SSD Kingston NV3 1 TB NVMe',
    descripcion: 'Hasta 6000 MB/s de lectura para que los juegos carguen rápido. Más de 25.000 opiniones con 4,9: difícil equivocarse.',
    specs: ['1 TB', 'PCIe 4.0', 'M.2 2280'],
    perfil: 'Upgrade',
    precio: '$318.999',
    precioAnterior: '$374.120',
    descuento: '-14%',
    rating: '4,9',
    opiniones: '25.310',
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_930129-MLU78451929490_082024-O.webp',
    url: 'https://www.mercadolibre.com.ar/p/MLA39766120',
    tienda: 'mercadolibre',
    categoria: 'componentes',
    destacada: false,
    fechaAgregada: '2026-12-16',
    activa: true
  },
  {
    id: 'dualsense-black-dic-2026',
    titulo: 'Joystick DualSense de PS5',
    descripcion: 'El control original de PS5, que también anda en PC por Bluetooth o cable. Hoy con 22% de descuento.',
    specs: ['Inalámbrico', 'PS5 y PC', 'Original Sony'],
    perfil: 'Oferta',
    precio: '$138.395',
    precioAnterior: '$179.697',
    descuento: '-22%',
    rating: '4,9',
    opiniones: '74.486',
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_759059-MLA99508283678_112025-O.webp',
    url: 'https://www.mercadolibre.com.ar/p/MLA18010993',
    tienda: 'mercadolibre',
    categoria: 'consolas',
    destacada: false,
    fechaAgregada: '2026-12-16',
    activa: true
  },
  {
    id: 'flydigi-dune-fox-dic-2026',
    titulo: 'Joystick Flydigi Dune Fox',
    descripcion: 'Sticks y gatillos Hall Effect a este precio es raro: menos riesgo de drift que un control común. Anda en PC, Switch y Android.',
    specs: ['Hall Effect', 'PC · Switch · Android', 'Multiplataforma'],
    perfil: 'Joya escondida',
    precio: '$64.804',
    precioAnterior: null,
    descuento: null,
    rating: '4,8',
    opiniones: '96',
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_631948-MLA84324155541_052025-O.webp',
    url: 'https://www.mercadolibre.com.ar/p/MLA48954328',
    tienda: 'mercadolibre',
    categoria: 'consolas',
    destacada: false,
    fechaAgregada: '2026-12-16',
    activa: true
  },

  // ── Julio 2026 (historial, inactivas) ───────────────────────────────────
  {
    id: 'samsung-odyssey-g3-24-julio-2026',
    titulo: 'Monitor Samsung Odyssey G3 24" FHD 144Hz 1ms',
    descripcion: 'El monitor gamer más recomendado de la gama media: 24 pulgadas Full HD, 144Hz, 1ms y FreeSync.',
    precio: null,
    precioAnterior: null,
    descuento: null,
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_729696-MLA99454394374_112025-O.webp',
    url: 'https://meli.la/11C3ZoH',
    tienda: 'mercadolibre',
    categoria: 'monitores',
    destacada: true,
    fechaAgregada: '2026-07-12',
    activa: false
  },
  {
    id: 'havit-kb903l-teclado-julio-2026',
    titulo: 'Teclado Mecánico Havit KB903L 60% Switch Red',
    descripcion: 'Mecánico compacto 60% con switches red y USB-C. Ideal para escritorios chicos y setups minimalistas.',
    precio: null,
    precioAnterior: null,
    descuento: null,
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_601644-MLA113146483305_062026-O.webp',
    url: 'https://meli.la/1KpuPFB',
    tienda: 'mercadolibre',
    categoria: 'perifericos',
    destacada: true,
    fechaAgregada: '2026-07-12',
    activa: false
  },
  {
    id: 'dualsense-ps5-sterling-julio-2026',
    titulo: 'Joystick DualSense PS5 Sterling Silver',
    descripcion: 'El control original de PS5 en color Sterling Silver. Compatible con PC vía Bluetooth o USB-C.',
    precio: null,
    precioAnterior: null,
    descuento: null,
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_715920-MLA96137773555_102025-O.webp',
    url: 'https://meli.la/1h7hCDM',
    tienda: 'mercadolibre',
    categoria: 'consolas',
    destacada: false,
    fechaAgregada: '2026-07-12',
    activa: false
  },
  {
    id: 'redragon-griffin-m607-julio-2026',
    titulo: 'Mouse Gamer Redragon Griffin M607',
    descripcion: 'RGB, 7200 DPI y peso liviano. Uno de los mejores puntos de entrada al mundo gamer.',
    precio: null,
    precioAnterior: null,
    descuento: null,
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_887028-MLA96081302505_102025-O.webp',
    url: 'https://meli.la/1twRArs',
    tienda: 'mercadolibre',
    categoria: 'perifericos',
    destacada: false,
    fechaAgregada: '2026-07-12',
    activa: false
  },
  {
    id: 'logitech-g502-hero-julio-2026',
    titulo: 'Mouse Logitech G502 Hero 25K',
    descripcion: 'Un clásico que no falla: sensor HERO 25K, 11 botones programables y pesas ajustables.',
    precio: null,
    precioAnterior: null,
    descuento: null,
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_923017-MLA99428489296_112025-O.webp',
    url: 'https://meli.la/2XeCLo7',
    tienda: 'mercadolibre',
    categoria: 'perifericos',
    destacada: false,
    fechaAgregada: '2026-07-12',
    activa: false
  },
  {
    id: 'kz-edx-pro-julio-2026',
    titulo: 'Auriculares In-Ear KZ EDX Pro con Micrófono',
    descripcion: 'Los in-ear favoritos de la comunidad audiófila-gamer. Calidad de sonido absurda para lo que salen.',
    precio: null,
    precioAnterior: null,
    descuento: null,
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_626934-MLA99500879802_112025-O.webp',
    url: 'https://meli.la/156BriZ',
    tienda: 'mercadolibre',
    categoria: 'perifericos',
    destacada: false,
    fechaAgregada: '2026-07-12',
    activa: false
  },
  {
    id: 'kingston-nv3-1tb-julio-2026',
    titulo: 'SSD Kingston NV3 1TB NVMe PCIe 4.0',
    descripcion: 'Hasta 6000MB/s de lectura para revivir cualquier PC con slot M.2.',
    precio: null,
    precioAnterior: null,
    descuento: null,
    imagen: 'https://http2.mlstatic.com/D_NQ_NP_866595-MLA99871151661_112025-O.webp',
    url: 'https://meli.la/2gNSwu5',
    tienda: 'mercadolibre',
    categoria: 'componentes',
    destacada: false,
    fechaAgregada: '2026-07-12',
    activa: false
  }
];

