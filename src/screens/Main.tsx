import { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, CalendarDays, Check, ChevronDown, Clock, Flame, IndianRupee, Mic, Play, Plus, Search, Sparkles, TrendingUp } from 'lucide-react';
import { deals, drafts, fmtINR, top10, trends } from '../data';
import { Back, Header, Jev, Row, Sheet, Spark, type Nav, type Toast } from '../ui';

/* ---------------- Today ---------------- */
export function Today({go,toast}:{go:Nav;toast:Toast}){
 return <div><Header go={go} sub="Thursday briefing" title="Good morning, Raj"/>
  <Jev>Your first briefing is ready. Outdoor gear tests are breaking out in your niche — one strong post today beats five random ones.</Jev>
  <div className="eyebrow" style={{marginTop:18}}>Recommended idea</div>
  <div className="card" style={{padding:0,overflow:'hidden'}}>
    <div style={{height:150,background:'linear-gradient(135deg,#7C43F5,#F34F7E)',color:'#fff',padding:18,display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
      <div className="row between"><span className="pill" style={{background:'rgba(255,255,255,.22)',color:'#fff'}}><Flame size={12}/> Breakout trend</span><span className="pill" style={{background:'#fff',color:'#7C43F5'}}>94 fit score</span></div>
      <div className="row"><span className="thumb" style={{background:'rgba(255,255,255,.2)'}}><Mic/></span>
      <div><b className="grotesk" style={{fontSize:19}}>Outdoor Mic &amp; 5G Drain Test</b><div className="small" style={{opacity:.9}}>Tech review · Reel · 45 seconds</div></div></div>
    </div>
    <div style={{padding:18}}>
      <p className="small muted" style={{lineHeight:1.6,marginTop:0}}>Test the mic in traffic, wind and a crowded market. Real conditions, honest verdict — exactly your style.</p>
      <div className="row" style={{gap:8,flexWrap:'wrap'}}>
        <span className="pill green"><TrendingUp size={12}/> +212% searches</span>
        <span className="pill"><Clock size={12}/> Post in next 48h</span>
        <span className="pill pink"><IndianRupee size={12}/> Brand potential ₹25k</span></div>
      <div className="btn-row" style={{marginTop:16}}>
        <button className="btn" onClick={()=>go('editor')}>Start creating</button>
        <button className="btn secondary" onClick={()=>go('discover')}>Explore more</button></div>
    </div></div>
  <h3 style={{marginTop:22}}>Your rhythm today</h3>
  <div className="card">
    <Row title="Film the outdoor mic test" sub="Golden hour · 5:30 PM · 45 min block" right={<span className="pill">Today</span>} onClick={()=>go('studio')}/>
    <Row title="Reply to top comments" sub="Yesterday's AI tools video · 128 new" onClick={()=>toast('Comments open in Studio')}/>
    <Row title="Nothing deliverable due Friday" sub="₹65,000 deal · script approval pending" right={<span className="pill amber">Due Fri</span>} onClick={()=>go('business')}/>
  </div>
  <div className="card row between"><div><b>4-post week</b><div className="small muted">2 of 4 posted · on rhythm</div></div>
    <div style={{width:110}}><div className="progress"><i style={{width:'50%'}}/></div></div></div>
 </div>;
}

/* ---------------- Discover ---------------- */
export function Discover({go,toast}:{go:Nav;toast:Toast}){
 const [q,setQ]=useState(''); const [chip,setChip]=useState('All');
 const [saved,setSaved]=useState<number[]>([2]);
 const list=trends.filter(t=>(chip==='All'||t.cat===chip)&&(t.title+t.cat).toLowerCase().includes(q.toLowerCase()));
 const toggle=(id:number)=>{setSaved(saved.includes(id)?saved.filter(x=>x!==id):[...saved,id]);
   toast(saved.includes(id)?'Removed from saved ideas':'Saved to your idea bank');};
 return <div><Header go={go} sub="Trend radar" title="Discover"/>
  <div className="search"><Search size={18} color="#6D6B77"/><input placeholder="Search trends, niches, formats…" value={q} onChange={e=>setQ(e.target.value)}/></div>
  <div className="tabs">{['All','Tech review','Setup','AI tools'].map(c=>
    <button key={c} className={`tab ${chip===c?'on':''}`} onClick={()=>setChip(c)}>{c}</button>)}</div>
  <Jev>Three trends fit your persona right now. The mic test window closes first — that is your move today.</Jev>
  {list.map((t,i)=><div className="card" key={t.id}>
    <div className="row"><div className="grow">
      <span className="pill">{t.cat}</span> <span className="pill green">{t.growth}</span>
      <h3 style={{margin:'10px 0 4px'}}>{t.title}</h3>
      <div className="small muted">{t.window} · Fit score {t.score}</div></div>
      <Spark points={[3,4,4,6,8,7,10+i*2]} color={i%2?'#F34F7E':'#7C43F5'}/></div>
    <div className="btn-row" style={{marginTop:14}}>
      <button className="btn secondary" onClick={()=>toggle(t.id)}><Bookmark size={16} fill={saved.includes(t.id)?'#7C43F5':'none'} color="#7C43F5"/> {saved.includes(t.id)?'Saved':'Save'}</button>
      <button className="btn" onClick={()=>go('idea')}>View idea <ArrowRight size={16}/></button></div>
  </div>)}
  {!list.length && <div className="card" style={{textAlign:'center'}}><b>No trends match</b><div className="small muted">Try a different search or category.</div></div>}
  <div className="darkcard"><div className="eyebrow" style={{color:'#FFD1E0'}}>Daily Top 10</div>
    <h3 style={{fontSize:21,margin:'8px 0'}}>Today's highest-fit ideas</h3>
    <p className="small" style={{opacity:.88,lineHeight:1.6}}>Ranked by trend momentum, persona fit and brand potential.</p>
    <button className="btn" style={{background:'#fff',color:'#7C43F5'}} onClick={()=>go('top10')}>See Daily Top 10</button></div>
 </div>;
}

export function Top10({go,toast}:{go:Nav;toast:Toast}){
 const [saved,setSaved]=useState<number[]>([]);
 return <div><Back go={go} to="discover"/><div className="eyebrow">Daily Top 10</div>
  <h1 style={{fontSize:30}}>Today's best ideas<br/>for Raj</h1>
  <p className="muted">Ranked for your persona, rhythm and audience.</p>
  <div className="card">{top10.map((t,i)=><div className="listrow" key={t}>
    <b className="grotesk" style={{fontSize:20,color:i<3?'#7C43F5':'#9A97A8',width:30}}>{i+1}</b>
    <button className="grow" style={{textAlign:'left'}} onClick={()=>go('idea')}><b style={{fontSize:14}}>{t}</b>
      <div className="small muted">Fit {96-i*3} · {i<3?'Breakout window':'Steady demand'}</div></button>
    <button aria-label="Save idea" onClick={()=>{setSaved(saved.includes(i)?saved.filter(x=>x!==i):[...saved,i]);toast(saved.includes(i)?'Removed from saved':'Saved to idea bank');}}>
      <Bookmark size={19} fill={saved.includes(i)?'#7C43F5':'none'} color="#7C43F5"/></button></div>)}</div>
  <p className="small muted" style={{textAlign:'center'}}>Showing your top 7 today — quality over quantity.</p></div>;
}

export function IdeaDetail({go,toast}:{go:Nav;toast:Toast}){
 const [open,setOpen]=useState(0); const [saved,setSaved]=useState(false);
 const t=trends[0];
 const acc=[['Why this is trending',t.why],['Your hook',`“${t.hook}”`],
  ['Shot plan','1. Hook in traffic (3s)  2. Wind + market test (20s)  3. 5G battery drain check (12s)  4. Honest verdict + who should buy (10s)'],
  ['Brand angle','Creator-gear brands are actively seeding review units this month. A strong test post positions you for a ₹25,000 paid follow-up.']];
 return <div><Back go={go} to="discover"/>
  <span className="pill">{t.cat}</span> <span className="pill green">{t.growth} searches</span>
  <h1 style={{fontSize:30}}>{t.title}</h1>
  <p className="muted">Fit score {t.score} · Best window: {t.window.toLowerCase()} · Reel, 45 seconds</p>
  <Jev>This is your highest-fit idea today. It matches your honest-reviewer style and the trend window is still open.</Jev>
  {acc.map(([h,b],i)=><div className="accordion" key={h}>
    <button onClick={()=>setOpen(open===i?-1:i)}>{h}<ChevronDown size={18} style={{transform:open===i?'rotate(180deg)':'none'}}/></button>
    {open===i&&<div className="body">{b}</div>}</div>)}
  <div className="btn-row" style={{marginTop:18}}>
    <button className="btn secondary" onClick={()=>{setSaved(!saved);toast(saved?'Removed from saved':'Saved to idea bank');}}>
      <Bookmark size={16} fill={saved?'#7C43F5':'none'} color="#7C43F5"/> {saved?'Saved':'Save'}</button>
    <button className="btn" onClick={()=>{toast('Draft created in Studio');go('editor');}}>Create draft</button></div>
 </div>;
}

/* ---------------- Studio ---------------- */
export function Studio({go,toast}:{go:Nav;toast:Toast}){
 const [tab,setTab]=useState('Drafts'); const [sheet,setSheet]=useState(false);
 const list=drafts.filter(d=>d.status===tab);
 return <div><Header go={go} sub="Workspace" title="Studio"/>
  <div className="card row" style={{background:'linear-gradient(135deg,rgba(124,67,245,.14),rgba(243,79,126,.1))'}}>
    <span className="thumb" style={{background:'#7C43F5'}}><Play/></span>
    <div className="grow"><b>Resume: Outdoor Mic Test</b><div className="small muted">Script 82% ready · last edited 2h ago</div></div>
    <button className="pill" onClick={()=>go('editor')}>Resume</button></div>
  <div className="tabs">{['Drafts','Ready','Planned','Published'].map(t=>
    <button key={t} className={`tab ${tab===t?'on':''}`} onClick={()=>setTab(t)}>{t}</button>)}</div>
  {list.map(d=><button className="card row" key={d.id} style={{width:'100%',textAlign:'left'}} onClick={()=>go('editor')}>
    <span className="thumb" style={{background:d.color}}><Mic size={20}/></span>
    <span className="grow"><b style={{fontSize:14}}>{d.title}</b><div className="small muted">{d.meta}</div></span>
    <span className="pill grey">{d.status}</span></button>)}
  {!list.length&&<div className="card" style={{textAlign:'center'}}><b>Nothing here yet</b><div className="small muted">Create something new below.</div></div>}
  <button className="btn" onClick={()=>setSheet(true)}><Plus size={18}/> New content</button>
  <button className="btn secondary" style={{marginTop:10}} onClick={()=>go('calendar')}><CalendarDays size={17}/> Content calendar</button>
  {sheet&&<Sheet title="New content" close={()=>setSheet(false)}>
    {[['Reel script','Hook, main points and CTA with Jev'],['Carousel','Slide-by-slide outline'],['Long video','Chapters, title and thumbnail ideas'],['Story sequence','Polls, questions and links']].map(([t,d])=>
      <button key={t} className="option" onClick={()=>{setSheet(false);toast(`${t} draft created`);go('editor');}}>
        <div className="ic"><Sparkles size={19}/></div><div className="grow"><b>{t}</b><div className="small muted">{d}</div></div></button>)}
  </Sheet>}
 </div>;
}

export function Editor({go,toast}:{go:Nav;toast:Toast}){
 const [hook,setHook]=useState('I tested this mic in traffic, wind and a crowded market — here is what broke first.');
 const [main,setMain]=useState('Traffic test: voice stays clear over horns.\nWind test: slight rumble, fixable with the deadcat.\n5G drain: 18% battery in one hour of hotspot + recording.');
 const [cta,setCta]=useState('Full verdict in comments. Follow for honest creator-gear tests every Mon, Wed, Fri and Sun.');
 const [refined,setRefined]=useState(false);
 return <div><Back go={go} to="studio" label="Studio"/>
  <div className="eyebrow">Script editor</div><h1 style={{fontSize:27}}>Outdoor Mic &amp; 5G Drain Test</h1>
  <div className="row" style={{gap:8}}><span className="pill">Reel · 45s</span><span className="pill green">Fit 94</span><span className="pill pink">Brand potential ₹25k</span></div>
  <div style={{marginTop:20}}><label>Hook (0–3s)</label><textarea className="input" value={hook} onChange={e=>setHook(e.target.value)}/>
  <label>Main points (3–38s)</label><textarea className="input" style={{minHeight:120}} value={main} onChange={e=>setMain(e.target.value)}/>
  <label>CTA (38–45s)</label><textarea className="input" value={cta} onChange={e=>setCta(e.target.value)}/></div>
  {refined&&<Jev>Tightened your hook and moved the verdict earlier — viewers decide in the first 3 seconds. Estimated retention is up.</Jev>}
  <button className="btn secondary" onClick={()=>{setHook('Traffic, wind, a packed market — I pushed this mic until it broke.');setRefined(true);toast('Jev refined your script');}}>
    <Sparkles size={17} color="#7C43F5"/> Refine with Jev</button>
  <button className="btn" style={{marginTop:10}} onClick={()=>{toast('Saved — marked Ready in Studio');go('studio');}}>Save &amp; mark ready</button>
 </div>;
}

export function Calendar({go,toast}:{go:Nav;toast:Toast}){
 const [day,setDay]=useState(3);
 const days=[['Mon',22],['Tue',23],['Wed',24],['Thu',25],['Fri',26],['Sat',27],['Sun',28]];
 const plan:Record<number,[string,string][]>={
  0:[['AI Tools I Actually Use Daily','Posted · 412K views']],2:[['₹999 Desk Setup Upgrades','Posted · 286K views']],
  3:[['Outdoor Mic & 5G Drain Test','Film today · post 7 PM']],4:[['Nothing launch reel','Brand deliverable due']],
  6:[['One Phone, 7 Days of Content','Planned · script ready']]};
 return <div><Back go={go} to="studio" label="Studio"/>
  <div className="eyebrow">Content calendar</div><h1 style={{fontSize:30}}>This week</h1>
  <p className="muted">Your 4-post rhythm: Mon, Wed, Fri, Sun.</p>
  <div className="week">{days.map(([d,n],i)=><button key={d} className={`day ${day===i?'on':''}`} onClick={()=>setDay(i)}>{d}<b>{n}</b></button>)}</div>
  <div className="card">{(plan[day]||[]).map(([t,s])=><Row key={t} title={t} sub={s} onClick={()=>go('editor')}/>)}
    {!(plan[day]||[]).length&&<div style={{textAlign:'center',padding:10}}><b>Rest day</b><div className="small muted">No post planned. Reply to comments, recharge.</div></div>}</div>
  <button className="btn" onClick={()=>toast('Added to your calendar')}>Plan a post</button></div>;
}

/* ---------------- Grow ---------------- */
export function Grow({go}:{go:Nav}){
 const [range,setRange]=useState('28 days');
 const pts='0,86 45,78 90,82 135,62 180,66 225,44 270,48 315,26 350,18';
 return <div><Header go={go} sub="Analytics" title="Grow"/>
  <div className="seg">{['7 days','28 days','90 days'].map(r=>
    <button key={r} className={range===r?'on':''} onClick={()=>setRange(r)}>{r}</button>)}</div>
  <div className="card"><div className="small muted">Total views · {range}</div>
    <div className="row between"><b className="grotesk" style={{fontSize:36}}>1.42M</b><span className="pill green"><TrendingUp size={12}/> +38%</span></div>
    <svg viewBox="0 0 350 100" style={{width:'100%',marginTop:10}}>
      <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7C43F5" stopOpacity=".35"/><stop offset="1" stopColor="#7C43F5" stopOpacity="0"/></linearGradient></defs>
      <polygon points={`${pts} 350,100 0,100`} fill="url(#g)"/>
      <polyline points={pts} fill="none" stroke="#7C43F5" strokeWidth="3" strokeLinecap="round"/></svg>
    <div className="row between small muted"><span>+18.4K followers</span><span>6.8% engagement</span><span>42K saves</span></div></div>
  <Jev>Real-world test videos get 2.3× more saves than desk reviews. Today's mic test is exactly the format your audience rewards.</Jev>
  <h3 style={{marginTop:20}}>Format comparison</h3>
  <div className="card">{[['Real-world tests',92,'#7C43F5'],['Desk reviews',64,'#F34F7E'],['AI tool lists',71,'#D97706'],['Setup tours',48,'#12A150']].map(([t,v,c])=>
    <div key={t as string} style={{margin:'14px 0'}}><div className="row between small"><b>{t}</b><span className="muted">avg {v}K views</span></div>
    <div className="bar" style={{marginTop:7}}><i style={{width:`${v}%`,background:c as string}}/></div></div>)}</div>
  <h3 style={{marginTop:20}}>Top performing</h3>
  <div className="card">
    <Row title="My Honest Brand Deal Rates" sub="412K views · 9.1% engagement" right={<span className="pill green">+212%</span>}/>
    <Row title="AI Tools I Actually Use Daily" sub="356K views · 38K saves" right={<span className="pill green">+164%</span>}/>
    <Row title="₹999 Desk Setup Upgrades" sub="286K views · 21K shares" right={<span className="pill green">+98%</span>}/>
  </div></div>;
}

/* ---------------- Business ---------------- */
export function Business({go,toast}:{go:Nav;toast:Toast}){
 const [open,setOpen]=useState<number|null>(1);
 return <div><Header go={go} sub="Money & deals" title="Business"/>
  <div className="darkcard"><div className="small" style={{opacity:.85}}>Total earnings this quarter</div>
    <b className="grotesk" style={{fontSize:38}}>₹1,42,500</b>
    <div className="row" style={{gap:22,marginTop:14}}>
      <div><div className="tiny" style={{opacity:.8}}>Awaiting payment</div><b>₹65,000</b></div>
      <div><div className="tiny" style={{opacity:.8}}>Overdue</div><b style={{color:'#FFB3C8'}}>₹28,000</b></div>
      <div><div className="tiny" style={{opacity:.8}}>Active deals</div><b>3</b></div></div></div>
  <Jev>boAt's ₹28,000 is 6 days overdue. I drafted a polite follow-up — send it before the Nothing deliverable on Friday.</Jev>
  <h3 style={{marginTop:20}}>Upcoming deliverables</h3>
  <div className="card">
    <Row title="Nothing launch reel" sub="Friday · script approval pending" right={<span className="pill amber">Due Fri</span>}/>
    <Row title="OnePlus camera test — post 3" sub="Next Tuesday · filming planned" right={<span className="pill">Planned</span>}/>
  </div>
  <h3 style={{marginTop:20}}>Brand deals</h3>
  {deals.map(d=><div className="card" key={d.id}>
    <button className="row" style={{width:'100%',textAlign:'left'}} onClick={()=>setOpen(open===d.id?null:d.id)}>
      <span className="avatar" style={{borderRadius:14}}>{d.brand[0]}</span>
      <span className="grow"><b>{d.brand}</b><div className="small muted">{d.title}</div></span>
      <span style={{textAlign:'right'}}><b>{d.amount}</b><div><span className={`pill ${d.tone}`}>{d.status}</span></div></span></button>
    {open===d.id&&<div style={{marginTop:14,borderTop:'1px solid var(--line)',paddingTop:14}}>
      <div className="small muted">{d.due}. Invoice, contract and usage rights are attached to this deal.</div>
      <div className="btn-row" style={{marginTop:12}}>
        <button className="btn secondary" onClick={()=>toast(`Invoice for ${d.brand} opened`)}>Invoice</button>
        <button className="btn" onClick={()=>toast(`Follow-up sent to ${d.brand}`)}>Follow up</button></div></div>}
  </div>)}
  <button className="btn" onClick={()=>go('adddeal')}><Plus size={18}/> Add deal</button>
 </div>;
}

export function AddDeal({go,toast}:{go:Nav;toast:Toast}){
 const [amount,setAmount]=useState(50000); const [brand,setBrand]=useState('');
 const gst=amount*0.18, tds=amount*0.10, net=amount+gst-tds;
 return <div><Back go={go} to="business" label="Business"/>
  <div className="eyebrow">New brand deal</div><h1 style={{fontSize:30}}>Add deal</h1>
  <p className="muted">Jev calculates GST and TDS so you know your real payout.</p>
  <div style={{marginTop:20}}><label>Brand name</label>
    <input className="input" placeholder="e.g. Nothing" value={brand} onChange={e=>setBrand(e.target.value)}/>
    <label>Deliverable</label><input className="input" placeholder="e.g. 1 reel + 2 stories"/>
    <label>Deal amount (₹)</label>
    <input className="input" type="number" value={amount} onChange={e=>setAmount(Number(e.target.value)||0)}/></div>
  <div className="card">
    <Row title="Deal amount" right={<b>{fmtINR(amount)}</b>}/>
    <Row title="GST (18%)" sub="Added on invoice" right={<b style={{color:'#12A150'}}>+ {fmtINR(gst)}</b>}/>
    <Row title="TDS (10%)" sub="Deducted by brand" right={<b style={{color:'#E11D48'}}>− {fmtINR(tds)}</b>}/>
    <div className="row between" style={{paddingTop:14}}><b>Net payout</b>
      <b className="grotesk" style={{fontSize:24,color:'#7C43F5'}}>{fmtINR(net)}</b></div>
  </div>
  <button className="btn" disabled={!brand.trim()||amount<=0}
    onClick={()=>{toast(`Deal with ${brand} added — net ${fmtINR(net)}`);go('business');}}>
    <Check size={17}/> Save deal</button>
  {!brand.trim()&&<p className="small muted" style={{textAlign:'center'}}>Enter a brand name to save.</p>}
 </div>;
}
