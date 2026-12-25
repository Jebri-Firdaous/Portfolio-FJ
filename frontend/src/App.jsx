import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import CursorEffect from './components/CursorEffect';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Parcours from './pages/Parcours';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function AppContent() {
  const location = useLocation();

  return (
    <>
      <CursorEffect />
      <Header />
      <main id={location.pathname === '/' ? 'accueil' : undefined}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projets" element={<Projects />} />
          <Route path="/parcours" element={<Parcours />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return <AppContent />;
}
