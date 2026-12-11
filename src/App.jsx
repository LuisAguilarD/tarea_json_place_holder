import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { DetalleUsuarioPage } from './pages/DetalleUsuarioPage'
import { InicioPage } from './pages/InicioPage'
import { PublicacionesPage } from './pages/PublicacionesPage'
import { UsuariosPage } from './pages/UsuariosPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<InicioPage />} />
          <Route path="/usuarios" element={<UsuariosPage />} />
          <Route path="/usuarios/:id" element={<DetalleUsuarioPage />} />
          <Route path="/publicaciones" element={<PublicacionesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
