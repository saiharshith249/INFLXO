import { useEffect, useState } from 'react';
import { Check, Eye, EyeOff, Camera, Link2, Minus, Plus, TrendingUp, Video } from 'lucide-react';
import { Back, Jev, Progress, Row, type Nav, type Toast } from '../ui';

export function Welcome({go}:{go:Nav}){
 return <div>
  <div className="logo" style={{marginTop:18}}>INFLX<span>O</span></div>
  <div className="hero" style={{marginTop:26}}>
    <div className="pill" style={{background:'rgba(255,255,255,.2)',color:'#fff'}}>Creator Operating System</div>
    <h1 style={{fontSize:40,marginTop:16}}>Create with<br/>direction.</h1>
    <p style={{opacity:.9,lineHeight:1.6}}>Know what to post, why it will work, and how it grows your income — with Jev, your AI creator agent.</p>
    <div className="row" style={{gap:18,marginTop:18}}>
      <div><b className="grotesk" style={{fontSize:20}}>1.42M</b><div className="tiny" style={{opacity:.85}}>views tracked</div></div>
      <div><b className="grotesk" style={{fontSize:20}}>₹1.42L</b><div className="tiny" style={{opacity:.85}}>deals managed</div></div>
      <div><b className="grotesk" style={{fontSize:20}}>5</b><div className="tiny" style={{opacity:.85}}>creator tools in one</div></div>
    </div>
  </div>
  <Jev>Good morning, Raj. One idea today can do the work of five random posts. Let me show you which one.</Jev>
  <button className="btn" onClick={()=>go('signup')}>Get started</button>
  <button className="btn secondary" style={{marginTop:10}} onClick={()=>go('signin')}>Sign in</button>
  <p className="small muted" style={{textAlign:'center',lineHeight:1.6}}>Built for creators who post with purpose,<br/>not pressure.</p>
 </div>;
}

function Password({label='Password'}:{label?:string}){
 const [show,setShow]=useState(false);
 return <><label>{label}</label><div style={{position:'relative'}}>
  <input className="input" type={show?'text':'password'} placeholder="••••••••" defaultValue="creator123"/>
  <button aria-label="Toggle password visibility" onClick={()=>setShow(!show)} style={{position:'absolute',right:14,top:20,color:'#6D6B77'}}>{show?<EyeOff size={19}/>:<Eye size={19}/>}</button></div></>;
}

export function SignIn({go,toast}:{go:Nav;toast:Toast}){
 return <div><Back go={go} to="welcome"/>
  <div className="logo">INFLX<span>O</span></div><h1 style={{marginTop:24}}>Welcome back, creator.</h1>
  <p className="muted">Your briefing, drafts and deals are waiting.</p>
  <div style={{marginTop:24}}><label>Email</label><input className="input" defaultValue="raj.sharma@creator.in"/>
  <Password/></div>
  <button className="btn ghost" style={{marginLeft:'auto',display:'flex'}} onClick={()=>go('forgot')}>Forgot password?</button>
  <button className="btn" onClick={()=>{toast('Welcome back, Raj Sharma');go('today');}}>Sign in</button>
  <button className="btn secondary" style={{marginTop:10}} onClick={()=>go('goals')}>Continue with Google</button>
  <p className="small muted" style={{textAlign:'center'}}>New to INFLXO? <button style={{color:'#7C43F5',fontWeight:800}} onClick={()=>go('signup')}>Create account</button></p>
 </div>;
}

export function SignUp({go}:{go:Nav}){
 return <div><Back go={go} to="welcome"/>
  <div className="eyebrow">Create account</div><h1>Start creating<br/>with direction.</h1>
  <p className="muted">Two minutes of setup. Jev does the heavy lifting after that.</p>
  <div style={{marginTop:22}}><label>Full name</label><input className="input" defaultValue="Raj Sharma"/>
  <label>Email</label><input className="input" defaultValue="raj.sharma@creator.in"/><Password/></div>
  <button className="btn" onClick={()=>go('goals')}>Create account</button>
  <p className="tiny muted" style={{textAlign:'center',lineHeight:1.6}}>By continuing you agree to INFLXO's Terms and Privacy Policy.</p>
 </div>;
}

