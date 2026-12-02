import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen, CalendarCheck, GraduationCap, Target, Sparkles, Clock3, Compass, BriefcaseBusiness } from 'lucide-react'

export default function Dashboard({ name }: { name: string }) {
  const first = name.split(' ')[0]
  return <div className="page">
    <div className="welcome-banner"><div className="welcome-copy"><div className="eyebrow light"><Sparkles size={14}/> YOUR STUDENT SPACE</div><h1>Good day, {first} <span>✦</span></h1><p>Every step you take today brings you closer to your future.</p><Link className="banner-button" to="/career">Discover your path <ArrowUpRight size={16}/></Link></div><div className="banner-orbit"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-core"><GraduationCap size={44}/></div><span className="orbit-star star-a">✦</span><span className="orbit-star star-b">✧</span></div></div>
    <div className="page-heading"><div><div className="eyebrow">OVERVIEW</div><h2>Your progress at a glance</h2><p>Keep your academic and personal goals moving forward.</p></div><div className="date-chip"><Clock3 size={16}/> Your campus dashboard</div></div>
    <div className="stats-grid">
      <Stat icon={<BookOpen/>} title="Study tasks" value="Plan your week" tone="blue" detail="Organize your learning"/>
      <Stat icon={<Target/>} title="Career discovery" value="Find your path" tone="purple" detail="Explore your strengths"/>
      <Stat icon={<GraduationCap/>} title="GPA tracker" value="Track grades" tone="green" detail="Monitor your progress"/>
      <Stat icon={<CalendarCheck/>} title="Opportunities" value="Explore more" tone="orange" detail="Scholarships & internships"/>
    </div>
    <div className="dashboard-grid">
      <section className="panel"><div className="panel-heading"><div><h3>Start your journey</h3><p>Helpful tools for your university life</p></div><Sparkles size={19} className="panel-spark"/></div>
        <div className="quick-actions">
          <Quick to="/planner" icon={<CalendarCheck/>} title="Plan your study" text="Set tasks and deadlines"/>
          <Quick to="/career" icon={<Compass/>} title="Discover yourself" text="Explore interests and careers"/>
          <Quick to="/gpa" icon={<GraduationCap/>} title="Track your GPA" text="Calculate academic results"/>
          <Quick to="/opportunities" icon={<BriefcaseBusiness/>} title="Find opportunities" text="Explore career opportunities"/>
        </div>
      </section>
      <section className="panel advisor-panel"><div className="advisor-icon"><Sparkles size={20}/></div><div className="eyebrow">PERSONAL AI ADVISOR</div><h3>Need a little direction?</h3><p>Ask questions about studying, career choices, or how to organize your university life.</p><Link to="/advisor" className="text-link">Talk to your advisor <ArrowUpRight size={16}/></Link><div className="advisor-decoration">✧</div></section>
    </div>
    <div className="note-strip"><Sparkles size={17}/><span><strong>Remember:</strong> Your journey is unique. Recommendations are here to support your choices, not make decisions for you.</span></div>
  </div>
}
function Stat({icon,title,value,tone,detail}:{icon:React.ReactNode,title:string,value:string, tone:string,detail:string}) {
 return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-title">{title}</div><strong className="stat-value">{value}</strong><small>{detail}</small></div>
}
function Quick({to,icon,title,text}:{to:string,icon:React.ReactNode,title:string,text:string}) {
 return <Link to={to} className="quick-item"><div className="quick-icon">{icon}</div><div><strong>{title}</strong><small>{text}</small></div><ArrowUpRight size={16} className="quick-arrow"/></Link>
}