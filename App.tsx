import { useEffect, useState } from 'react'
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Compass, CalendarDays, GraduationCap, BriefcaseBusiness,
  Bot, UserRound, LogOut, Menu, X, Sparkles, BookOpen, Target, TrendingUp
} from 'lucide-react'
import { supabase, isSupabaseConfigured } from './lib/supabase'
import type { Session } from '@supabase/supabase-js'
import Dashboard from './pages/Dashboard'
import Career from './pages/Career'
import Planner from './pages/Planner'
import GPA from './pages/GPA'
import Opportunities from './pages/Opportunities'
import Advisor from './pages/Advisor'
import Profile from './pages/Profile'
import Auth from './pages/Auth'

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/career', label: 'Discover me', icon: Compass },
  { to: '/planner', label: 'Study planner', icon: CalendarDays },
  { to: '/gpa', label: 'GPA tracker', icon: GraduationCap },
  { to: '/opportunities', label: 'Opportunities', icon: BriefcaseBusiness },
  { to: '/advisor', label: 'AI advisor', icon: Bot },
  { to: '/profile', label: 'My profile', icon: UserRound },
]

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [checking, setChecking] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (!supabase) { setChecking(false); return }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setChecking(false)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => listener.subscription.unsubscribe()
  }, [])

  async function signOut() {
    await supabase?.auth.signOut()
    setSession(null)
    navigate('/')
  }

  if (checking) return <div className="loading-screen"><div className="brand-mark">C</div><p>Loading CampusMate...</p></div>
  if (!session) return <Auth />

  const userName = session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Student'

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="mobile-overlay" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark">C</div>
          <div><strong>CampusMate <span>AI</span></strong><small>Your university companion</small></div>
          <button className="icon-button close-menu" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar"><X size={18}/></button>
        </div>
        <div className="sidebar-label">MENU</div>
        <nav className="main-nav">
          {nav.map(item => {
            const Icon = item.icon
            return <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setSidebarOpen(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18}/><span>{item.label}</span>
            </NavLink>
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><Sparkles size={17}/></div><strong>Keep growing</strong><p>Small steps today create big opportunities tomorrow.</p></div>
          <div className="user-row">
            <div className="avatar">{userName.slice(0,1).toUpperCase()}</div>
            <div className="user-info"><strong>{userName}</strong><small>Student account</small></div>
            <button className="icon-button" onClick={signOut} title="Sign out" aria-label="Sign out"><LogOut size={17}/></button>
          </div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
          <div className="breadcrumb">CampusMate AI <span>/</span> <b>Student space</b></div>
          <div className="topbar-right"><span className="online-dot"/> Personal workspace</div>
        </header>
        {!isSupabaseConfigured && <div className="setup-warning">Supabase is not configured yet. Add your project URL and anon key to <code>.env</code> and restart the app.</div>}
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard name={userName} />} />
            <Route path="/career" element={<Career />} />
            <Route path="/planner" element={<Planner userId={session.user.id} />} />
            <Route path="/gpa" element={<GPA />} />
            <Route path="/opportunities" element={<Opportunities />} />
            <Route path="/advisor" element={<Advisor />} />
            <Route path="/profile" element={<Profile userId={session.user.id} />} />
            <Route path="*" element={<Dashboard name={userName} />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}