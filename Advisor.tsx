import { FormEvent, useState } from 'react'
import { Bot, Send, Sparkles, UserRound } from 'lucide-react'

type Message={role:'assistant'|'user',text:string}
const initial:Message[]=[{role:'assistant',text:'Hello! I am your CampusMate study and career companion. What would you like help with today? You can ask about study planning, choosing a career direction, or preparing for university life.'}]
export default function Advisor(){
 const [messages,setMessages]=useState<Message[]>(initial)
 const [input,setInput]=useState('')
 function send(e:FormEvent){e.preventDefault();const q=input.trim();if(!q)return;setMessages(m=>[...m,{role:'user',text:q},{role:'assistant',text:'Thanks for sharing. A useful first step is to make your goal specific and manageable. Write down what you want to achieve, choose one small action you can do today, and set a time to review your progress. For personalized AI responses, connect a secure AI provider through a Supabase Edge Function; never put an API secret in the React app.'}]);setInput('')}
 return <div className="page"><div className="page-heading"><div><div className="eyebrow">PERSONAL AI ASSISTANT</div><h2>CampusMate advisor</h2><p>Support for your studies, career questions, and daily planning.</p></div><div className="heading-icon"><Bot size={23}/></div></div>
 <section className="panel chat-panel"><div className="chat-header"><div className="chat-avatar"><Bot size={20}/></div><div><strong>CampusMate AI</strong><small><span className="online-dot"/> Student support assistant</small></div><div className="chat-label"><Sparkles size={14}/> Supportive guidance</div></div>
 <div className="chat-messages">{messages.map((m,i)=><div className={`chat-message ${m.role==='user'?'user-message':''}`} key={i}><div className="message-avatar">{m.role==='user'?<UserRound size={16}/>:<Bot size={16}/>}</div><div className="message-bubble">{m.text}</div></div>)}</div>
 <form className="chat-input-row" onSubmit={send}><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask about studying, careers, or planning..." aria-label="Your message"/><button className="primary-button" disabled={!input.trim()} aria-label="Send message"><Send size={17}/> Send</button></form>
 <div className="chat-disclaimer">This prototype gives general guidance. Verify important academic and career decisions with qualified university staff.</div>
 </section></div>
}