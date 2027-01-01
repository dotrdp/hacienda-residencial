/**
 * ─────────────────────────────────────────────────────────────
 *  CATÁLOGO DE ESPACIOS — edita aquí tus propiedades
 * ─────────────────────────────────────────────────────────────
 *  • Cambia precios en `price` (renta mensual) y `deposit`.
 *  • Cambia fotos reemplazando los enlaces de `photos`
 *    (puedes usar Unsplash con `u("id-de-la-foto")` o cualquier URL
 *    completa, por ejemplo "/fotos/mi-depa-1.jpg" dentro de /public).
 *  • Para ocultar una propiedad, bórrala del arreglo o ponle
 *    `available: false`.
 *  • Tu número de WhatsApp y nombre están en `OWNER` (abajo).
 */

// ── Datos del dueño ──────────────────────────────────────────
export const OWNER = {
  name: "Alejandro",
  /** Número con lada de país, sin "+" ni espacios. 52 = México, 222 = Puebla */
  whatsapp: "5212221234567",
  responseTime: "Responde en menos de 1 hora",
  since: 2014,
  brand: "Hacienda Residencial",
}

// ── Tipos ────────────────────────────────────────────────────
export type Zone = "centro" | "cholula"
export type PropertyType = "departamento" | "oficina"

export type AmenityKey =
  | "wifi"
  | "parking"
  | "kitchen"
  | "washer"
  | "balcony"
  | "terrace"
  | "furnished"
  | "pets"
  | "security"
  | "meeting"
  | "coffee"
  | "desk"
  | "patio"
  | "view"
  | "printer"
  | "heater"
  | "reception"
  | "bike"
  | "light"
  | "ac"

export interface Property {
  id: string
  type: PropertyType
  zone: Zone
  title: string
  neighborhood: string
  /** Etiqueta sobre la foto (opcional) */
  badge?: string
  rating: number
  reviews: number
  /** Renta mensual en MXN */
  price: number
  /** Depósito en MXN */
  deposit: number
  /** Mantenimiento mensual (0 si está incluido) */
  maintenance: number
  includedServices: string[]
  specs: {
    bedrooms?: number
    bathrooms?: number
    desks?: number
    meetingRoom?: string
    m2: number
    parking?: number
  }
  summary: string
  description: string[]
  amenities: { key: AmenityKey; label: string }[]
  nearby: { place: string; time: string }[]
  photos: string[]
  /** Coordenadas aproximadas (ajústalas con las reales) */
  location: { lat: number; lng: number }
  /** Enlace de Google Maps del inmueble (opcional) */
  mapsUrl: string
  minStay: string
  available: boolean
  availableFrom: string
  invoice: boolean
}

export const ZONES: Record<Zone, { label: string; short: string; hint: string }> = {
  centro: {
    label: "Parte Centro de Puebla",
    short: "Centro de Puebla",
    hint: "Casonas, Zócalo, Analco y Barrio de Santiago",
  },
  cholula: {
    label: "Cholula",
    short: "Cholula",
    hint: "San Andrés, San Pedro, UDLAP y la Gran Pirámide",
  },
}

