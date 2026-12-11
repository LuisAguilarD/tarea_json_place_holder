import { NavLink, Outlet } from 'react-router-dom'

function HomeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </svg>
  )
}

function UsersIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function PostsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8" />
      <path d="M8 12h8" />
      <path d="M8 16h5" />
    </svg>
  )
}

/**
 * Estructura general con barra lateral de navegación y área principal.
 */
export function Layout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div>
          <div className="sidebar-brand">
            <span className="sidebar-logo">{'{ }'}</span>
            <div>
              <div className="sidebar-title">JSONPlaceholder</div>
              <div className="sidebar-version">REST v1.0</div>
            </div>
          </div>

          <nav className="sidebar-nav" aria-label="Navegación principal">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <HomeIcon />
              <span>Inicio</span>
            </NavLink>
            <NavLink to="/usuarios" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <UsersIcon />
              <span>Usuarios</span>
            </NavLink>
            <NavLink to="/publicaciones" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <PostsIcon />
              <span>Publicaciones</span>
            </NavLink>
          </nav>
        </div>

        <div className="sidebar-footer">
          <span className="sidebar-footer-label">Endpoint activo</span>
          <span className="endpoint-pill">jsonplaceholder.typicode.com</span>
        </div>
      </aside>

      <main className="main-content">
        <div className="page-container">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
