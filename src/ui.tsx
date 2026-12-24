import { ArrowLeft, Bell, ChevronRight, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Screen } from './data';

export type Nav = (s:Screen)=>void;
export type Toast = (m:string)=>void;

export function Header({title,sub,go,avatar=true}:{title:string;sub?:string;go:Nav;avatar?:boolean}){
 return <div className="topbar"><div className="grow">
   {sub && <div className="eyebrow">{sub}</div>}<h2 style={{fontSize:26}}>{title}</h2></div>
   <button className="icon-btn" aria-label="Notifications" onClick={()=>go('profile')}><Bell size={19}/><span className="dot"/></button>
   {avatar && <button className="avatar" style={{marginLeft:10}} onClick={()=>go('profile')} aria-label="Profile">RS</button>}
 </div>;
}
export function Back({go,to,label}:{go:Nav;to:Screen;label?:string}){
 return <button className="row" style={{fontWeight:700,marginBottom:14}} onClick={()=>go(to)}><ArrowLeft size={19}/> {label||'Back'}</button>;
}
export function Progress({step,total=6}:{step:number;total?:number}){
 return <div style={{margin:'6px 0 22px'}}><div className="row between small muted" style={{marginBottom:8}}><span>Step {step} of {total}</span><span>{Math.round(step/total*100)}%</span></div>
 <div className="progress"><i style={{width:`${step/total*100}%`}}/></div></div>;
}
export function Jev({children}:{children:ReactNode}){
 return <div className="jev"><div className="orb"/><div><div className="row" style={{gap:6,fontWeight:800}}><Sparkles size={15} color="#7C43F5"/> Jev</div>
 <div className="small" style={{lineHeight:1.55,marginTop:4}}>{children}</div></div></div>;
}
export function Sheet({title,close,children}:{title:string;close:()=>void;children:ReactNode}){
 return <div className="sheet-wrap" onClick={close}><div className="sheet" onClick={e=>e.stopPropagation()}>
 <div className="handle"/><h3 style={{fontSize:20,marginBottom:8}}>{title}</h3>{children}</div></div>;
}
export function Row({title,sub,right,onClick}:{title:string;sub?:string;right?:ReactNode;onClick?:()=>void}){
 return <button className="listrow" onClick={onClick}><div className="grow"><div style={{fontWeight:700,fontSize:14}}>{title}</div>
 {sub&&<div className="small muted" style={{marginTop:2}}>{sub}</div>}</div>{right??<ChevronRight size={18} color="#9A97A8"/>}</button>;
}
export function Spark({points,color='#7C43F5'}:{points:number[];color?:string}){
 const max=Math.max(...points),min=Math.min(...points);
 const pts=points.map((p,i)=>`${i/(points.length-1)*72},${26-((p-min)/(max-min||1))*22}`).join(' ');
 return <svg width="74" height="30" viewBox="0 0 74 30"><polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
