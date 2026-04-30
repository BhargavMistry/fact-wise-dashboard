import { NavLink } from 'react-router-dom'
import { PATHS } from '../router/paths'

type HeaderProps = {
  onOpenSidebar: () => void
}

export function Header({ onOpenSidebar }: HeaderProps) {
  return (
    <header className="appHeader">
      <div className="app-header-left">
        <button
          type="button"
          className="iconButton app-header-menu-button"
          onClick={onOpenSidebar}
          aria-label="Open sidebar"
        >
          <span aria-hidden="true">☰</span>
        </button>
        <NavLink to={PATHS.dashboard} className="brand">
          Fact Wise <span className="brand-muted">Dashboard</span>
        </NavLink>
      </div>
    </header>
  )
}
