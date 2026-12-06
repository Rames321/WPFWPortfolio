import { Navigate, Route, Routes } from 'react-router'
import ProjectDetailPagina from './pages/ProjectDetailPagina.jsx'
import ProjectenPagina from './pages/ProjectenPagina.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/projecten" />} />
      <Route path="/projecten" element={<ProjectenPagina />} />
      <Route path="/projecten/:id" element={<ProjectDetailPagina />} />
    </Routes>
  )
}

export default App
