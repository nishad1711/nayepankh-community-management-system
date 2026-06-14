import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import {
  FeatherMark,
  IconDashboard,
  IconUsers,
  IconHeart,
  IconBoxes,
  IconTruck,
  IconReport,
  IconLogout,
} from './Icons.jsx'

const links = [
  { to: '/', label: 'Dashboard', icon: IconDashboard, end: true },
  { to: '/beneficiaries', label: 'Beneficiaries', icon: IconHeart },
  { to: '/volunteers', label: 'Volunteers', icon: IconUsers },
  { to: '/drives', label: 'Drives', icon: IconBoxes },
  { to: '/distributions', label: 'Distributions', icon: IconTruck },
  { to: '/reports', label: 'Reports', icon: IconReport },
]

export default function Sidebar() {
  const { auth, logout } = useAuth()
  const initial = auth?.username ? auth.username.charAt(0).toUpperCase() : '?'

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <FeatherMark className="sidebar-brand-mark" />
        <div className="sidebar-brand-text">
          <h1>NayePankh</h1>
          <span>Community Management</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <span className="sidebar-section-label">Workspace</span>
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <Icon />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">{initial}</div>
          <div>
            <div className="sidebar-user-name">{auth?.username ?? 'Guest'}</div>
            <div className="sidebar-user-role">Signed in</div>
          </div>
        </div>
        <button className="btn sidebar-logout" onClick={logout}>
          <IconLogout />
          Log out
        </button>
      </div>
    </aside>
  )
}
