window.build=async(plate)=>{
// ---------- P100 banner: 42 cols x 22 rows
plate('p100',24,a=>{
 a.t(1,1,'P100','w');a.t(6,1,'JLGC TEXT','y');a.t(30,1,'DEC 16 2026','c');
 a.bg(1,2.6,40,0.12,'c');
 a.t(1,3,'JORGE LUIS','y',{sx:3,sy:3});
 a.t(1,6,'GONZALEZ CCALLO','c',{sx:2,sy:2});
 a.bg(1,8.4,40,1,'g');a.t(2,8.4,'OPEN TO FULL-TIME ROLES','k');
 a.t(1,10.2,'Full-stack engineer from Peru. I ship','w');
 a.t(1,11.2,'SaaS products end to end, built by my','w');
 a.t(1,12.2,'own AI-agent software factory.','w');
 a.t(1,13.8,'INDEX','y',{sx:2,sy:2});
 const L=[['200','YOYOS','Sales system in production'],['300','FACTORY','Agents build it, I validate'],['302','COST','Per feature: $50-90 > $40'],['400','KOGOZ','POS + e-invoicing, live']];
 L.forEach((e,i)=>{const r=16.2+i*1.4;a.t(1,r,e[0],'c');a.t(5,r,e[1],'y');a.t(13,r,e[2],'w');});
 a.bg(1,22,40,1,'b');
 a.t(1,22,'<<','w');a.t(4,22,' YOYOS ','k',{bg:'r'});a.t(12,22,' FACTORY ','k',{bg:'g'});a.t(22,22,' KOGOZ ','k',{bg:'y'});a.t(30,22,' LINKEDIN ','k',{bg:'c'});
});
// ---------- section headers: 5 rows
const head=(id,num,title,tc,right,sub)=>{const big=title.length<=10;plate(id,big?7:6,a=>{
 a.t(1,1,'P'+num,'w');a.t(6,1,'JLGC TEXT','y');
 a.t(1,2.2,title,tc,big?{sx:3,sy:3}:{sx:2,sy:2});
 a.t(1,big?5.5:4.5,sub,'w');})};
head('p200','200','YOYOS','y','','Sales system for social sellers. Live.');
head('p300','300','FACTORY','g','','Agents write the code. I validate it.');
head('p400','400','KOGOZ','y','','POS + electronic invoicing. Live.');
// ---------- P201 screenshot
await plate('p201',22.6,a=>{a.t(1,1,'P201','w');a.t(6,1,'ORDERS','y');a.t(13,1,'Kira Store demo, web app','w');
 return a.img('yoyos-orders-raw.png',1,2.6,40)});
// ---------- P301 flow
plate('p301',25,a=>{
 a.t(1,1,'P301','w');a.t(6,1,'HOW A TASK BECOMES A PR','y');
 a.t(1,3,' TODOIST TASK ','k',{bg:'w'});a.t(16,3,'>','w');a.t(18,3,' COORDINATOR ','k',{bg:'m'});a.t(32,3,'in Orca','m');
 a.t(3,4.2,'never codes: dispatches, validates','d');a.t(3,5.2,'every output at system level, merges','d');
 a.t(1,7,'STAGE','c');a.t(13,7,'AUTHOR','c');a.t(28,7,'REVIEWER','c');
 const S=[['1','PRODUCT','writer','product rev',null],['2','DESIGN','architect','design rev',null],['3','EACH TASK','implementer','code review','parallel, a worktree each'],['4','BRANCH','fix workers','verifier','CI, E2E, screenshots'],['5','FINAL PR','CI fixer','GitHub CI',null]];
 let r=8.4;for(const s of S){a.t(1,r,s[0],'c');a.t(3,r,s[1],'w');a.t(13,r,s[2],'w');a.t(25,r,'<>','y');a.t(28,r,s[3],'w');r+=1.1;if(s[4]){a.t(13,r,s[4],'d');r+=1.1}r+=0.3}
 a.t(1,r+0.6,' ALL GREEN ','k',{bg:'g'});a.t(13,r+0.6,'>','w');a.t(15,r+0.6,' I CONFIRM + MERGE ','k',{bg:'y'});
 r+=2.4;
 a.t(1,r,'REJECTED','r');a.t(10,r,'> back to the same author','w');
 a.t(1,r+1.1,'3 ROUNDS','r');a.t(10,r+1.1,'> escalates to me','w');
 a.t(1,r+2.2,'MEMORY','c');a.t(10,r+2.2,'> happy-memory, shared','w');
});
// ---------- P302 scoreboard
plate('p302',23,a=>{
 a.t(1,1,'P302','w');a.t(6,1,'COST PER FEATURE','y');
 const B=(col,row,label,before,after,ratio)=>{a.t(col,row,label,'w');let c=a.t(col,row+1.2,before,'r',{sy:2});a.t(c+1,row+1.2,'>','y',{sy:2});a.t(c+3,row+1.2,after,'c',{sx:2,sy:2});a.bar(col,row+3.4,18,'r');a.bar(col,row+3.9,18*ratio,'c');};
 B(1,3,'MEDIAN FEATURE','$50-90','$40',40/70);B(22,3,'REVIEWERS/FEATURE','$27','$13',13/27);
 B(1,8,'2ND REVIEW ROUND','$4.2','$0.7',0.7/4.2);B(22,8,'COORDINATOR CTX','213K','103K',103/213);
 B(1,13,'IMPLEMENTER CTX/STEP','48K','29K',29/48);
 a.t(25,13.2,'BEFORE','r');a.bar(32,13.45,1,'r');a.t(25,14.4,'AFTER','c');a.bar(32,14.65,1,'c');
 a.t(1,18.4,'CF = T x ST x PS x TP x PT','y',{sy:2});
 a.t(1,20.6,'tasks x sessions x steps x tokens per','w');a.t(1,21.6,'step x price per token','w');
});
};
