import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'

const titles = {
  '/': { title: 'Dashboard', subtitle: 'Overview of community impact' },
  '/beneficiaries': { title: 'Beneficiaries', subtitle: 'People supported by NayePankh' },
  '/volunteers': { title: 'Volunteers', subtitle: 'People who give their time' },
  '/drives': { title: 'Drives', subtitle: 'Collection and outreach drives' },
  '/distributions': { title: 'Distributions', subtitle: 'What was given, to whom, and when' },
  '/reports': { title: 'Reports', subtitle: 'Summary across the organisation' },
}

export default function Layout() {
  const { pathname } = useLocation()
  const meta = titles[pathname] ?? { title: 'NayePankh', subtitle: '' }

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-title">
            <h2>{meta.title}</h2>
            <span>{meta.subtitle}</span>
          </div>
        </header>
        <main className="page">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
