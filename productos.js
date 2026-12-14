/* =========================================================
   AgoraBela · Catálogo — DATOS DE LOS PRODUCTOS
   En la fase 2 este archivo lo genera el panel administrativo.
   Mientras tanto se edita a mano. Los productos de abajo son
   de EJEMPLO (nombres, precios y textos inventados).

   Campos de cada producto:
     id           texto único, sin espacios
     nombre       título que se ve en la ficha
     categoria    una de las categorías de CATEGORIAS
     precio       número en USD (ej. 12.5)
     descripcion  una o dos líneas
     disponible   true / false  (false = "Agotado")
     nuevo        true / false  (sale en el filtro "Nuevos")
     vendidos     número; ordena "Más vendidos"
     foto         ruta de la imagen (vacío = ilustración de la marca)
     composicion  activos principales (se ven en el detalle)
     modoDeUso    cómo se aplica
     video        enlace a un video corto (opcional)
   ========================================================= */

window.AGORABELA = {
  tienda: {
    nombre: "AgoraBela",
    lema: "Cosméticos capilares",
    mensaje: "Elegimos los mejores productos para tu cabello, con origen de fábrica y asesoría en su uso.",
    envios: "Envíos a nivel nacional por la agencia de tu preferencia",
    moneda: "$"
  },

  CATEGORIAS: ["Champú", "Acondicionador", "Mascarilla", "Tratamiento", "Aceites y sérums", "Estilizado"],

  productos: [
    {
      id: "champu-argan",
      nombre: "Champú hidratante de argán",
      categoria: "Champú",
      precio: 14.0,
      descripcion: "Limpieza suave que respeta la hidratación natural. Ideal para cabello seco o teñido.",
      disponible: true, nuevo: false, vendidos: 128,
      foto: "",
      composicion: "Aceite de argán, pantenol (provitamina B5), glicerina vegetal. Sin sulfatos fuertes.",
      modoDeUso: "Aplica sobre el cabello húmedo, masajea el cuero cabelludo y enjuaga. Repite si hace falta.",
      video: ""
    },
    {
      id: "acondicionador-keratina",
      nombre: "Acondicionador con keratina",
      categoria: "Acondicionador",
      precio: 15.5,
      descripcion: "Desenreda y aporta brillo desde la primera aplicación.",
      disponible: true, nuevo: false, vendidos: 96,
      foto: "",
      composicion: "Keratina hidrolizada, manteca de karité, aceite de coco.",
      modoDeUso: "Después del champú, aplica de medios a puntas, deja 2 minutos y enjuaga.",
      video: ""
    },
    {
      id: "mascarilla-reparadora",
      nombre: "Mascarilla reparadora intensiva",
      categoria: "Mascarilla",
      precio: 22.0,
      descripcion: "Tratamiento profundo para cabello dañado por químicos o calor.",
      disponible: true, nuevo: true, vendidos: 74,
      foto: "",
      composicion: "Proteína de trigo, ceramidas, aceite de aguacate, vitamina E.",
      modoDeUso: "Una o dos veces por semana: aplica en cabello limpio, deja actuar 10 a 15 minutos y enjuaga.",
      video: ""
    },
    {
      id: "serum-puntas",
      nombre: "Sérum sellador de puntas",
      categoria: "Aceites y sérums",
      precio: 12.0,
      descripcion: "Controla el frizz y protege las puntas abiertas.",
      disponible: true, nuevo: true, vendidos: 61,
      foto: "",
      composicion: "Siliconas ligeras, aceite de jojoba, extracto de linaza.",
      modoDeUso: "Unas gotas en las palmas, distribúyelas en las puntas con el cabello húmedo o seco.",
      video: ""
    },
    {
      id: "aceite-romero",
      nombre: "Aceite de romero para crecimiento",
      categoria: "Aceites y sérums",
      precio: 11.0,
      descripcion: "Estimula el cuero cabelludo y ayuda a fortalecer desde la raíz.",
      disponible: false, nuevo: false, vendidos: 150,
      foto: "",
      composicion: "Aceite esencial de romero, aceite de ricino, aceite de almendras.",
      modoDeUso: "Masajea unas gotas en el cuero cabelludo seco, deja actuar 30 minutos o toda la noche y lava.",
      video: ""
    },
    {
      id: "tratamiento-alisado",
      nombre: "Tratamiento de alisado progresivo",
      categoria: "Tratamiento",
      precio: 38.0,
      descripcion: "Reduce volumen y frizz por semanas. Uso profesional o con asesoría.",
      disponible: true, nuevo: false, vendidos: 45,
      foto: "",
      composicion: "Aminoácidos, ácido glioxílico, aceite de macadamia.",
      modoDeUso: "Te asesoramos antes de usarlo: escríbenos y te explicamos el paso a paso.",
      video: ""
    },
    {
      id: "crema-peinar",
      nombre: "Crema para peinar rizos",
      categoria: "Estilizado",
      precio: 13.0,
      descripcion: "Define los rizos sin dejarlos duros ni pegajosos.",
      disponible: true, nuevo: true, vendidos: 58,
      foto: "",
      composicion: "Aloe vera, manteca de karité, gel de linaza.",
      modoDeUso: "En cabello húmedo, aplica por secciones y arruga con las manos. Deja secar al aire.",
      video: ""
    },
    {
      id: "champu-anticaspa",
      nombre: "Champú purificante",
      categoria: "Champú",
      precio: 13.5,
      descripcion: "Para cuero cabelludo graso. Sensación de frescura y limpieza.",
      disponible: false, nuevo: false, vendidos: 33,
      foto: "",
      composicion: "Árbol de té, mentol, zinc.",
      modoDeUso: "Masajea el cuero cabelludo durante 2 minutos y enjuaga bien.",
      video: ""
    },
    {
      id: "protector-termico",
      nombre: "Protector térmico en spray",
      categoria: "Estilizado",
      precio: 12.5,
      descripcion: "Protege del secador y la plancha hasta 230 °C.",
      disponible: true, nuevo: false, vendidos: 88,
      foto: "",
      composicion: "Proteína de seda, pantenol, filtro UV.",
      modoDeUso: "Rocía a 20 cm sobre el cabello antes de usar calor.",
      video: ""
    },
    {
      id: "ampolla-brillo",
      nombre: "Ampollas de brillo (caja x 6)",
      categoria: "Tratamiento",
      precio: 18.0,
      descripcion: "Choque de nutrición y brillo para antes de una ocasión especial.",
      disponible: true, nuevo: true, vendidos: 27,
      foto: "",
      composicion: "Colágeno, ácido hialurónico, aceite de argán.",
      modoDeUso: "Una ampolla en cabello limpio y húmedo, de medios a puntas. No se enjuaga.",
      video: ""
    }
  ]
};
