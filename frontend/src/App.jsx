import { Navigate, Route, Routes } from 'react-router'
import AlleenBewerkers from './components/AlleenBewerkers.jsx'
import Layout from './components/Layout.jsx'
import BlogpostBewerkenPagina from './pages/BlogpostBewerkenPagina.jsx'
import BlogpostDetailPagina from './pages/BlogpostDetailPagina.jsx'
import BlogpostNieuwPagina from './pages/BlogpostNieuwPagina.jsx'
import BlogpostsPagina from './pages/BlogpostsPagina.jsx'
import InloggenPagina from './pages/InloggenPagina.jsx'
import NietGevondenPagina from './pages/NietGevondenPagina.jsx'
import ProjectBewerkenPagina from './pages/ProjectBewerkenPagina.jsx'
import ProjectDetailPagina from './pages/ProjectDetailPagina.jsx'
import ProjectenPagina from './pages/ProjectenPagina.jsx'
import ProjectNieuwPagina from './pages/ProjectNieuwPagina.jsx'
import RegistrerenPagina from './pages/RegistrerenPagina.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/projecten" replace />} />
        <Route path="/projecten" element={<ProjectenPagina />} />
        <Route path="/projecten/:id" element={<ProjectDetailPagina />} />
        <Route path="/projecten/nieuw" element={<AlleenBewerkers><ProjectNieuwPagina /></AlleenBewerkers>} />
        <Route path="/projecten/:id/bewerken" element={<AlleenBewerkers><ProjectBewerkenPagina /></AlleenBewerkers>} />
        <Route path="/blog" element={<BlogpostsPagina />} />
        <Route path="/blog/:id" element={<BlogpostDetailPagina />} />
        <Route path="/blog/nieuw" element={<AlleenBewerkers><BlogpostNieuwPagina /></AlleenBewerkers>} />
        <Route path="/blog/:id/bewerken" element={<AlleenBewerkers><BlogpostBewerkenPagina /></AlleenBewerkers>} />
        <Route path="/inloggen" element={<InloggenPagina />} />
        <Route path="/registreren" element={<RegistrerenPagina />} />
        <Route path="*" element={<NietGevondenPagina />} />
      </Route>
    </Routes>
  )
}

export default App