export function Forgot({go,toast}:{go:Nav;toast:Toast}){
 const [sent,setSent]=useState(false);
 return <div><Back go={go} to="signin"/>
  <div className="eyebrow">Forgot password</div><h1>Reset your<br/>password.</h1>
  <p className="muted" style={{lineHeight:1.6}}>Enter your account email and we will send you a secure reset link.</p>
  <div style={{marginTop:22}}><label>Email</label><input className="input" defaultValue="raj.sharma@creator.in"/></div>
  {sent && <div className="card" style={{borderColor:'#12A150'}}><b>Check your inbox</b><div className="small muted" style={{marginTop:4}}>Reset link sent. It expires in 30 minutes.</div></div>}
  <button className="btn" onClick={()=>{setSent(true);toast('Password reset link sent');}}>{sent?'Send again':'Send reset link'}</button>
 </div>;
}

/* ---------------- Onboarding ---------------- */
function Multi({title,sub,step,options,initial,next,go,cta='Continue'}:
 {title:string;sub:string;step:number;options:string[];initial:string[];next:Parameters<Nav>[0];go:Nav;cta?:string}){
 const [sel,setSel]=useState<string[]>(initial);
 const toggle=(o:string)=>setSel(sel.includes(o)?sel.filter(x=>x!==o):[...sel,o]);
 return <div><Progress step={step}/><h1 style={{fontSize:30}}>{title}</h1><p className="muted" style={{lineHeight:1.6}}>{sub}</p>
  <div className="chips">{options.map(o=><button key={o} className={`chip ${sel.includes(o)?'on':''}`} onClick={()=>toggle(o)}>{sel.includes(o)&&<Check size={14}/>}{o}</button>)}</div>
  <p className="small muted">{sel.length} selected — Jev will tune your ideas around {sel.length?'these':'your choices'}.</p>
  <button className="btn" disabled={!sel.length} onClick={()=>go(next)}>{cta}</button></div>;
}

