import { ContentSection } from '../components/ContentSection'
import { Card } from '../components/Card'
import { EducationalNotice } from '../components/EducationalNotice'
import { FAQAccordion } from '../components/FAQAccordion'
import { MythReality } from '../components/MythReality'
import { ProcessSteps } from '../components/ProcessSteps'
import { activityFaqs, activityMyths, activitySteps, activityTopics } from '../data/actividadFisica'

export function ActividadFisica() {
  return (
    <>
      <ContentSection title="Actividad física" lead="Movimiento y cuidado integral" headingLevel={1}>
        <p>
          Explora información general sobre movimiento cotidiano y cómo conversar sobre actividad física con tu equipo de salud.
        </p>
        <EducationalNotice>
          Contenido educativo general en revisión. No define una rutina individual ni reemplaza recomendaciones profesionales.
        </EducationalNotice>
      </ContentSection>

      <ContentSection title="Opciones para explorar" lead="No existe una única forma adecuada para todas las personas.">
        <div className="content-grid content-grid-2">
          {activityTopics.map((topic) => (
            <Card key={topic.title} title={topic.title} description={topic.description} />
          ))}
        </div>
      </ContentSection>

      <ContentSection title="Cómo iniciar una conversación" lead="Preguntas para llevar a una consulta.">
        <ProcessSteps steps={activitySteps} />
      </ContentSection>

      <ContentSection title="Mitos y realidades">
        <MythReality items={activityMyths} />
      </ContentSection>

      <ContentSection title="Preguntas frecuentes">
        <FAQAccordion items={activityFaqs} />
      </ContentSection>
    </>
  )
}
