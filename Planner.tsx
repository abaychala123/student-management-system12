import { FormEvent, useEffect, useState } from 'react'
import { CalendarDays, Plus, Check, Trash2, LoaderCircle } from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { StudyTask } from '../types'

export default function Planner({userId}:{userId:string}){
 const [tasks,setTasks]=useState<StudyTask[]>([])
 const [title,setTitle]=useState('')
 const [date,setDate]=useState('')
 const [category,setCategory]=useState('Study')
 const [busy,setBusy]=useState(false)
 const [error,setError]=useState('')
 const [loaded,setLoaded]=useState(false)
 useEffect(()=>{load()},[userId])
 async function load(){
  if(!supabase){setLoaded(true);return}
  const {data,error}=await supabase.from('tasks').select('*').eq('user_id',userId).order('created_at',{ascending:false})
  if(error)setError(error.message);else setTasks((data||[]) as StudyTask[])
  setLoaded(true)
 }
 async function add(e:FormEvent){
  e.preventDefault();if(!title.trim())return
  setBusy(true);setError('')
  if(!supabase){setError('Connect Supabase to save tasks.');setBusy(false);return}
  const {data,error}=await supabase.from('tasks').insert({user_id:userId,title:title.trim(),due_date:date||null,category,completed:false}).select().single()
  if(error)setError(error.message);else{setTasks(prev=>[data as StudyTask,...prev]);setTitle('');setDate('')}
  setBusy(false)
 }
 async function toggle(task:StudyTask){
  if(!supabase)return
  const {error}=await supabase.from('tasks').update({completed:!task.completed}).eq('id',task.id)
  if(error)setError(error.message);else setTasks(prev=>prev.map(t=>t.id===task.id?{...t,completed:!t.completed}:t))
 }
 async function remove(id:string){
  if(!supabase)return
  const {error}=await supabase.from('tasks').delete().eq('id',id)
  if(error)setError(error.message);else setTasks(prev=>prev.filter(t=>t.id!==id))
 }
 const remaining=tasks.filter(t=>!t.completed).length
 return <div className="page">
  <div className="page-heading"><div><div className="eyebrow">ACADEMIC COMPANION</div><h2>Study planner</h2><p>Break your study goals into manageable steps.</p></div><div className="heading-icon"><CalendarDays size={23}/></div></div>
  <div className="planner-layout"><section className="panel add-task-panel"><div className="section-title"><div className="section-icon blue"><Plus size={18}/></div><div><h3>Add a task</h3><p>Keep track of what you need to do.</p></div></div>
   <form onSubmit={add} className="task-form"><label>Task title<input value={title} onChange={e=>setTitle(e.target.value)} required placeholder="e.g. Review chapter 3"/></label><div className="form-row"><label>Due date<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><label>Category<select value={category} onChange={e=>setCategory(e.target.value)}><option>Study</option><option>Assignment</option><option>Exam</option><option>Personal</option></select></label></div><button className="primary-button" disabled={busy}>{busy?<LoaderCircle size={16}/>:<Plus size={16}/>} Add task</button></form>
  </section>
  <section className="panel task-list-panel"><div className="panel-heading"><div><h3>Your tasks</h3><p>{remaining} task{remaining===1?'':'s'} remaining</p></div><span className="task-count">{tasks.length}</span></div>
   {error&&<div className="inline-error">{error}</div>}
   {!loaded?<div className="empty-state">Loading tasks...</div>:tasks.length===0?<div className="empty-state"><div className="empty-icon"><CalendarDays size={24}/></div><strong>No tasks yet</strong><p>Add your first task to start planning your week.</p></div>:<div className="task-list">{tasks.map(t=><div className={`task-row ${t.completed?'task-done':''}`} key={t.id}><button className="task-check" onClick={()=>toggle(t)} aria-label="Toggle task">{t.completed&&<Check size={14}/>}</button><div className="task-main"><strong>{t.title}</strong><small>{t.category}{t.due_date?` · Due ${t.due_date}`:''}</small></div><button className="icon-button delete-task" onClick={()=>remove(t.id)} aria-label="Delete task"><Trash2 size={16}/></button></div>)}</div>}
  </section></div>
 </div>
}