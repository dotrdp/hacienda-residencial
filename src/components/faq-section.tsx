import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { FAQ } from "@/data/site"

export function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="mx-auto mt-20 max-w-[760px]">
      <h2 id="faq-title" className="text-xl font-semibold tracking-[-0.02em]">
        Preguntas frecuentes
      </h2>
      <p className="mt-2 text-sm text-[#717171]">
        Departamentos y oficinas en renta en el Centro de Puebla y Cholula, con trato directo con el dueño.
      </p>
      <Accordion type="single" collapsible className="mt-5">
        {FAQ.map((item, i) => (
          <AccordionItem key={item.q} value={`faq-${i}`}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
