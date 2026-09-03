import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Temas from './pages/Temas';
import Galeria from './pages/Galeria';
import Artigo from './pages/Artigo';
import JardimEncantado from './pages/JardimEncantado';
import Orcamento from './pages/Orcamento';
import Login from './pages/Login';
import { Register } from './pages/Register';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/temas" element={<Temas />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/portfolio" element={<Galeria />} />
        <Route path="/artigo" element={<Artigo />} />
        <Route path="/jardim-encantado" element={<JardimEncantado />} />
        <Route path="/orcamento" element={<Orcamento />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Orcamento />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
