import { ContentSection } from '../components/ContentSection'
import { Card } from '../components/Card'
import { EducationalNotice } from '../components/EducationalNotice'
import { FAQAccordion } from '../components/FAQAccordion'
import { MythReality } from '../components/MythReality'
import { ProcessSteps } from '../components/ProcessSteps'
import { SectionHeader } from '../components/SectionHeader'
import { preventionFaqs, preventionMyths, preventionSteps, preventionTopics } from '../data/prevencion'

export function Prevencion() {
  return (
    <>
      <ContentSection title="Prevención y cuidados" lead="Autocuidado acompañado y seguimiento" headingLevel={1}>
        <p>
          El cuidado puede incluir información, seguimiento y conversaciones con profesionales según las necesidades de cada persona.
        </p>
        <EducationalNotice>
          Información general en revisión; no es un plan preventivo individual ni reemplaza la atención profesional.
        </EducationalNotice>
      </ContentSection>

      <ContentSection title="Aspectos del cuidado" lead="Temas que puedes conversar con tu equipo de salud.">
        <SectionHeader title="Acompañamiento informado" subtitle="Las decisiones dependen de cada situación personal." />
        <div className="content-grid content-grid-2">
          {preventionTopics.map((topic) => (
            <Card key={topic.title} title={topic.title} description={topic.description} />
          ))}
        </div>
      </ContentSection>

      <ContentSection title="Preparar una conversación de cuidado">
        <ProcessSteps steps={preventionSteps} />
      </ContentSection>

      <ContentSection title="Mitos y realidades">
        <MythReality items={preventionMyths} />
      </ContentSection>

      <ContentSection title="Preguntas frecuentes">
        <FAQAccordion items={preventionFaqs} />
      </ContentSection>
    </>
  )
}
