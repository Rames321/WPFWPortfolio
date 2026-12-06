import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import BlogpostDetailPagina from './pages/BlogpostDetailPagina.jsx'
import BlogpostsPagina from './pages/BlogpostsPagina.jsx'
import NietGevondenPagina from './pages/NietGevondenPagina.jsx'
import ProjectDetailPagina from './pages/ProjectDetailPagina.jsx'
import ProjectenPagina from './pages/ProjectenPagina.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/projecten" replace />} />
        <Route path="/projecten" element={<ProjectenPagina />} />
        <Route path="/projecten/:id" element={<ProjectDetailPagina />} />
        <Route path="/blog" element={<BlogpostsPagina />} />
        <Route path="/blog/:id" element={<BlogpostDetailPagina />} />
        <Route path="*" element={<NietGevondenPagina />} />
      </Route>
    </Routes>
  )
}

export default App
