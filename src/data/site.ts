/**
 * Datos del sitio en un solo lugar: dominio, correo y preguntas frecuentes.
 * Edita aquí y se actualiza el sitio, el sitemap de JSON-LD y el footer.
 * (El número de WhatsApp y el nombre del dueño están en `OWNER`, en properties.ts)
 */
export const SITE = {
  name: "Hacienda Residencial",
  url: "https://hacienda-residencial.com",
  email: "contacto@hacienda-residencial.com",
}

export const FAQ: { q: string; a: string }[] = [
  {
    q: "¿Qué necesito para rentar?",
    a: "Una identificación oficial y algún comprobante de ingresos o de actividad. Para oficinas, también los datos de la empresa o de la persona que rentará. Los requisitos exactos se confirman con el dueño antes de firmar.",
  },
  {
    q: "¿Cómo funcionan el depósito y el contrato?",
    a: "Cada espacio se renta con contrato por escrito. El monto del depósito aparece en el detalle de cada anuncio y las condiciones se explican con calma antes de firmar.",
  },
  {
    q: "¿Emiten factura?",
    a: "En los espacios marcados como «Facturable» se puede emitir factura. Usa el filtro «Facturable» para verlos y confirma tus datos fiscales por WhatsApp.",
  },
  {
    q: "¿Puedo visitar el espacio antes de rentarlo?",
    a: "Sí. Puedes agendar una visita presencial o, si vienes de fuera de Puebla, una videollamada. Escríbenos por WhatsApp y acordamos el horario.",
  },
  {
    q: "¿Aceptan mascotas? ¿Hay estacionamiento?",
    a: "Depende de cada espacio. El filtro «Con estacionamiento» muestra los que lo incluyen; sobre mascotas, pregúntanos por WhatsApp y te confirmamos.",
  },
]
