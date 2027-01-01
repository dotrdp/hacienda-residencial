import path from "node:path"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

import { OWNER, ZONES, properties } from "./src/data/properties"
import { FAQ, SITE } from "./src/data/site"

/** Genera el JSON-LD (organización, listado de rentas y FAQ) desde src/data para que nunca se desincronice. */
function seoJsonLd(): Plugin {
  return {
    name: "seo-json-ld",
    transformIndexHtml() {
      const available = properties.filter((p) => p.available)
      const graph = [
        {
          "@type": "RealEstateAgent",
          "@id": `${SITE.url}/#organization`,
          name: SITE.name,
          url: `${SITE.url}/`,
          image: `${SITE.url}/og.png`,
          email: SITE.email,
          areaServed: [
            { "@type": "City", name: "Puebla" },
            { "@type": "City", name: "San Andrés Cholula" },
            { "@type": "City", name: "San Pedro Cholula" },
          ],
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: `+${OWNER.whatsapp}`,
            availableLanguage: "es-MX",
            url: `https://wa.me/${OWNER.whatsapp}`,
          },
        },
        {
          "@type": "ItemList",
          name: "Departamentos y oficinas en renta en Puebla y Cholula",
          numberOfItems: available.length,
          itemListElement: available.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Offer",
              url: `${SITE.url}/?espacio=${p.id}`,
              price: p.price,
              priceCurrency: "MXN",
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: p.price,
                priceCurrency: "MXN",
                unitText: "MONTH",
              },
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": p.type === "departamento" ? "Apartment" : "Accommodation",
                name: p.title,
                description: p.summary,
                image: p.photos[0],
                geo: { "@type": "GeoCoordinates", latitude: p.location.lat, longitude: p.location.lng },
                floorSize: { "@type": "QuantitativeValue", value: p.specs.m2, unitCode: "MTK" },
                address: {
                  "@type": "PostalAddress",
                  addressLocality: p.neighborhood,
                  addressRegion: "Puebla",
                  addressCountry: "MX",
                },
                containedInPlace: { "@type": "Place", name: ZONES[p.zone].label },
              },
            },
          })),
        },
        {
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ]
      return [
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
          injectTo: "head",
        },
      ]
    },
  }
}

export default defineConfig({
  plugins: [react(), seoJsonLd()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          motion: ["motion/react"],
        },
      },
    },
  },
})
