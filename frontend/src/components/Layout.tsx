import { IconLogout, IconMessage, IconSearch, IconSettings } from '@tabler/icons-react'
import type { ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { DEMO } from '../api'
import { useAuth } from '../auth'
import Logo from './Logo'
import { useActiveInView } from './useActiveInView'

// senza voce per la home: ci porta il nome dell'app
const PAGES = [
  ['/onde', 'Onde'], ['/schrodinger', 'Schrödinger'], ['/dirac', 'Dirac'], ['/notazione', 'Notazione'], ['/entanglement', 'Entanglement'], ['/computer', 'Computer'],
  ['/relativita', 'Relatività'], ['/buchi-neri', 'Buchi neri'], ['/laser', 'Laser'], ['/cern', 'CERN'], ['/atomi', 'Atomi e legami'], ['/fondamenti', 'Fondamenti'], ['/approfondimenti', 'Approfondimenti'], ['/scienziati', 'Scienziati'],
]

export default function Layout({ children }: { children: ReactNode }) {
  const { signOut } = useAuth()
  const { pathname } = useLocation()
  const nav = useActiveInView(pathname)
  return (
    <div className="page">
      <header className="navbar no-print">
        <div className="container-xl">
          <Link to="/" className="navbar-brand fw-bold text-decoration-none"><Logo /> Meccanica Quantistica</Link>
          <nav ref={nav} className="top-nav" aria-label="Pagine">
            {PAGES.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>{label}</NavLink>)}
          </nav>
          <div className="d-flex align-items-center gap-1">
            <NavLink to="/cerca" className="btn btn-icon btn-ghost-secondary" aria-label="Cerca" title="Cerca"><IconSearch size={20} /></NavLink>
            {DEMO ? <span className="badge bg-orange-lt">Dimostrazione</span> : <>
              <NavLink to="/chat" className="btn btn-icon btn-ghost-secondary" aria-label="Chat" title="Chat"><IconMessage size={20} /></NavLink>
              <NavLink to="/stato" className="btn btn-icon btn-ghost-secondary" aria-label="Stato e consumi" title="Stato e consumi"><IconSettings size={20} /></NavLink>
              <button type="button" className="btn btn-icon btn-ghost-secondary" aria-label="Esci" title="Esci" onClick={() => void signOut()}><IconLogout size={20} /></button>
            </>}
          </div>
        </div>
      </header>
      <main className="page-wrapper">
        <div className="page-body mt-3">
          <div className="container-xl">{children}</div>
        </div>
      </main>
    </div>
  )
}
