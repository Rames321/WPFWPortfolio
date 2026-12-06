import { Navigate, Route, Routes } from 'react-router'
import BlogpostDetailPagina from './pages/BlogpostDetailPagina.jsx'
import BlogpostsPagina from './pages/BlogpostsPagina.jsx'
import ProjectDetailPagina from './pages/ProjectDetailPagina.jsx'
import ProjectenPagina from './pages/ProjectenPagina.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/projecten" />} />
      <Route path="/projecten" element={<ProjectenPagina />} />
      <Route path="/projecten/:id" element={<ProjectDetailPagina />} />
      <Route path="/blog" element={<BlogpostsPagina />} />
      <Route path="/blog/:id" element={<BlogpostDetailPagina />} />
    </Routes>
  )
}

export default App
