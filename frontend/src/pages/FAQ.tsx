import { ContentSection } from '../components/ContentSection'
import { FAQAccordion } from '../components/FAQAccordion'
import { EducationalNotice } from '../components/EducationalNotice'
import { commonFaqs } from '../data/faq'

export function FAQ() {
  return (
    <>
      <ContentSection title="Preguntas frecuentes" lead="Respuestas informativas sobre el alcance de la plataforma" headingLevel={1}>
        <EducationalNotice>
          Respuestas generales en revisión editorial. No ofrecen diagnóstico, tratamiento ni recomendaciones personalizadas.
        </EducationalNotice>
      </ContentSection>
      <ContentSection title="Dudas comunes">
        <FAQAccordion items={commonFaqs} />
      </ContentSection>
    </>
  )
}
