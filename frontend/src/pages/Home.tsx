import { Link } from 'react-router-dom'
import { ContentSection } from '../components/ContentSection'
import { CategoryCard } from '../components/CategoryCard'
import { LearningCard } from '../components/LearningCard'
import { ChatPreview } from '../components/ChatPreview'
import { Button } from '../components/Button'

export function Home() {
  return (
    <>
      <section className="hero-section" aria-label="Hero">
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 420px' }}>
            <div className="small" style={{ fontWeight: 700, color: 'var(--color-secondary)' }}>
              EDUCACIÓN EN SALUD
            </div>
            <h1 style={{ marginTop: '0.5rem', fontSize: '2rem' }}>Comprende la diabetes. Aprende a cuidarte.</h1>
            <p className="small" style={{ marginTop: '0.75rem' }}>
              Información educativa sobre Diabetes Mellitus Tipo 2 y orientación inteligente para ayudarte a
              comprender mejor la enfermedad y sus cuidados.
            </p>

            <div className="actions" style={{ marginTop: '1rem' }}>
              <Link to="/diabetes" className="btn primary">
                Explorar información
              </Link>
              <Link to="/chat" className="btn secondary">
                Hablar con el asistente
              </Link>
            </div>
          </div>

          <div style={{ flex: '0 0 360px' }}>
            <div style={{ borderRadius: '12px', padding: '1rem', background: 'linear-gradient(135deg, #fff, #f6fbff)' }}>
              <h3 style={{ marginTop: 0 }}>¿Tienes una pregunta?</h3>
              <p className="small">Nuestro asistente puede ayudarte a encontrar información educativa.</p>
              <div style={{ marginTop: '1rem' }}>
                <Button variant="primary" onClick={() => {}}>
                  Hablar con el asistente
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContentSection title="Conocer es el primer paso" lead="La información es la base del autocuidado.">
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 320px' }}>
          <div>
            <p>
              La Diabetes Mellitus Tipo 2 es una condición que requiere conocimiento, seguimiento y hábitos de
              autocuidado. Comprender sus características permite tomar decisiones informadas y conversar mejor con
              los profesionales de salud.
            </p>
          </div>

          <aside>
            <div className="card">
              <h4 style={{ marginTop: 0 }}>Aviso educativo</h4>
              <p className="small">La información aquí presentada es de carácter educativo y no reemplaza a un profesional médico.</p>
            </div>
          </aside>
        </div>
      </ContentSection>

      <ContentSection title="Explora nuestros contenidos" lead="Encuentra información organizada para aprender">
        <div className="categories-grid" style={{ marginTop: '1rem' }}>
          <CategoryCard title="Diabetes Mellitus Tipo 2" description="Conoce qué es, cómo se desarrolla, factores relacionados, síntomas y aspectos importantes de su control." to="/diabetes" />
          <CategoryCard title="Tratamientos" description="Conoce de manera general los principales enfoques utilizados para el manejo de la Diabetes Mellitus Tipo 2." to="/tratamientos" color="#26A69A" />
          <CategoryCard title="Alimentación" description="Aprende conceptos relacionados con alimentación equilibrada, grupos de alimentos y hábitos saludables." to="/alimentacion" color="#F59E0B" />
          <CategoryCard title="Actividad física" description="Conoce los beneficios de mantenerse físicamente activo y algunas recomendaciones generales." to="/actividad" color="#16A34A" />
          <CategoryCard title="Prevención y cuidados" description="Conoce prácticas generales de autocuidado y aspectos importantes para el seguimiento de la salud." to="/prevencion" color="#125EA8" />
          <CategoryCard title="Preguntas frecuentes" description="Encuentra respuestas educativas a preguntas comunes sobre Diabetes Mellitus Tipo 2." to="/faq" color="#64748B" />
        </div>
      </ContentSection>

      <ContentSection title="¿Por qué es importante conocerla?">
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="card">
            <h4>01 — Comprender</h4>
            <p className="small">Conocer los conceptos básicos permite entender mejor la información relacionada con la enfermedad.</p>
          </div>
          <div className="card">
            <h4>02 — Prevenir</h4>
            <p className="small">Conocer factores relacionados con la salud puede favorecer hábitos de autocuidado.</p>
          </div>
          <div className="card">
            <h4>03 — Cuidar</h4>
            <p className="small">El conocimiento puede ayudar a incorporar prácticas saludables y seguimiento adecuado.</p>
          </div>
          <div className="card">
            <h4>04 — Consultar</h4>
            <p className="small">La información educativa no reemplaza la valoración de profesionales de salud.</p>
          </div>
        </div>
      </ContentSection>

      <ContentSection title="Aprende a tu ritmo" lead="Resuelve dudas y descubre conceptos básicos de manera sencilla.">
        <div className="learning-grid" style={{ marginTop: '1rem' }}>
          <LearningCard title="¿Qué es la glucosa?" text="Breve explicación sobre la glucosa y su papel en el organismo." />
          <LearningCard title="¿Qué es la Diabetes Tipo 2?" text="Descripción introductoria breve y clara." />
          <LearningCard title="¿Por qué la actividad física?" text="Beneficios generales y consideraciones básicas." />
          <LearningCard title="Alimentación equilibrada" text="Principios básicos para una dieta balanceada." />
        </div>
      </ContentSection>

      <ContentSection title="¿Tienes una pregunta?">
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 360px' }}>
          <div>
            <p className="small">Diabetes Educa IA puede ayudarte a encontrar información educativa sobre Diabetes Mellitus Tipo 2.</p>
            <div style={{ marginTop: '1rem' }}>
              <Link to="/chat" className="btn primary">
                Hablar con el asistente
              </Link>
            </div>
          </div>

          <div>
            <ChatPreview />
          </div>
        </div>
        <div style={{ marginTop: '0.75rem' }} className="small">
          <strong>Aviso:</strong> El asistente proporciona información educativa y no sustituye la valoración de profesionales de la salud.
        </div>
      </ContentSection>

      <ContentSection title="Información respaldada" lead="Fuentes y recursos">
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="card">
            <h4>Fuente científica</h4>
          </div>
          <div className="card">
            <h4>Guía clínica</h4>
          </div>
          <div className="card">
            <h4>Recurso educativo</h4>
          </div>
        </div>
      </ContentSection>

      <ContentSection title="Empieza a aprender sobre Diabetes Mellitus Tipo 2">
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <p className="small">Explora información educativa o conversa con nuestro asistente.</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Link to="/diabetes" className="btn secondary">
              Explorar información
            </Link>
            <Link to="/chat" className="btn primary">
              Preguntar al asistente
            </Link>
          </div>
        </div>
      </ContentSection>
    </>
  )
}
