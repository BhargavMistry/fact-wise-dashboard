import { NavLink } from 'react-router-dom'
import { PATHS } from '../router/paths'

type SidebarProps = {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <aside className={isOpen ? 'appSidebar appSidebar-open' : 'appSidebar'} aria-label="Sidebar">
      <div className="app-sidebar-mobile-header">
        <div className="mutedText">Navigation</div>
        <button type="button" className="iconButton" onClick={onClose} aria-label="Close sidebar">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <nav className="nav">
        <NavLink
          to={PATHS.dashboard}
          className={({ isActive }) => (isActive ? 'nav-item is-active' : 'nav-item')}
        >
          Dashboard
        </NavLink>
      </nav>
    </aside>
  )
}
