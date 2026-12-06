import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header style={{ backgroundColor: '#1e3a8a', color: 'white', padding: '14px 20px' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Polytech Portal -- MERN S8</h1>
          <p style={{ fontSize: '0.8rem', color: '#93c5fd' }}>React Router SPA & Authentification JWT + Redux</p>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* L'attribut "end" sur "/" evite qu'Accueil reste actif sur "/articles" */}
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Accueil
          </NavLink>
          <NavLink to="/articles" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Articles (API)
          </NavLink>
          <NavLink to="/nouveau" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            + Publier
          </NavLink>

          {user ? (
            <button 
              onClick={handleLogout}
              style={{
                backgroundColor: '#dc2626',
                color: 'white',
                padding: '6px 12px',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Déconnexion ({user.name})
            </button>
          ) : (
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Connexion
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
