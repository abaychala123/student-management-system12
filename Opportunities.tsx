import { useState } from 'react'
import { BriefcaseBusiness, Search, ExternalLink, GraduationCap, CalendarDays } from 'lucide-react'
import type { Opportunity } from '../types'

const sample:Opportunity[]=[
 {id:'1',title:'University Scholarship Search',organization:'Student opportunity board',kind:'Scholarship',description:'Use this space to add verified scholarship announcements and eligibility details.',deadline:null,link:null},
 {id:'2',title:'Internship Preparation',organization:'Career development',kind:'Internship',description:'Prepare your CV, practice interviews, and track internship applications.',deadline:null,link:null},
 {id:'3',title:'Skill Development Training',organization:'Professional learning',kind:'Training',description:'Explore courses and training programs related to your academic and career interests.',deadline:null,link:null},
]
export default function Opportunities(){
 const [filter,setFilter]=useState('All')
 const [query,setQuery]=useState('')
 const list=sample.filter(o=>(filter==='All'||o.kind===filter)&&`${o.title} ${o.organization} ${o.description}`.toLowerCase().includes(query.toLowerCase()))
 return <div className="page"><div className="page-heading"><div><div className="eyebrow">CAREER DEVELOPMENT</div><h2>Opportunities</h2><p>Discover scholarships, internships, and ways to build your future.</p></div><div className="heading-icon"><BriefcaseBusiness size={23}/></div></div>
 <div className="opportunity-banner"><div className="opportunity-banner-icon"><GraduationCap size={27}/></div><div><strong>Your next opportunity starts with preparation.</strong><p>Add verified opportunities to your board and keep track of deadlines.</p></div></div>
 <section className="panel opportunities-panel"><div className="opportunity-controls"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search opportunities"/></div><div className="filter-pills">{['All','Scholarship','Internship','Job','Training'].map(x=><button key={x} className={filter===x?'filter-active':''} onClick={()=>setFilter(x)}>{x}</button>)}</div></div>
 <div className="opportunity-list">{list.map(o=><article className="opportunity-card" key={o.id}><div className="opportunity-icon"><BriefcaseBusiness size={19}/></div><div className="opportunity-content"><div className="opportunity-type">{o.kind}</div><h3>{o.title}</h3><small>{o.organization}</small><p>{o.description}</p>{o.deadline&&<div className="deadline"><CalendarDays size={14}/> Deadline: {o.deadline}</div>}</div>{o.link&&<a className="icon-button" href={o.link} target="_blank" rel="noreferrer" aria-label="Open opportunity"><ExternalLink size={17}/></a>}</article>)}</div>
 <div className="data-note">Prototype content only. Check official organization websites and verify eligibility, deadlines, and application links before applying.</div>
 </section></div>
}