export function Goals({go}:{go:Nav}){
 return <Multi go={go} step={1} next="niches" title="What are you creating for?"
  sub="Pick every goal that matters right now. You can change this anytime."
  initial={['Grow my audience','Earn from brand deals']}
  options={['Grow my audience','Earn from brand deals','Post consistently','Sell my own product','Build a personal brand','Get better at content']}/>;
}
export function Niches({go}:{go:Nav}){
 return <Multi go={go} step={2} next="style" title="Your niches"
  sub="Jev watches trends in these spaces first, so your ideas stay relevant."
  initial={['Tech reviews','AI tools','Creator gear']}
  options={['Tech reviews','AI tools','Creator gear','Desk setups','Fitness','Finance','Comedy','Travel','Food','Gaming','Education','Fashion']}/>;
}
export function Style({go}:{go:Nav}){
 const [sel,setSel]=useState('Honest reviewer');
 const opts=[['Honest reviewer','Real tests, clear verdicts, no hype.'],['Educator','Teach one useful thing per post.'],['Entertainer','Energy first, value woven in.'],['Storyteller','Personal journeys and lessons.']];
 return <div><Progress step={3}/><h1 style={{fontSize:30}}>Your creator style</h1>
  <p className="muted">This shapes your hooks, scripts and tone.</p>
  {opts.map(([t,d])=><button key={t} className={`option ${sel===t?'on':''}`} onClick={()=>setSel(t)}>
    <div className="ic"><TrendingUp size={20}/></div><div className="grow"><b>{t}</b><div className="small muted">{d}</div></div>
    {sel===t&&<Check color="#7C43F5"/>}</button>)}
  <button className="btn" style={{marginTop:12}} onClick={()=>go('rhythm')}>Continue</button></div>;
}
export function Rhythm({go}:{go:Nav}){
 const [posts,setPosts]=useState(4); const [days,setDays]=useState<string[]>(['Mon','Wed','Fri','Sun']);
 const toggle=(d:string)=>setDays(days.includes(d)?days.filter(x=>x!==d):[...days,d]);
 return <div><Progress step={4}/><h1 style={{fontSize:30}}>Find your rhythm</h1>
  <p className="muted" style={{lineHeight:1.6}}>A pace you can keep beats a pace that burns you out.</p>
  <div className="card"><div className="small muted">Posts per week</div>
   <div className="row between" style={{marginTop:12}}>
    <div className="stepper"><button onClick={()=>setPosts(Math.max(1,posts-1))} aria-label="Fewer posts"><Minus size={18}/></button>
    <b className="grotesk" style={{fontSize:34}}>{posts}</b>
    <button onClick={()=>setPosts(Math.min(14,posts+1))} aria-label="More posts"><Plus size={18}/></button></div>
    <span className="pill">Sustainable pace</span></div></div>
  <h3 style={{marginTop:20}}>Posting days</h3>
  <div className="chips">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>
    <button key={d} className={`chip ${days.includes(d)?'on':''}`} onClick={()=>toggle(d)}>{d}</button>)}</div>
  <Jev>{posts} posts a week on {days.join(', ')||'your chosen days'} gives every video room to breathe — and you room to live.</Jev>
  <button className="btn" disabled={!days.length} onClick={()=>go('connect')}>Continue</button></div>;
}
export function Connect({go,toast}:{go:Nav;toast:Toast}){
 const [on,setOn]=useState<string[]>(['Instagram']);
 const toggle=(a:string)=>{setOn(on.includes(a)?on.filter(x=>x!==a):[...on,a]);toast(on.includes(a)?`${a} disconnected`:`${a} connected`);};
 const rows=[['Instagram','@rajcreates · 248K followers',Camera],['YouTube','Raj Creates · 512K subscribers',Video],['X / Twitter','@rajcreates',Link2]] as const;
 return <div><Progress step={5}/><h1 style={{fontSize:30}}>Connect accounts</h1>
  <p className="muted" style={{lineHeight:1.6}}>So Jev can read what is working and plan around real numbers. You can skip and connect later.</p>
  {rows.map(([name,sub,Icon])=><button key={name} className={`option ${on.includes(name)?'on':''}`} onClick={()=>toggle(name)}>
    <div className="ic"><Icon size={20}/></div><div className="grow"><b>{name}</b><div className="small muted">{sub}</div></div>
    <span className={`pill ${on.includes(name)?'green':'grey'}`}>{on.includes(name)?'Connected':'Connect'}</span></button>)}
  <button className="btn" style={{marginTop:12}} onClick={()=>go('generating')}>Build my persona</button>
  <button className="btn ghost" style={{margin:'6px auto',display:'flex'}} onClick={()=>go('generating')}>Skip for now</button></div>;
}
export function Generating({go}:{go:Nav}){
 const stages=['Reading your goals and niches','Studying your creator style','Mapping your posting rhythm','Scoring trend fit for your audience','Writing your creator persona'];
 const [i,setI]=useState(0);
 useEffect(()=>{ if(i>=stages.length){const t=setTimeout(()=>go('persona'),700);return ()=>clearTimeout(t);}
   const t=setTimeout(()=>setI(i+1),850); return ()=>clearTimeout(t); },[i]);
 return <div style={{paddingTop:60,textAlign:'center'}}>
  <div className="jev" style={{justifyContent:'center'}}><div className="orb" style={{width:64,height:64}}/></div>
  <h1 style={{fontSize:30}}>Jev is building<br/>your persona…</h1>
  <div style={{textAlign:'left',marginTop:28}}>{stages.map((s,idx)=>
   <div key={s} className="row" style={{padding:'11px 0',opacity:idx<=i?1:.35}}>
    <span className="pill" style={{width:28,height:28,justifyContent:'center',borderRadius:'50%'}}>{idx<i?<Check size={14}/>:idx+1}</span>
    <span style={{fontWeight:idx===i?800:500}}>{s}{idx===i&&idx<stages.length?'…':''}</span></div>)}</div>
 </div>;
}
export function Persona({go,toast}:{go:Nav;toast:Toast}){
 const [edit,setEdit]=useState<string|null>(null);
 const [rows,setRows]=useState([['Creator','Raj Sharma — Tech reviews & AI tools'],['Style','Honest reviewer, real-world tests'],['Audience','Creators and early adopters, 18–34'],['Rhythm','4 posts/week · Mon, Wed, Fri, Sun'],['Goal','Grow audience + earn from brand deals']]);
 return <div><Progress step={6}/><div className="eyebrow">Persona preview</div>
  <h1 style={{fontSize:30}}>Meet your creator persona</h1>
  <p className="muted">Tap any row to edit. Jev will plan every idea against this.</p>
  <div className="card">{rows.map(([k,v],idx)=><div key={k}>
    {edit===k ? <div style={{padding:'10px 0'}}><label>{k}</label>
      <input className="input" value={v} autoFocus onChange={e=>{const r=[...rows];r[idx]=[k,e.target.value];setRows(r);}}/>
      <button className="btn" onClick={()=>{setEdit(null);toast(`${k} updated`);}}>Save</button></div>
    : <Row title={k} sub={v} onClick={()=>setEdit(k)}/>}</div>)}</div>
  <Jev>Your edge: honest real-world tests. Brands pay for trust — your persona protects exactly that.</Jev>
  <button className="btn" onClick={()=>go('today')}>Start with today's briefing</button></div>;
}
