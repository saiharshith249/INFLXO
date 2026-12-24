import { useEffect, useRef, useState } from 'react';
import { Briefcase, Compass, Home, PenTool, TrendingUp } from 'lucide-react';
import type { Screen } from './data';
import { Connect, Forgot, Generating, Goals, Niches, Persona, Rhythm, SignIn, SignUp, Style, Welcome } from './screens/Auth';
import { AddDeal, Business, Calendar, Discover, Editor, Grow, IdeaDetail, Studio, Today, Top10 } from './screens/Main';
import { Profile } from './screens/Profile';

const tabs:{id:Screen;label:string;Icon:any}[]=[
 {id:'today',label:'Today',Icon:Home},{id:'discover',label:'Discover',Icon:Compass},
 {id:'studio',label:'Studio',Icon:PenTool},{id:'grow',label:'Grow',Icon:TrendingUp},
 {id:'business',label:'Business',Icon:Briefcase}];
const tabScreens:Screen[]=['today','discover','studio','grow','business','idea','top10','editor','calendar','adddeal','profile'];
const activeTab=(s:Screen):Screen=> s==='idea'||s==='top10'?'discover':s==='editor'||s==='calendar'?'studio':s==='adddeal'?'business':'today'===s||s==='profile'?'today':s;

export default function App(){
 const [screen,setScreen]=useState<Screen>('welcome');
 const [dark,setDark]=useState(()=>localStorage.getItem('inflxo-theme')==='dark');
 const [toastMsg,setToastMsg]=useState('');
 const timer=useRef<number|undefined>(undefined);
 const scrollRef=useRef<HTMLDivElement>(null);
 const go=(s:Screen)=>{setScreen(s);scrollRef.current?.scrollTo({top:0});};
 const toast=(m:string)=>{setToastMsg(m);window.clearTimeout(timer.current);
   timer.current=window.setTimeout(()=>setToastMsg(''),3200);};
 useEffect(()=>{localStorage.setItem('inflxo-theme',dark?'dark':'light');},[dark]);
 const showNav=tabScreens.includes(screen);
 const props={go,toast};
 return <div className={`app ${dark?'dark':''} ${showNav?'':'no-nav'}`}>
  <div className="scroll" ref={scrollRef}>
   {screen==='welcome'&&<Welcome go={go}/>}
   {screen==='signin'&&<SignIn {...props}/>}
   {screen==='signup'&&<SignUp go={go}/>}
   {screen==='forgot'&&<Forgot {...props}/>}
   {screen==='goals'&&<Goals go={go}/>}
   {screen==='niches'&&<Niches go={go}/>}
   {screen==='style'&&<Style go={go}/>}
   {screen==='rhythm'&&<Rhythm go={go}/>}
   {screen==='connect'&&<Connect {...props}/>}
   {screen==='generating'&&<Generating go={go}/>}
   {screen==='persona'&&<Persona {...props}/>}
   {screen==='today'&&<Today {...props}/>}
   {screen==='discover'&&<Discover {...props}/>}
   {screen==='top10'&&<Top10 {...props}/>}
   {screen==='idea'&&<IdeaDetail {...props}/>}
   {screen==='studio'&&<Studio {...props}/>}
   {screen==='editor'&&<Editor {...props}/>}
   {screen==='calendar'&&<Calendar {...props}/>}
   {screen==='grow'&&<Grow go={go}/>}
   {screen==='business'&&<Business {...props}/>}
   {screen==='adddeal'&&<AddDeal {...props}/>}
   {screen==='profile'&&<Profile {...props} dark={dark} setDark={setDark}/>}
  </div>
  {toastMsg&&<div className="toast">{toastMsg}</div>}
  {showNav&&<nav className="bottomnav">{tabs.map(({id,label,Icon})=>
    <button key={id} className={`navitem ${activeTab(screen)===id?'on':''}`} onClick={()=>go(id)}>
      <Icon size={21}/>{label}</button>)}</nav>}
 </div>;
}
