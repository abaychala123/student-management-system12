import { FormEvent, useState } from 'react'
import { GraduationCap, Sparkles } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function Auth() {
  const [mode, setMode] = useState<'login'|'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!supabase) { setMessage('Please configure Supabase in your .env file first.'); return }
    setBusy(true); setMessage('')
    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
      setMessage(error ? error.message : 'Account created. Check your email if confirmation is enabled.')
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      setMessage(error ? error.message : 'Signed in successfully.')
    }
    setBusy(false)
  }

  return <div className="auth-page">
    <div className="auth-art">
      <div className="auth-brand"><div className="brand-mark">C</div><strong>CampusMate <span>AI</span></strong></div>
      <div className="auth-message"><div className="eyebrow"><Sparkles size={14}/> YOUR AI COMPANION</div><h1>Make your<br/><em>university life</em><br/>count.</h1><p>Discover your strengths, plan your studies, and prepare for the career you want.</p>
        <div className="auth-benefits"><span><GraduationCap size={17}/> Academic support</span><span><Sparkles size={17}/> Career discovery</span></div>
      </div>
      <div className="auth-art-footer">Your potential. Your path. Your future.</div>
    </div>
    <div className="auth-form-area">
      <form className="auth-form" onSubmit={submit}>
        <div className="form-eyebrow">WELCOME TO CAMPUSMATE</div>
        <h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
        <p className="muted">{mode === 'login' ? 'Sign in to continue your student journey.' : 'Start building your personalized student space.'}</p>
        {mode === 'signup' && <label>Full name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name"/></label>}
        <label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="student@example.com"/></label>
        <label>Password<input type="password" required minLength={6} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters"/></label>
        <button className="primary-button full-button" disabled={busy}>{busy ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
        {message && <div className="form-message">{message}</div>}
        <p className="auth-switch">{mode === 'login' ? "Don't have an account?" : 'Already registered?'} <button type="button" onClick={()=>{setMode(mode==='login'?'signup':'login');setMessage('')}}>{mode==='login'?'Create account':'Sign in'}</button></p>
        <small className="privacy-note">Your information is private and used to personalize your student experience.</small>
      </form>
    </div>
  </div>
}