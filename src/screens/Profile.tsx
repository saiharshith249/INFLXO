import { useState } from 'react';
import { Crown, Moon, Sun } from 'lucide-react';
import { Back, Row, type Nav, type Toast } from '../ui';

export function Profile({go,toast,dark,setDark}:{go:Nav;toast:Toast;dark:boolean;setDark:(d:boolean)=>void}){
 const [notif,setNotif]=useState(true); const [brief,setBrief]=useState(true); const [dealsN,setDealsN]=useState(false);
 const Toggle=({on,set,label}:{on:boolean;set:(v:boolean)=>void;label:string})=>
  <button aria-label={label} className={`toggle ${on?'on':''}`} onClick={()=>set(!on)}><i/></button>;
 return <div><Back go={go} to="today" label="Today"/>
  <div className="card" style={{textAlign:'center',padding:26}}>
    <div className="avatar" style={{width:76,height:76,fontSize:26,margin:'0 auto'}}>RS</div>
    <h2 style={{marginTop:14}}>Raj Sharma</h2>
    <div className="small muted">@rajcreates · Tech reviews &amp; AI tools</div>
    <div className="row" style={{justifyContent:'center',gap:8,marginTop:12}}>
      <span className="pill"><Crown size={12}/> INFLXO Pro</span><span className="pill grey">248K followers</span></div>
  </div>
  <h3 style={{marginTop:20}}>Creator persona</h3>
  <div className="card">
    <Row title="Style" sub="Honest reviewer, real-world tests" onClick={()=>go('persona')}/>
    <Row title="Niches" sub="Tech reviews · AI tools · Creator gear" onClick={()=>go('niches')}/>
    <Row title="Rhythm" sub="4 posts/week · Mon, Wed, Fri, Sun" onClick={()=>go('rhythm')}/>
    <Row title="Connected accounts" sub="Instagram connected" onClick={()=>go('connect')}/>
  </div>
  <h3 style={{marginTop:20}}>Appearance</h3>
  <div className="card">
    <div className="seg">
      <button className={!dark?'on':''} onClick={()=>setDark(false)}><Sun size={15} style={{verticalAlign:-2}}/> Light</button>
      <button className={dark?'on':''} onClick={()=>setDark(true)}><Moon size={15} style={{verticalAlign:-2}}/> Dark</button>
    </div>
    <p className="small muted">Warm pearl by day, deep ink by night. Applies instantly across INFLXO.</p>
  </div>
  <h3 style={{marginTop:20}}>Notifications</h3>
  <div className="card">
    <div className="listrow"><div className="grow"><b style={{fontSize:14}}>Daily briefing</b><div className="small muted">Jev's plan, every morning at 8 AM</div></div><Toggle label="Daily briefing" on={brief} set={setBrief}/></div>
    <div className="listrow"><div className="grow"><b style={{fontSize:14}}>Trend alerts</b><div className="small muted">When a breakout trend fits your persona</div></div><Toggle label="Trend alerts" on={notif} set={setNotif}/></div>
    <div className="listrow"><div className="grow"><b style={{fontSize:14}}>Deal reminders</b><div className="small muted">Deliverables and overdue payments</div></div><Toggle label="Deal reminders" on={dealsN} set={setDealsN}/></div>
  </div>
  <h3 style={{marginTop:20}}>Subscription</h3>
  <div className="darkcard"><div className="row between"><div><b className="grotesk" style={{fontSize:20}}>INFLXO Pro</b>
    <div className="small" style={{opacity:.88}}>Unlimited ideas, deal tracking, Jev insights</div></div>
    <div style={{textAlign:'right'}}><b className="grotesk" style={{fontSize:22}}>₹799</b><div className="tiny" style={{opacity:.85}}>/month</div></div></div>
    <button className="btn" style={{background:'#fff',color:'#7C43F5',marginTop:16}} onClick={()=>toast('Pro plan active — renews next month')}>Manage plan</button></div>
  <div className="card">
    <Row title="Help & support" onClick={()=>toast('Support opens in the full app')}/>
    <Row title="Privacy & data" onClick={()=>toast('Your data stays yours')}/>
    <Row title="Sign out" onClick={()=>go('welcome')}/>
  </div>
  <p className="tiny muted" style={{textAlign:'center'}}>INFLXO · Creator Operating System</p>
 </div>;
}
