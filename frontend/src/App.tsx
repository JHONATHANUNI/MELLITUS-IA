import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Chat } from './pages/Chat'
import { Home } from './pages/Home'
import { Register } from './pages/Register'
import { Diabetes } from './pages/Diabetes'
import { Tratamientos } from './pages/Tratamientos'
import { Alimentacion } from './pages/Alimentacion'
import { ActividadFisica } from './pages/ActividadFisica'
import { Prevencion } from './pages/Prevencion'
import { FAQ } from './pages/FAQ'
import { NotFound } from './pages/NotFound'
import { MainLayout } from './layouts/MainLayout'

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diabetes" element={<Diabetes />} />
          <Route path="/tratamientos" element={<Tratamientos />} />
          <Route path="/alimentacion" element={<Alimentacion />} />
          <Route path="/actividad" element={<ActividadFisica />} />
          <Route path="/prevencion" element={<Prevencion />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}

export default App
