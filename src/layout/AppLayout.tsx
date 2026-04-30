import { useCallback, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { Footer } from './Footer'

export function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const openSidebar = useCallback(() => setIsSidebarOpen(true), [])
  const closeSidebar = useCallback(() => setIsSidebarOpen(false), [])

  return (
    <div className="appShell">
      <Header onOpenSidebar={openSidebar} />
      <div className="app-shell-body">
        {isSidebarOpen ? (
          <button
            type="button"
            className="sidebarBackdrop"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          />
        ) : null}
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
        <main className="app-shell-content" role="main">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  )
}
