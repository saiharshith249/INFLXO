export type Screen =
 | 'welcome'|'signin'|'signup'|'forgot'
 | 'goals'|'niches'|'style'|'rhythm'|'connect'|'generating'|'persona'
 | 'today'|'discover'|'studio'|'grow'|'business'
 | 'idea'|'top10'|'editor'|'calendar'|'adddeal'|'profile';

export const trends = [
 {id:1,title:'Outdoor Mic & 5G Drain Test',cat:'Tech review',score:94,growth:'+212%',window:'Next 48 hours',why:'A new wave of creator gear launches is driving searches for real-world mic and battery tests.',hook:'I tested this mic in traffic, wind and a crowded market — here is what broke first.'},
 {id:2,title:'₹999 Desk Setup Upgrades',cat:'Setup',score:89,growth:'+164%',window:'This week',why:'Budget setup content is spiking ahead of the sale season.',hook:'Three upgrades under ₹999 that made my desk feel premium.'},
 {id:3,title:'AI Tools I Actually Use Daily',cat:'AI tools',score:86,growth:'+141%',window:'Next 3 days',why:'Creators are comparing AI workflows, not just listing tools.',hook:'I stopped using 7 AI tools. These 3 stayed.'},
];
export const top10 = [
 'Outdoor Mic & 5G Drain Test','₹999 Desk Setup Upgrades','AI Tools I Actually Use Daily',
 'One Phone, 7 Days of Content','Stop Posting at Random Times','My Honest Brand Deal Rates',
 '60-Second Lighting Fix',
];
export const drafts = [
 {id:1,title:'Outdoor Mic & 5G Drain Test',status:'Drafts',meta:'Script · 82% ready',color:'#7C43F5'},
 {id:2,title:'₹999 Desk Setup Upgrades',status:'Drafts',meta:'Hook ready · needs B-roll',color:'#F34F7E'},
 {id:3,title:'AI Tools I Actually Use Daily',status:'Ready',meta:'Ready to post · Today 7 PM',color:'#12A150'},
 {id:4,title:'One Phone, 7 Days of Content',status:'Planned',meta:'Planned · Tomorrow',color:'#D97706'},
 {id:5,title:'My Honest Brand Deal Rates',status:'Published',meta:'Published · 412K views',color:'#2563EB'},
];
export const deals = [
 {id:1,brand:'Nothing',title:'Nothing Phone (3) launch reel',amount:'₹65,000',status:'Awaiting payment',tone:'amber',due:'Deliverable due Fri'},
 {id:2,brand:'boAt',title:'boAt Airdopes review + story',amount:'₹28,000',status:'Overdue',tone:'pink',due:'Payment overdue by 6 days'},
 {id:3,brand:'OnePlus',title:'OnePlus camera test series',amount:'₹49,500',status:'In progress',tone:'green',due:'2 of 3 posts delivered'},
];
export const fmtINR = (n:number)=>'₹'+Math.round(n).toLocaleString('en-IN');