/** Foto de Unsplash optimizada */
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=75`

// ── Propiedades ──────────────────────────────────────────────
export const properties: Property[] = [
  // ═════ Departamentos · Centro de Puebla ═════
  {
    id: "depa-balcon-zocalo",
    type: "departamento",
    zone: "centro",
    title: "Departamento con balcón cerca del Zócalo",
    neighborhood: "Centro Histórico, Puebla",
    badge: "Favorito",
    rating: 4.96,
    reviews: 38,
    price: 14500,
    deposit: 14500,
    maintenance: 0,
    includedServices: ["Agua", "Internet 200 Mbps", "Mantenimiento"],
    specs: { bedrooms: 2, bathrooms: 1, m2: 78 },
    summary:
      "Departamento luminoso a tres cuadras del Zócalo, con balcón hacia calle tranquila y todo listo para instalarte desde el primer día.",
    description: [
      "Departamento luminoso a tres cuadras del Zócalo, con balcón hacia calle tranquila y todo listo para instalarte desde el primer día. Los techos altos y los pisos de duela le dan un aire cálido que se siente desde que abres la puerta.",
      "La cocina está equipada con estufa, refrigerador y horno de microondas, y las dos recámaras tienen clóset amplio. Por las mañanas entra muchísima luz natural por el balcón; por las tardes, la calle se queda en calma.",
      "Ideal para pareja o para quien trabaja desde casa: tienes internet de alta velocidad y un rincón de lectura junto a la ventana.",
    ],
    amenities: [
      { key: "wifi", label: "Internet de 200 Mbps" },
      { key: "balcony", label: "Balcón a la calle" },
      { key: "kitchen", label: "Cocina equipada" },
      { key: "washer", label: "Lavadora en el departamento" },
      { key: "light", label: "Luz natural todo el día" },
      { key: "heater", label: "Calentador de paso" },
    ],
    nearby: [
      { place: "Zócalo de Puebla", time: "4 min caminando" },
      { place: "Catedral", time: "5 min caminando" },
      { place: "Callejón de los Sapos", time: "8 min caminando" },
      { place: "Barrio de Analco", time: "12 min caminando" },
    ],
    photos: [
      u("1502672260266-1c1ef2d93688"),
      u("1484154218962-a197022b5858"),
      u("1505691938895-1758d7feb511"),
      u("1552321554-5fefe8c9ef14"),
    ],
    location: { lat: 19.0446, lng: -98.1975 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato mínimo de 6 meses",
    available: true,
    availableFrom: "Disponible ahora",
    invoice: true,
  },
  {
    id: "loft-casona-analco",
    type: "departamento",
    zone: "centro",
    title: "Loft en casona restaurada de Analco",
    neighborhood: "Barrio de Analco, Puebla",
    badge: "Recién renovado",
    rating: 4.92,
    reviews: 24,
    price: 11800,
    deposit: 11800,
    maintenance: 0,
    includedServices: ["Agua", "Internet 150 Mbps", "Gas"],
    specs: { bedrooms: 1, bathrooms: 1, m2: 56 },
    summary:
      "Loft con muros de cantera y vigas de madera originales, dentro de una casona del siglo XIX con patio central.",
    description: [
      "Este loft forma parte de una casona del siglo XIX que restauramos con mucho cuidado: conservamos los muros de cantera, las vigas de madera y los barandales de herrería, y le sumamos instalaciones nuevas de luz, agua y gas.",
      "La recámara está en un mezzanine con ventanal; abajo tienes sala, comedor y una cocineta abierta. El patio central es compartido con solo tres departamentos más, así que se mantiene tranquilo.",
      "Los domingos tienes el tianguis de antigüedades de Analco a la vuelta, y el puente de Ovando te deja en el Zócalo en un paseo corto.",
    ],
    amenities: [
      { key: "wifi", label: "Internet de 150 Mbps" },
      { key: "patio", label: "Patio central compartido" },
      { key: "kitchen", label: "Cocineta equipada" },
      { key: "furnished", label: "Amueblado" },
      { key: "security", label: "Acceso con llave electrónica" },
      { key: "pets", label: "Se aceptan mascotas pequeñas" },
    ],
    nearby: [
      { place: "Tianguis de Analco", time: "2 min caminando" },
      { place: "Zócalo de Puebla", time: "10 min caminando" },
      { place: "Barrio del Artista", time: "7 min caminando" },
      { place: "Teatro Principal", time: "6 min caminando" },
    ],
    photos: [
      u("1590381105924-c72589b9ef3f"),
      u("1522708323590-d24dbb6b0267"),
      u("1540518614846-7eded433c457"),
      u("1620626011761-996317b8d101"),
    ],
    location: { lat: 19.0421, lng: -98.1905 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato mínimo de 6 meses",
    available: true,
    availableFrom: "Disponible a partir del 1 de febrero",
    invoice: true,
  },
  {
    id: "depa-familiar-santiago",
    type: "departamento",
    zone: "centro",
    title: "Departamento familiar con estacionamiento",
    neighborhood: "Barrio de Santiago, Puebla",
    rating: 4.88,
    reviews: 17,
    price: 18900,
    deposit: 18900,
    maintenance: 650,
    includedServices: ["Agua", "Internet 300 Mbps"],
    specs: { bedrooms: 3, bathrooms: 2, m2: 112, parking: 1 },
    summary:
      "Tres recámaras, cocina integral y cajón de estacionamiento techado en una privada tranquila del Barrio de Santiago.",
    description: [
      "Un departamento amplio pensado para familias: tres recámaras con clóset, dos baños completos, cocina integral con barra y un área de lavado independiente.",
      "Está en una privada con solo seis departamentos, acceso controlado y un cajón de estacionamiento techado. La recámara principal tiene baño propio y ventana hacia un jardín interior.",
      "Tienes escuelas, el mercado de Santiago y el Paseo Bravo muy cerca, y en diez minutos en coche llegas al Centro Histórico.",
    ],
    amenities: [
      { key: "parking", label: "1 cajón techado" },
      { key: "wifi", label: "Internet de 300 Mbps" },
      { key: "kitchen", label: "Cocina integral" },
      { key: "washer", label: "Cuarto de lavado" },
      { key: "security", label: "Privada con acceso controlado" },
      { key: "pets", label: "Pet friendly" },
    ],
    nearby: [
      { place: "Mercado de Santiago", time: "4 min caminando" },
      { place: "Paseo Bravo", time: "9 min caminando" },
      { place: "Zócalo de Puebla", time: "18 min caminando" },
      { place: "Estadio Cuauhtémoc", time: "15 min en coche" },
    ],
    photos: [
      u("1600210492486-724fe5c67fb0"),
      u("1600566753190-17f0baa2a6c3"),
      u("1616594039964-ae9021a400a0"),
      u("1600607687939-ce8a6c25118c"),
    ],
    location: { lat: 19.0489, lng: -98.2078 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato mínimo de 12 meses",
    available: true,
    availableFrom: "Disponible ahora",
    invoice: true,
  },

  // ═════ Oficinas · Centro de Puebla ═════
  {
    id: "oficina-privada-analco",
    type: "oficina",
    zone: "centro",
    title: "Oficina privada en casona de Analco",
    neighborhood: "Barrio de Analco, Puebla",
    badge: "Lista para operar",
    rating: 4.95,
    reviews: 21,
    price: 9800,
    deposit: 9800,
    maintenance: 0,
    includedServices: ["Luz", "Agua", "Fibra óptica", "Limpieza semanal"],
    specs: { desks: 4, meetingRoom: "Sala de juntas compartida", m2: 38 },
    summary:
      "Oficina privada en casona restaurada de Analco: fibra óptica simétrica, sala de juntas compartida y un patio interior silencioso para concentrarte.",
    description: [
      "Oficina privada en casona restaurada de Analco: fibra óptica simétrica, sala de juntas compartida y un patio interior silencioso para concentrarte.",
      "El espacio se entrega amueblado con cuatro escritorios, sillas ergonómicas y un librero amplio. Tienes acceso a cocineta con cafetera y a la sala de juntas para ocho personas, que reservas por hora sin costo adicional.",
      "Perfecta para despachos contables, estudios de arquitectura o equipos pequeños que buscan una dirección con carácter en el Centro.",
    ],
    amenities: [
      { key: "wifi", label: "Fibra óptica simétrica 500 Mbps" },
      { key: "meeting", label: "Sala de juntas para 8 personas" },
      { key: "desk", label: "4 escritorios amueblados" },
      { key: "coffee", label: "Cocineta con café de especialidad" },
      { key: "patio", label: "Patio interior silencioso" },
      { key: "printer", label: "Impresora compartida" },
    ],
    nearby: [
      { place: "Barrio de Analco", time: "1 min caminando" },
      { place: "Zócalo de Puebla", time: "9 min caminando" },
      { place: "Estacionamiento público", time: "3 min caminando" },
      { place: "Bulevar 5 de Mayo", time: "2 min caminando" },
    ],
    photos: [
      u("1611269154421-4e27233ac5c7"),
      u("1497366216548-37526070297c"),
      u("1606744824163-985d376605aa"),
    ],
    location: { lat: 19.0415, lng: -98.1912 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato mínimo de 6 meses",
    available: true,
    availableFrom: "Disponible ahora",
    invoice: true,
  },
  {
    id: "oficina-ejecutiva-zocalo",
    type: "oficina",
    zone: "centro",
    title: "Oficina ejecutiva a dos cuadras del Zócalo",
    neighborhood: "Centro Histórico, Puebla",
    badge: "Favorito",
    rating: 4.9,
    reviews: 15,
    price: 21000,
    deposit: 21000,
    maintenance: 0,
    includedServices: ["Luz", "Agua", "Internet dedicado", "Limpieza diaria", "Recepción"],
    specs: { desks: 6, meetingRoom: "Sala de juntas", m2: 92 },
    summary:
      "Seis estaciones de trabajo, sala de juntas privada y recepción compartida en un edificio de cantera frente a la Avenida Reforma.",
    description: [
      "Una oficina con presencia: está en el primer nivel de un edificio de cantera con balcones hacia la Avenida Reforma, a dos cuadras del Zócalo.",
      "Tiene seis estaciones de trabajo, una oficina de dirección con puerta y una sala de juntas privada con pantalla. La recepción del edificio recibe a tus clientes y tu paquetería.",
      "Incluye limpieza diaria, internet dedicado con respaldo y facturación mensual. Solo traes tu computadora y empiezas a trabajar.",
    ],
    amenities: [
      { key: "reception", label: "Recepción y paquetería" },
      { key: "meeting", label: "Sala de juntas privada con pantalla" },
      { key: "wifi", label: "Internet dedicado con respaldo" },
      { key: "desk", label: "6 estaciones de trabajo" },
      { key: "ac", label: "Aire acondicionado" },
      { key: "security", label: "Vigilancia 24 horas" },
    ],
    nearby: [
      { place: "Zócalo de Puebla", time: "3 min caminando" },
      { place: "Palacio Municipal", time: "4 min caminando" },
      { place: "Biblioteca Palafoxiana", time: "5 min caminando" },
      { place: "Paseo Bravo", time: "8 min caminando" },
    ],
    photos: [
      u("1497366811353-6870744d04b2"),
      u("1517502884422-41eaead166d4"),
      u("1497215728101-856f4ea42174"),
      u("1431540015161-0bf868a2d407"),
    ],
    location: { lat: 19.0438, lng: -98.1999 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato mínimo de 12 meses",
    available: true,
    availableFrom: "Disponible ahora",
    invoice: true,
  },
  {
    id: "estudio-barrio-artista",
    type: "oficina",
    zone: "centro",
    title: "Estudio creativo con patio en el Barrio del Artista",
    neighborhood: "Barrio del Artista, Puebla",
    badge: "Recién renovado",
    rating: 4.87,
    reviews: 11,
    price: 26500,
    deposit: 26500,
    maintenance: 0,
    includedServices: ["Agua", "Fibra óptica", "Limpieza semanal"],
    specs: { desks: 8, meetingRoom: "Sala de juntas", m2: 120 },
    summary:
      "Planta baja de casona con patio lleno de plantas, ocho escritorios y una sala de juntas con ventanal: ideal para agencias y estudios.",
    description: [
      "Un estudio de planta abierta en la planta baja de una casona renovada, a unos pasos del Barrio del Artista. El patio interior, lleno de plantas, se vuelve la extensión natural del espacio de trabajo.",
      "Cuenta con ocho escritorios, una sala de juntas con ventanal, cocineta completa y dos medios baños. Los techos altos y la luz natural hacen que los días largos se sientan ligeros.",
      "Pensado para agencias, estudios de diseño o equipos de tecnología que buscan algo más cálido que un corporativo.",
    ],
    amenities: [
      { key: "patio", label: "Patio con jardín" },
      { key: "wifi", label: "Fibra óptica de 1 Gbps" },
      { key: "meeting", label: "Sala de juntas con ventanal" },
      { key: "coffee", label: "Cocineta completa" },
      { key: "bike", label: "Estacionamiento para bicis" },
      { key: "light", label: "Techos altos y luz natural" },
    ],
    nearby: [
      { place: "Barrio del Artista", time: "2 min caminando" },
      { place: "Mercado El Parián", time: "3 min caminando" },
      { place: "Zócalo de Puebla", time: "8 min caminando" },
      { place: "Barrio de Analco", time: "6 min caminando" },
    ],
    photos: [
      u("1600508774634-4e11d34730e2"),
      u("1604328698692-f76ea9498e76"),
      u("1562664377-709f2c337eb2"),
      u("1505409859467-3a796fd5798e"),
    ],
    location: { lat: 19.0436, lng: -98.1937 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato mínimo de 12 meses",
    available: true,
    availableFrom: "Disponible a partir del 15 de enero",
    invoice: true,
  },

  // ═════ Departamentos · Cholula ═════
  {
    id: "loft-doble-altura-san-andres",
    type: "departamento",
    zone: "cholula",
    title: "Loft de doble altura con terraza privada",
    neighborhood: "San Andrés Cholula",
    badge: "Vista a volcanes",
    rating: 4.98,
    reviews: 42,
    price: 16500,
    deposit: 16500,
    maintenance: 0,
    includedServices: ["Agua", "Internet 300 Mbps", "Mantenimiento", "Gas"],
    specs: { bedrooms: 1, bathrooms: 1.5, m2: 84, parking: 1 },
    summary:
      "Loft de doble altura en San Andrés Cholula con terraza privada, vista despejada hacia los volcanes y estacionamiento techado.",
    description: [
      "Loft de doble altura en San Andrés Cholula con terraza privada, vista despejada hacia los volcanes y estacionamiento techado.",
      "En la planta baja tienes sala, comedor y cocina abierta con isla; arriba, la recámara en mezzanine con escritorio para home office. El ventanal de piso a techo deja ver el Popocatépetl y el Iztaccíhuatl en los días despejados.",
      "La terraza es perfecta para un café al amanecer o una cena tranquila. Estás cerca de cafés, restaurantes y a pocos minutos de la UDLAP.",
    ],
    amenities: [
      { key: "view", label: "Vista a los volcanes" },
      { key: "terrace", label: "Terraza privada" },
      { key: "parking", label: "Estacionamiento techado" },
      { key: "wifi", label: "Internet de 300 Mbps" },
      { key: "desk", label: "Espacio para home office" },
      { key: "furnished", label: "Amueblado y equipado" },
    ],
    nearby: [
      { place: "UDLAP", time: "8 min en coche" },
      { place: "Gran Pirámide de Cholula", time: "10 min en coche" },
      { place: "Plaza Explanada", time: "12 min en coche" },
      { place: "Zócalo de San Andrés", time: "6 min caminando" },
    ],
    photos: [
      u("1502005229762-cf1b2da7c5d6"),
      u("1618221195710-dd6b41faaea6"),
      u("1631049307264-da0ec9d70304"),
      u("1600494603989-9650cf6ddd3d"),
    ],
    location: { lat: 19.0507, lng: -98.2998 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato mínimo de 6 meses",
    available: true,
    availableFrom: "Disponible ahora",
    invoice: true,
  },
  {
    id: "depa-gran-piramide",
    type: "departamento",
    zone: "cholula",
    title: "Departamento a pasos de la Gran Pirámide",
    neighborhood: "San Pedro Cholula",
    badge: "Favorito",
    rating: 4.94,
    reviews: 31,
    price: 13900,
    deposit: 13900,
    maintenance: 0,
    includedServices: ["Agua", "Internet 200 Mbps", "Mantenimiento"],
    specs: { bedrooms: 2, bathrooms: 2, m2: 90 },
    summary:
      "Dos recámaras con baño propio, sala con ventanal y la cúpula del Santuario de los Remedios asomándose desde la azotea.",
    description: [
      "Un departamento sereno en una calle empedrada de San Pedro Cholula, a cinco minutos caminando de la Gran Pirámide y del Santuario de los Remedios.",
      "Las dos recámaras tienen baño propio, así que funciona muy bien para compartir o para recibir visitas. La sala tiene un ventanal amplio y la azotea común tiene una vista preciosa al atardecer.",
      "Vivir aquí es caminar al mercado por fruta fresca, cenar en el zócalo de Cholula y regresar a un lugar tranquilo.",
    ],
    amenities: [
      { key: "terrace", label: "Azotea común con vista" },
      { key: "wifi", label: "Internet de 200 Mbps" },
      { key: "kitchen", label: "Cocina equipada" },
      { key: "washer", label: "Lavadora y secadora" },
      { key: "light", label: "Ventanal con luz natural" },
      { key: "pets", label: "Pet friendly" },
    ],
    nearby: [
      { place: "Gran Pirámide de Cholula", time: "5 min caminando" },
      { place: "Zócalo de San Pedro", time: "7 min caminando" },
      { place: "Mercado Cosme del Razo", time: "6 min caminando" },
      { place: "UDLAP", time: "10 min en coche" },
    ],
    photos: [
      u("1493809842364-78817add7ffb"),
      u("1560448204-e02f11c3d0e2"),
      u("1595526114035-0d45ed16cfbf"),
      u("1583847268964-b28dc8f51f92"),
    ],
    location: { lat: 19.0579, lng: -98.3014 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato mínimo de 6 meses",
    available: true,
    availableFrom: "Disponible ahora",
    invoice: false,
  },
  {
    id: "depa-udlap",
    type: "departamento",
    zone: "cholula",
    title: "Departamento amueblado cerca de la UDLAP",
    neighborhood: "Santa Catarina Mártir, San Andrés Cholula",
    rating: 4.85,
    reviews: 27,
    price: 10500,
    deposit: 10500,
    maintenance: 0,
    includedServices: ["Agua", "Luz", "Internet 150 Mbps", "Gas"],
    specs: { bedrooms: 2, bathrooms: 1, m2: 68 },
    summary:
      "Amueblado, con todos los servicios incluidos y a diez minutos caminando de la UDLAP. Ideal para estudiantes o profesores.",
    description: [
      "Un departamento práctico y muy lindo a diez minutos caminando de la UDLAP, con todos los servicios incluidos en la renta para que no te preocupes por recibos.",
      "Se entrega amueblado: camas matrimoniales, escritorio en cada recámara, sala, comedor y cocina con todo lo básico. El edificio es pequeño, tranquilo y con acceso controlado.",
      "Hay tiendas, cafés y lavandería a la vuelta, y la ciclovía de la Recta te lleva al centro de Cholula.",
    ],
    amenities: [
      { key: "furnished", label: "Totalmente amueblado" },
      { key: "wifi", label: "Internet de 150 Mbps" },
      { key: "desk", label: "Escritorio en cada recámara" },
      { key: "security", label: "Acceso controlado" },
      { key: "bike", label: "Resguardo para bicis" },
      { key: "heater", label: "Calentador solar" },
    ],
    nearby: [
      { place: "UDLAP", time: "10 min caminando" },
      { place: "Zócalo de San Andrés", time: "8 min en coche" },
      { place: "Gran Pirámide de Cholula", time: "12 min en coche" },
      { place: "Supermercado", time: "5 min caminando" },
    ],
    photos: [
      u("1567767292278-a4f21aa2d36e"),
      u("1554995207-c18c203602cb"),
      u("1617806118233-18e1de247200"),
      u("1556020685-ae41abfc9365"),
    ],
    location: { lat: 19.0545, lng: -98.2838 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato por semestre escolar",
    available: true,
    availableFrom: "Disponible ahora",
    invoice: true,
  },

  // ═════ Oficinas · Cholula ═════
  {
    id: "oficina-boutique-volcanes",
    type: "oficina",
    zone: "cholula",
    title: "Oficina boutique con vista a los volcanes",
    neighborhood: "San Andrés Cholula",
    badge: "Vista a volcanes",
    rating: 4.93,
    reviews: 14,
    price: 15800,
    deposit: 15800,
    maintenance: 0,
    includedServices: ["Luz", "Agua", "Fibra óptica", "Limpieza semanal"],
    specs: { desks: 5, meetingRoom: "Sala de juntas", m2: 64, parking: 2 },
    summary:
      "Cinco escritorios, sala de juntas con ventanal hacia los volcanes y dos cajones de estacionamiento en un edificio pequeño.",
    description: [
      "Una oficina boutique en el tercer nivel de un edificio de solo cuatro niveles, con ventanales hacia el Popocatépetl y el Iztaccíhuatl.",
      "Tiene cinco escritorios, una sala de juntas para seis personas, lounge de espera y cocineta. Incluye dos cajones de estacionamiento, algo que se agradece mucho en la zona.",
      "Queda a minutos de la Vía Atlixcáyotl y de la Recta a Cholula, así que tus clientes llegan fácil desde Puebla.",
    ],
    amenities: [
      { key: "view", label: "Vista a los volcanes" },
      { key: "parking", label: "2 cajones de estacionamiento" },
      { key: "meeting", label: "Sala de juntas para 6" },
      { key: "wifi", label: "Fibra óptica 500 Mbps" },
      { key: "coffee", label: "Cocineta y lounge" },
      { key: "ac", label: "Aire acondicionado" },
    ],
    nearby: [
      { place: "Vía Atlixcáyotl", time: "5 min en coche" },
      { place: "UDLAP", time: "10 min en coche" },
      { place: "Zócalo de San Andrés", time: "7 min en coche" },
      { place: "Centro Histórico de Puebla", time: "25 min en coche" },
    ],
    photos: [
      u("1524758631624-e2822e304c36"),
      u("1571624436279-b272aff752b5"),
      u("1497366754035-f200968a6e72"),
    ],
    location: { lat: 19.0398, lng: -98.2792 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato mínimo de 12 meses",
    available: true,
    availableFrom: "Disponible ahora",
    invoice: true,
  },
  {
    id: "consultorio-san-pedro",
    type: "oficina",
    zone: "cholula",
    title: "Consultorio u oficina en planta baja",
    neighborhood: "San Pedro Cholula",
    badge: "Lista para operar",
    rating: 4.89,
    reviews: 9,
    price: 7900,
    deposit: 7900,
    maintenance: 0,
    includedServices: ["Agua", "Internet 200 Mbps", "Limpieza de áreas comunes"],
    specs: { desks: 2, meetingRoom: "Recepción", m2: 32 },
    summary:
      "Espacio en planta baja con recepción, baño propio y acceso a calle: funciona igual de bien como consultorio o despacho.",
    description: [
      "Un espacio en planta baja con acceso directo a la calle, muy cerca del zócalo de San Pedro Cholula. Tiene recepción, un privado con ventana y baño propio.",
      "Es ideal para consultorio de psicología, nutrición, despacho jurídico o contable. Los muros ya tienen aislamiento acústico y hay contactos suficientes para tu equipo.",
      "Tus pacientes o clientes encuentran estacionamiento en la calle sin problema y hay transporte público a una cuadra.",
    ],
    amenities: [
      { key: "reception", label: "Área de recepción" },
      { key: "wifi", label: "Internet de 200 Mbps" },
      { key: "desk", label: "2 escritorios" },
      { key: "security", label: "Cortina y alarma" },
      { key: "light", label: "Ventana a jardín" },
      { key: "ac", label: "Minisplit" },
    ],
    nearby: [
      { place: "Zócalo de San Pedro Cholula", time: "5 min caminando" },
      { place: "Gran Pirámide de Cholula", time: "9 min caminando" },
      { place: "Hospital cercano", time: "6 min en coche" },
      { place: "Parada de transporte", time: "1 min caminando" },
    ],
    photos: [
      u("1531973576160-7125cd663d86"),
      u("1462826303086-329426d1aef5"),
      u("1593642532400-2682810df593"),
    ],
    location: { lat: 19.0632, lng: -98.3061 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato mínimo de 12 meses",
    available: true,
    availableFrom: "Disponible ahora",
    invoice: true,
  },
  {
    id: "planta-libre-angelopolis",
    type: "oficina",
    zone: "cholula",
    title: "Oficina de planta libre para equipos",
    neighborhood: "Lomas de Angelópolis, San Andrés Cholula",
    badge: "Recién renovado",
    rating: 4.91,
    reviews: 8,
    price: 32000,
    deposit: 32000,
    maintenance: 2400,
    includedServices: ["Agua", "Internet dedicado", "Vigilancia"],
    specs: { desks: 12, meetingRoom: "2 salas de juntas", m2: 150, parking: 4 },
    summary:
      "150 m² de planta libre con doce estaciones, dos salas de juntas y cuatro cajones de estacionamiento, lista para tu equipo.",
    description: [
      "Una oficina de planta libre recién renovada en Lomas de Angelópolis, pensada para equipos que están creciendo.",
      "Incluye doce estaciones de trabajo, dos salas de juntas (una para doce personas), cocina para el equipo, site de telecomunicaciones y cuatro cajones de estacionamiento.",
      "El edificio tiene vigilancia 24 horas, elevador y planta de luz. Si tu equipo crece, podemos ampliar al nivel contiguo.",
    ],
    amenities: [
      { key: "desk", label: "12 estaciones de trabajo" },
      { key: "meeting", label: "2 salas de juntas" },
      { key: "parking", label: "4 cajones de estacionamiento" },
      { key: "wifi", label: "Internet dedicado simétrico" },
      { key: "security", label: "Vigilancia 24 horas" },
      { key: "ac", label: "Clima central" },
    ],
    nearby: [
      { place: "Vía Atlixcáyotl", time: "4 min en coche" },
      { place: "Centro Comercial Solesta", time: "6 min en coche" },
      { place: "UDLAP", time: "15 min en coche" },
      { place: "Estrella de Puebla", time: "10 min en coche" },
    ],
    photos: [
      u("1577412647305-991150c7d163"),
      u("1582653291997-079a1c04e5a1"),
      u("1504384308090-c894fdcc538d"),
    ],
    location: { lat: 19.0128, lng: -98.2735 },
    mapsUrl: "", // Pega aquí el enlace de Google Maps del inmueble
    minStay: "Contrato mínimo de 24 meses",
    available: true,
    availableFrom: "Disponible a partir del 1 de marzo",
    invoice: true,
  },
]

// ── Utilidades ───────────────────────────────────────────────
export function specsLine(p: Property): string {
  const s = p.specs
  const parts: string[] = []
  if (p.type === "departamento") {
    if (s.bedrooms) parts.push(`${s.bedrooms} rec`)
    if (s.bathrooms) parts.push(`${s.bathrooms} ${s.bathrooms === 1 ? "baño" : "baños"}`)
  } else {
    if (s.desks) parts.push(`${s.desks} ${s.desks === 1 ? "escritorio" : "escritorios"}`)
    if (s.meetingRoom) parts.push(s.meetingRoom)
  }
  parts.push(`${s.m2} m²`)
  return parts.join(" · ")
}

export function whatsappLink(p?: Property): string {
  const text = p
    ? `Hola ${OWNER.name}, me interesa agendar una visita a "${p.title}" en ${p.neighborhood} (${ZONES[p.zone].label}). ¿Qué horarios tienes disponibles?`
    : `Hola ${OWNER.name}, vi tu catálogo de departamentos y oficinas en Puebla y Cholula y me gustaría recibir más información.`
  return `https://wa.me/${OWNER.whatsapp}?text=${encodeURIComponent(text)}`
}

/** "Departamento · 78 m² · Analco" */
export function typeLine(p: Property, distance?: string): string {
  const type = p.type === "departamento" ? "Departamento" : "Oficina"
  return `${type} · ${p.specs.m2} m² · ${distance ?? p.neighborhood}`
}

/** Enlace a Google Maps: el tuyo si lo pegaste en `mapsUrl`, o una búsqueda por coordenadas. */
export function mapsLink(p: Property): string {
  if (p.mapsUrl) return p.mapsUrl
  return `https://www.google.com/maps/search/?api=1&query=${p.location.lat},${p.location.lng}`
}
