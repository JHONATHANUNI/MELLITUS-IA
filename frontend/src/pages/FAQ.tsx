import { ContentSection } from '../components/ContentSection'
import { FAQAccordion } from '../components/FAQAccordion'

const sample = [
  { q: '¿Qué es la diabetes?', a: 'Breve respuesta introductoria (pendiente).' },
  { q: '¿Cómo controlar la glucosa?', a: 'Consejos generales (pendiente).' },
]

export function FAQ() {
  return (
    <ContentSection title="Preguntas frecuentes" lead="Dudas comunes">
      <FAQAccordion items={sample} />
    </ContentSection>
  )
}
