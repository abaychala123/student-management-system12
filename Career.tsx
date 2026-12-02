import { useState } from 'react'
import { Compass, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react'

const questions = [
  { q: 'Which activity do you enjoy most?', options: ['Solving logic and technical problems','Helping and teaching people','Designing or creating things','Organizing teams and projects'] },
  { q: 'What kind of challenge interests you?', options: ['Understanding how systems work','Making people’s lives better','Expressing ideas creatively','Planning how to reach a goal'] },
  { q: 'Which skill would you like to strengthen?', options: ['Programming and analysis','Communication and empathy','Design and storytelling','Leadership and business'] },
]
const paths = [
  {name:'Technology & Computing',keywords:['technology','computing','software','programming'],desc:'Explore software development, data, cybersecurity, and IT careers.',strength:'Analytical problem solving'},
  {name:'Education & Social Impact',keywords:['education','social','teaching','people'],desc:'Explore teaching, community development, counseling, and public service.',strength:'Helping and communicating'},
  {name:'Creative & Design',keywords:['creative','design','art','media'],desc:'Explore user experience, graphic design, content, and digital media.',strength:'Creative thinking'},
  {name:'Business & Leadership',keywords:['business','management','leadership'],desc:'Explore entrepreneurship, project management, marketing, and operations.',strength:'Organization and leadership'},
]
export default function Career(){
 const [answers,setAnswers]=useState<number[]>([])
 const [done,setDone]=useState(false)
 const score=[0,0,0,0]
 answers.forEach((a)=>score[a]++)
 const best=score.indexOf(Math.max(...score))
 return <div className="page">
  <div className="page-heading"><div><div className="eyebrow">DISCOVER ME</div><h2>Explore your potential</h2><p>Learn about your interests and possible career directions.</p></div><div className="heading-icon"><Compass size={23}/></div></div>
  <div className="career-layout"><section className="panel assessment-panel"><div className="section-title"><div className="section-icon purple"><Sparkles size={18}/></div><div><h3>Interest & strengths check-in</h3><p>Choose the answer that feels most like you.</p></div></div>
   {questions.map((q,i)=><div className="question-block" key={i}><div className="question-label"><span>QUESTION {i+1}</span><strong>{q.q}</strong></div><div className="answer-list">{q.options.map((o,j)=><button key={j} className={`answer-option ${answers[i]===j?'selected':''}`} onClick={()=>{setAnswers(old=>{const next=[...old];next[i]=j;return next});setDone(false)}}><span className="answer-letter">{String.fromCharCode(65+j)}</span>{o}{answers[i]===j&&<CheckCircle2 size={17} className="answer-check"/>}</button>)}</div></div>)}
   <button className="primary-button" disabled={answers.length!==questions.length} onClick={()=>setDone(true)}>Show my directions <ArrowRight size={16}/></button>
   {done&&<div className="recommendation"><div className="recommendation-title"><Sparkles size={17}/> Your exploration result</div><h3>{paths[best].name}</h3><p>{paths[best].desc}</p><div className="strength-chip">Possible strength: {paths[best].strength}</div><small>This is a starting point, not a fixed label. Explore more than one path and choose what fits you.</small></div>}
  </section>
  <aside className="panel career-side"><div className="side-art"><div className="side-art-circle"><Compass size={38}/></div><span>✦</span></div><h3>Your future is not one-size-fits-all</h3><p>Interests can change as you learn. Use this check-in to begin exploring, then compare careers, courses, and skills.</p><div className="career-tip"><strong>Helpful next step</strong><p>Talk to a lecturer, career advisor, or senior student about a field you are curious about.</p></div></aside></div>
 </div>
}