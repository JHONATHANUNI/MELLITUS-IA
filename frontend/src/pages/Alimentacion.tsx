import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { EducationalNotice } from '../components/EducationalNotice'
import { FAQAccordion } from '../components/FAQAccordion'
import { MythReality } from '../components/MythReality'
import { SectionHeader } from '../components/SectionHeader'
import { SourceReference } from '../components/SourceReference'
import {
  dailyTips,
  foodFaqs,
  foodGroups,
  foodMyths,
  helpfulHabits,
  labelElements,
  mealPlanning,
  principles
} from '../data/alimentacion'

export function Alimentacion() {
  return (
    <>
      <section className="hero-section" aria-label="Introducción a la alimentación y la Diabetes Mellitus Tipo 2">
        <div className="education-hero-content">
          <div className="education-hero-copy">
            <p className="small education-eyebrow">ALIMENTACIÓN Y CUIDADO</p>
            <h1>Alimentación y Diabetes Mellitus Tipo 2</h1>
            <p>Una alimentación equilibrada puede formar parte del manejo integral de la Diabetes Mellitus Tipo 2, junto con hábitos sostenibles y acompañamiento profesional.</p>
            <Link to="#principios" className="btn primary">Continuar aprendiendo</Link>
          </div>
          <div className="food-hero-visual" aria-hidden="true">
            <div className="food-orbit food-orbit-large" />
            <div className="food-orbit food-orbit-small" />
            <div className="food-hero-center">+</div>
            <span className="food-label food-label-one">Variedad</span>
            <span className="food-label food-label-two">Equilibrio</span>
            <span className="food-label food-label-three">Cuidado</span>
          </div>
        </div>
      </section>

      <EducationalNotice>
        La información tiene fines educativos y no sustituye la orientación de profesionales de salud. Las necesidades alimentarias pueden variar entre personas; esta página no proporciona dietas personalizadas.
      </EducationalNotice>

      <section className="card" aria-label="Por qué es importante la alimentación">
        <SectionHeader title="¿Por qué es importante la alimentación?" subtitle="Los hábitos alimentarios forman parte del cuidado integral." />
        <div className="education-split">
          <div>
            <p>La alimentación se relaciona con la glucosa y con la energía que el organismo obtiene de los alimentos. También puede acompañar objetivos generales como mantener un peso saludable y cuidar la salud cardiovascular.</p>
            <p>No existe una única forma de alimentarse que funcione igual para todas las personas. La variedad, el equilibrio y la sostenibilidad pueden orientar conversaciones sobre hábitos de cuidado.</p>
          </div>
          <Card title="Una mirada integral" description="La alimentación es un componente del cuidado, junto con la actividad física, el seguimiento profesional y otros hábitos." />
        </div>
      </section>

      <section id="principios" className="card" aria-label="Principios de una alimentación equilibrada">
        <SectionHeader title="Principios de una alimentación equilibrada" subtitle="Ideas generales para observar los hábitos con equilibrio y sin extremos." />
        <div className="categories-grid">{principles.map((item) => <Card key={item.title} title={item.title} description={item.description} />)}</div>
      </section>

      <section className="card" aria-label="Grupos de alimentos">
        <SectionHeader title="Grupos de alimentos" subtitle="Cada grupo puede aportar distintas características dentro de una alimentación variada." />
        <div className="categories-grid">{foodGroups.map((item) => <Card key={item.title} title={item.title} description={item.description} />)}</div>
      </section>

      <section className="card" aria-label="Hábitos que pueden ayudar">
        <SectionHeader title="Hábitos que pueden ayudar" subtitle="Recomendaciones educativas generales para reflexionar sobre el día a día." />
        <div className="learning-grid">{helpfulHabits.map((item) => <Card key={item.title} title={item.title} description={item.description} />)}</div>
      </section>

      <section className="card" aria-label="Lectura de etiquetas">
        <SectionHeader title="Lectura de etiquetas" subtitle="Una guía sencilla para identificar información en los envases." />
        <div className="label-reading-grid">{labelElements.map((item, index) => <Card key={item.title} title={`${String(index + 1).padStart(2, '0')} ${item.title}`} description={item.description} />)}</div>
      </section>

      <section className="card" aria-label="Planificación de las comidas">
        <SectionHeader title="Planificación de las comidas" subtitle="Organizarse puede ayudar a construir hábitos que se puedan sostener." />
        <div className="categories-grid">{mealPlanning.map((item) => <Card key={item.title} title={item.title} description={item.description} />)}</div>
      </section>

      <section className="card" aria-label="Bebidas y consumo consciente">
        <SectionHeader title="Bebidas y consumo consciente" />
        <div className="education-split">
          <p>El agua puede formar parte habitual de la hidratación. Observar el contenido de azúcares añadidos y el tamaño de las porciones puede ayudar a tomar decisiones informadas sobre distintas bebidas.</p>
          <Card title="Elegir con información" description="Las preferencias, necesidades y circunstancias pueden variar. Las dudas específicas pueden conversarse con un profesional de salud." />
        </div>
      </section>

      <section className="card" aria-label="Consejos para el día a día">
        <SectionHeader title="Consejos para el día a día" subtitle="Pequeñas decisiones pueden apoyar una relación más consciente con la alimentación." />
        <div className="learning-grid">{dailyTips.map((item) => <Card key={item.title} title={item.title} description={item.description} />)}</div>
      </section>

      <section className="card" aria-label="Mitos y realidades sobre alimentación">
        <SectionHeader title="Mitos y realidades" subtitle="Revisemos ideas frecuentes sin prohibiciones absolutas ni extremismos." />
        <MythReality items={foodMyths} />
      </section>

      <section className="card" aria-label="Preguntas frecuentes sobre alimentación">
        <SectionHeader title="Preguntas frecuentes" subtitle="Respuestas generales sobre alimentación y Diabetes Mellitus Tipo 2." />
        <FAQAccordion items={foodFaqs} />
      </section>

      <section className="card" aria-label="Fuentes de alimentación">
        <SectionHeader title="Fuentes" subtitle="Espacio preparado para incorporar referencias verificadas." />
        <SourceReference sources={['Fuente científica: pendiente de completar con una referencia verificada.', 'Guía clínica: pendiente de completar con una referencia verificada.', 'Recurso educativo: pendiente de completar con una referencia verificada.']} />
      </section>

      <section className="card" aria-label="Acceso al asistente educativo">
        <SectionHeader title="¿Tienes preguntas sobre alimentación?" />
        <p>El chat disponible es un prototipo local de respuestas generales; no consulta fuentes ni ofrece recomendaciones personales.</p>
        <Link to="/chat" className="btn primary">Abrir prototipo de chat</Link>
      </section>
    </>
  )
}
