import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { EducationalNotice } from '../components/EducationalNotice'
import { MythReality } from '../components/MythReality'
import { ProcessSteps } from '../components/ProcessSteps'
import { SectionHeader } from '../components/SectionHeader'
import { SourceReference } from '../components/SourceReference'
import {
  adherencePoints,
  followUpSteps,
  lifestyleHabits,
  medicationTypes,
  pillars,
  treatmentMyths,
  treatmentQuestions
} from '../data/tratamientos'

export function Tratamientos() {
  return (
    <>
      <section className="hero-section" aria-label="Introducción al tratamiento integral">
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 420px' }}>
            <p className="small" style={{ fontWeight: 700, color: 'var(--color-secondary)', letterSpacing: '0.08em' }}>
              TRATAMIENTO Y MANEJO
            </p>
            <h1 style={{ marginTop: '0.5rem', fontSize: '2rem' }}>El cuidado de la Diabetes Tipo 2 es integral</h1>
            <p style={{ maxWidth: '38rem' }}>
              El manejo de la Diabetes Mellitus Tipo 2 puede incluir cambios en el estilo de vida, seguimiento profesional y, cuando corresponde, tratamiento farmacológico indicado por profesionales de salud.
            </p>
            <div className="actions">
              <Link to="/alimentacion" className="btn primary">Conocer hábitos saludables</Link>
              <Link to="/chat" className="btn secondary">Hablar con el asistente</Link>
            </div>
          </div>
          <div aria-hidden="true" style={{ flex: '0 1 320px', minWidth: '260px' }}>
            <div style={{ position: 'relative', minHeight: '190px', padding: '1.25rem', borderRadius: '16px', background: 'linear-gradient(135deg, #e5f3ff, #e9faf6)', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(38, 166, 154, 0.16)', top: '-50px', right: '-25px' }} />
              <div style={{ position: 'relative', display: 'grid', gap: '0.7rem', alignContent: 'center', minHeight: '160px' }}>
                <span className="small">Plan de cuidado</span>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><span style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--color-primary)' }} /><span style={{ height: '4px', flex: 1, background: 'var(--color-primary)', borderRadius: '4px' }} /></div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><span style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--color-secondary)' }} /><span style={{ height: '4px', width: '58%', background: 'var(--color-secondary)', borderRadius: '4px' }} /></div>
                <span className="small">Acompañamiento profesional</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EducationalNotice>Esta información es educativa y general. Las decisiones sobre tratamiento deben realizarse con profesionales de la salud según las características y necesidades de cada persona.</EducationalNotice>

      <section className="card" aria-label="Qué significa tratar la Diabetes Tipo 2">
        <SectionHeader title="¿Qué significa tratar la Diabetes Tipo 2?" />
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 320px' }}>
            <p>El manejo busca ayudar a controlar la enfermedad y reducir riesgos asociados mediante un plan de cuidado continuo.</p>
            <p>Este plan puede involucrar hábitos, seguimiento profesional y, cuando corresponde, tratamiento farmacológico. Sus componentes dependen de las características y necesidades de cada persona.</p>
          </div>
          <div style={{ flex: '1 1 240px' }}><Card title="Idea central" description="El tratamiento es integral y debe adaptarse a cada persona." /></div>
        </div>
      </section>

      <section className="card" aria-label="Un enfoque integral"><SectionHeader title="Un enfoque integral" subtitle="El cuidado puede reunir diferentes pilares que se complementan." /><div className="categories-grid">{pillars.map((pillar) => <div key={pillar.id} style={{ display: 'flex', flexDirection: 'column' }}><Card title={`${pillar.id} ${pillar.title}`} description={pillar.description} />{pillar.to && <Link to={pillar.to} className="btn outline" style={{ alignSelf: 'flex-start', marginTop: '0.75rem' }}>{pillar.action}</Link>}</div>)}</div></section>

      <section className="card" aria-label="Hábitos y estilo de vida"><SectionHeader title="Hábitos y estilo de vida" subtitle="Estos aspectos pueden formar parte de una conversación educativa sobre el cuidado." /><div className="learning-grid">{lifestyleHabits.map((habit) => <Card key={habit} title={habit} description="Puede integrarse al plan de cuidado según las circunstancias individuales." />)}</div></section>

      <section className="card" aria-label="Medicamentos y tratamiento farmacológico"><SectionHeader title="Medicamentos y tratamiento farmacológico" subtitle="Una explicación general, sin sustituir la orientación profesional." /><p>Dependiendo de las características de cada persona, los profesionales de salud pueden considerar diferentes medicamentos para el manejo de la Diabetes Tipo 2.</p><div className="categories-grid">{medicationTypes.map((medication) => <Card key={medication.title} title={medication.title} description={medication.description} />)}</div></section>

      <section className="card" aria-label="No modifiques tu tratamiento por tu cuenta" style={{ borderLeft: '5px solid var(--color-warning)' }}><SectionHeader title="No modifiques tu tratamiento por tu cuenta" /><p>Los medicamentos para la Diabetes Tipo 2 deben utilizarse según las indicaciones de los profesionales responsables de tu atención.</p><Button variant="outline" type="button" disabled>Consultar con un profesional</Button></section>

      <section className="card" aria-label="Importancia del seguimiento"><SectionHeader title="¿Por qué es importante el seguimiento?" subtitle="El acompañamiento permite revisar el plan de cuidado con el paso del tiempo." /><ProcessSteps steps={followUpSteps} /></section>

      <section className="card" aria-label="Seguir el plan de cuidado"><SectionHeader title="Seguir el plan de cuidado" subtitle="Mantener continuidad ayuda a llevar a cabo lo acordado con profesionales." /><div className="learning-grid">{adherencePoints.map((point) => <Card key={point.title} title={point.title} description={point.description} />)}</div></section>

      <section className="card" aria-label="Cuándo buscar orientación profesional"><SectionHeader title="¿Cuándo buscar orientación profesional?" /><p>Es importante buscar orientación ante síntomas nuevos, cambios importantes en el estado de salud, dificultades con el tratamiento o dudas sobre medicamentos.</p><EducationalNotice>Un profesional puede valorar tu situación y orientar los siguientes pasos de cuidado.</EducationalNotice></section>

      <section className="card" aria-label="Mitos sobre el tratamiento"><SectionHeader title="Mitos sobre el tratamiento" subtitle="Revisemos algunas ideas frecuentes desde una perspectiva educativa." /><MythReality items={treatmentMyths} /></section>

      <section className="card" aria-label="Preguntas sobre tratamientos"><SectionHeader title="Preguntas sobre tratamientos" /><div className="learning-grid">{treatmentQuestions.map((question) => <Link key={question} to="/faq" style={{ textDecoration: 'none' }}><Card title={question} description="Consulta más información en preguntas frecuentes." /></Link>)}</div></section>

      <section className="card" aria-label="Acceso al asistente educativo"><SectionHeader title="¿Tienes dudas sobre algún concepto?" /><p>Diabetes Educa IA puede ayudarte a comprender conceptos generales relacionados con el manejo de la Diabetes Tipo 2.</p><Link to="/chat" className="btn primary">Preguntar al asistente</Link></section>

      <section className="card" aria-label="Fuentes"><SectionHeader title="Fuentes" subtitle="Espacio preparado para incorporar referencias verificadas." /><SourceReference sources={['Fuente científica: pendiente de completar con una referencia verificada.', 'Guía clínica: pendiente de completar con una referencia verificada.', 'Recurso educativo: pendiente de completar con una referencia verificada.']} /></section>
    </>
  )
}
