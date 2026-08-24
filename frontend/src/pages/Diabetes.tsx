import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { EducationalNotice } from '../components/EducationalNotice'
import { MythReality } from '../components/MythReality'
import { ProcessSteps } from '../components/ProcessSteps'
import { SectionHeader } from '../components/SectionHeader'
import { SourceReference } from '../components/SourceReference'
import { factors, myths, processSteps, quickFaqs, symptoms } from '../data/diabetes'

export function Diabetes() {
  return (
    <>
      <section className="hero-section" aria-label="Introducción a la Diabetes Mellitus Tipo 2">
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 420px' }}>
            <p className="small" style={{ fontWeight: 700, color: 'var(--color-secondary)', letterSpacing: '0.08em' }}>
              DIABETES MELLITUS TIPO 2
            </p>
            <h1 id="diabetes-title" style={{ marginTop: '0.5rem', fontSize: '2rem' }}>
              Comprende la Diabetes Mellitus Tipo 2
            </h1>
            <p style={{ maxWidth: '38rem' }}>
              Conoce qué es, cómo se relaciona con la glucosa, cuáles son algunos factores asociados y por qué es importante el seguimiento de la salud.
            </p>
          </div>
          <div aria-hidden="true" style={{ flex: '0 1 320px', minWidth: '260px' }}>
            <div style={{ position: 'relative', minHeight: '190px', padding: '1.25rem', borderRadius: '16px', background: 'linear-gradient(135deg, #e5f3ff, #e9faf6)', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(25, 118, 210, 0.12)', top: '-55px', right: '-25px' }} />
              <div style={{ position: 'relative', display: 'grid', gap: '0.75rem', alignContent: 'center', minHeight: '160px' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><span style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--color-primary)' }} /><span className="small">Glucosa en la sangre</span></div>
                <div style={{ height: '3px', width: '72%', background: 'var(--color-secondary)', borderRadius: '4px' }} />
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'flex-end' }}><span className="small">Seguimiento de la salud</span><span style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--color-secondary)' }} /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EducationalNotice>El contenido de esta sección tiene fines educativos e informativos. No sustituye el diagnóstico, tratamiento ni la valoración de profesionales de la salud.</EducationalNotice>

      <section className="card" aria-label="Qué es la Diabetes Mellitus Tipo 2">
        <SectionHeader title="¿Qué es la Diabetes Mellitus Tipo 2?" />
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 320px' }}>
            <p>La Diabetes Mellitus Tipo 2 es una condición de salud en la que el organismo tiene dificultades para regular la glucosa en la sangre.</p>
            <p>La glucosa es una fuente de energía para las células. La insulina participa en el proceso que permite que las células utilicen esa glucosa.</p>
            <p>Cuando el organismo no utiliza la insulina adecuadamente, el control de la glucosa puede alterarse. Existen múltiples factores involucrados y cada persona requiere una valoración individual.</p>
          </div>
          <div style={{ flex: '1 1 240px' }}>
            <Card title="Una idea clave" description="Comprender la relación entre glucosa e insulina ayuda a interpretar mejor la información sobre esta condición." />
          </div>
        </div>
      </section>

      <section className="card" aria-label="Qué ocurre en el organismo"><SectionHeader title="¿Qué ocurre en el organismo?" subtitle="Una mirada general al proceso relacionado con la glucosa." /><ProcessSteps steps={processSteps} /></section>

      <section className="card" aria-label="Factores asociados"><SectionHeader title="Factores asociados" subtitle="La Diabetes Tipo 2 puede relacionarse con múltiples factores." /><div className="categories-grid">{factors.map((factor) => <Card key={factor} title={factor} description="Puede estar asociado con la salud metabólica de distintas maneras." />)}</div></section>

      <section className="card" aria-label="Algunas señales que pueden aparecer"><SectionHeader title="Algunas señales que pueden aparecer" subtitle="Estos signos no se presentan igual en todas las personas." /><div className="learning-grid">{symptoms.map((symptom) => <Card key={symptom} title={symptom} />)}</div><p className="small" style={{ marginTop: '1rem' }}>Estos signos pueden tener diferentes causas. La presencia de uno o varios síntomas no permite establecer un diagnóstico por sí sola.</p></section>

      <section className="card" aria-label="Cómo se identifica"><SectionHeader title="¿Cómo se identifica?" /><p>El diagnóstico requiere valoración de profesionales de la salud y las pruebas correspondientes.</p><EducationalNotice>Si tienes dudas sobre tus niveles de glucosa o presentas síntomas, consulta con un profesional de salud.</EducationalNotice></section>

      <section className="card" aria-label="Importancia del seguimiento"><SectionHeader title="¿Por qué es importante el seguimiento?" subtitle="El cuidado continuo permite atender distintos aspectos de la salud de manera oportuna." /><div className="learning-grid">{['Salud cardiovascular', 'Riñones', 'Ojos', 'Nervios', 'Pies'].map((area) => <Card key={area} title={area} description="Es un aspecto que puede formar parte de la conversación con profesionales de salud." />)}</div></section>

      <section className="card" aria-label="Cuidado integral"><SectionHeader title="El cuidado es integral" subtitle="Distintos hábitos y espacios de apoyo pueden formar parte del cuidado de la salud." /><div className="categories-grid"><Link to="/alimentacion" style={{ textDecoration: 'none' }}><Card title="Alimentación" description="Explora conceptos sobre alimentación equilibrada." /></Link><Link to="/actividad" style={{ textDecoration: 'none' }}><Card title="Actividad física" description="Conoce la importancia de mantenerse activo." /></Link><Card title="Seguimiento profesional" description="La orientación profesional ayuda a valorar cada situación de forma individual." /><Link to="/prevencion" style={{ textDecoration: 'none' }}><Card title="Autocuidado" description="Aprende prácticas generales para el cuidado cotidiano." /></Link></div></section>

      <section className="card" aria-label="Mitos y realidades"><SectionHeader title="Mitos y realidades" subtitle="Revisemos algunas ideas frecuentes con una mirada educativa." /><MythReality items={myths} /></section>

      <section className="card" aria-label="Preguntas frecuentes relacionadas"><SectionHeader title="¿Todavía tienes dudas?" /><div className="learning-grid">{quickFaqs.map((question) => <Link key={question} to="/faq" style={{ textDecoration: 'none' }}><Card title={question} description="Consulta más información en preguntas frecuentes." /></Link>)}</div></section>

      <section className="card" aria-label="Fuentes"><SectionHeader title="Fuentes" subtitle="Espacio preparado para incorporar referencias verificadas." /><SourceReference sources={['Fuente científica: pendiente de completar con una referencia verificada.', 'Guía clínica: pendiente de completar con una referencia verificada.', 'Recurso educativo: pendiente de completar con una referencia verificada.']} /></section>

      <section className="card" aria-label="Acceso al asistente educativo"><SectionHeader title="¿Quieres saber más?" /><p>Nuestro asistente educativo puede ayudarte a encontrar información relacionada con Diabetes Mellitus Tipo 2.</p><Link to="/chat" className="btn primary">Hablar con Diabetes Educa IA</Link></section>
    </>
  )
}
