import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Garud from './pages/Garud';
import Marcos from './pages/Marcos';
import ParaSF from './pages/ParaSF';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';
import './App.css';

function AppContent() {
  const { user, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <Router>
      <div className="app">
        {/* Navigation */}
        <nav style={{ padding: '20px 0', borderBottom: '1px solid #333', background: '#0a0a0a' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <h1 style={{ fontSize: '2rem', color: 'var(--color-primary)', margin: 0 }}>CAMOKIT</h1>
            </Link>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <Link to="/garud" style={{ textDecoration: 'none', color: '#fff' }}>Garud</Link>
              <Link to="/marcos" style={{ textDecoration: 'none', color: '#fff' }}>Marcos</Link>
              <Link to="/parasf" style={{ textDecoration: 'none', color: '#fff' }}>Para SF</Link>
              {user ? (
                <>
                  <span style={{ color: '#64ffda' }}>Welcome!</span>
                  <button
                    onClick={logout}
                    style={{
                      padding: '8px 16px',
                      background: '#e94560',
                      border: 'none',
                      borderRadius: '4px',
                      color: '#fff',
                      cursor: 'pointer'
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  style={{
                    padding: '8px 16px',
                    background: 'linear-gradient(135deg, #e94560 0%, #c73550 100%)',
                    border: 'none',
                    borderRadius: '4px',
                    color: '#fff',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/garud" element={<Garud />} />
          <Route path="/marcos" element={<Marcos />} />
          <Route path="/parasf" element={<ParaSF />} />
        </Routes>

        <Footer />

        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
