(()=>{
const R=matchMedia('(prefers-reduced-motion: reduce)'),D=document,M='#53f5b0',V='#8979ff',L='#a99cff',P='#f3f6f2',G='#bdc9d5',N='#2c3a4d',I='#081525';
D.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
D.querySelectorAll('.rv').forEach(e=>io.observe(e));
const tr=D.querySelector('.track');const ds=[...D.querySelectorAll('.track details')];
const sc=()=>{const r=tr.getBoundingClientRect(),y=innerHeight*.62;tr.style.setProperty('--p',Math.max(0,Math.min(1,(y-r.top)/r.height)));ds.forEach(d=>d.classList.toggle('lit',d.getBoundingClientRect().top+30<y))};
addEventListener('scroll',sc,{passive:true});addEventListener('resize',sc);ds.forEach(d=>d.addEventListener('toggle',sc));sc();
let W,H,S,x;
const T=(s,X,Y,c,z=14,w=400,f='Inter',a='left')=>{x.font=`${w} ${Math.max(11,z*S)}px "${f}",sans-serif`;x.fillStyle=c;x.textAlign=a;x.fillText(s,X,Y)};
const rr=(X,Y,w,h,r)=>{x.beginPath();x.roundRect(X,Y,w,h,r)};
const cl=v=>Math.max(0,Math.min(1,v)),ez=v=>{v=cl(v);return v*v*(3-2*v)};
const rnd=i=>{const s=Math.sin(i*127.1+3.7)*43758.5453;return s-Math.floor(s)};
const scenes={
/* an estate is scanned, sorted, patched and checked again */
vg101(t){const c=t%20,n=14,m=10,g=W*.88/n,x0=W*.06,y0=H*.17,B=[];for(let i=0;i<n*m;i++){const r=rnd(i*3.1+1);if(r>.66)B.push(i)}
 const hot=i=>rnd(i+.7)>.72,ord=[...B].sort((a,b)=>(hot(b)-hot(a))||rnd(a+9)-rnd(b+9)),keep=ord.length-2,sw=cl((c-.5)/4.2),re=cl((c-14)/3.2),out=1-ez((c-18.9)/1);let open=0,done=0;
 for(let i=0;i<n*m;i++){const q=i%n,r=Math.floor(i/n),X=x0+q*g,Y=y0+r*g*.94,u=(q+.5)/n,k=ord.indexOf(i),seen=k>=0&&sw>u,z=k>=0&&k<keep?7+k/keep*6.2:99,f=seen?ez((c-z)/.5):0,h=k>=0&&hot(i),lift=seen&&h&&!f?1+.09*Math.sin(t*5+i):1,w=g*.76*lift,e=(g*.76-w)/2;
  if(seen){if(f>.5)done++;else open++}
  x.globalAlpha=k>=0&&seen?out*(f?.35+.65*f:1)+(1-out)*.4:.4;rr(X+e,Y+e,w,w*.86,4*S);x.fillStyle=seen&&out>.5?(f>.5?M:h?V:'rgba(137,121,255,.5)'):N;x.fill();x.globalAlpha=1;
  if(seen&&k>=keep&&c>13.4&&out>.5){x.strokeStyle=L;x.lineWidth=2*S;rr(X-3*S,Y-3*S,g*.76+6*S,g*.65+6*S,6*S);x.stroke()}
  if(f>0&&f<1){x.strokeStyle=M;x.lineWidth=2*S;x.globalAlpha=1-f;x.beginPath();x.arc(X+g*.38,Y+g*.33,g*(.4+f*.7),0,7);x.stroke();x.globalAlpha=1}}
 for(const v of [sw,re])if(v>0&&v<1){const X=x0+W*.88*v,q=x.createLinearGradient(X-70*S,0,X,0);q.addColorStop(0,'rgba(83,245,176,0)');q.addColorStop(1,'rgba(83,245,176,.28)');x.fillStyle=q;x.fillRect(X-70*S,y0-8*S,70*S,g*.94*m+8*S);x.fillStyle=M;x.fillRect(X-1.5*S,y0-8*S,3*S,g*.94*m+8*S)}
 const st=['Scan','Prioritise','Patch','Verify'],a=c<5?0:c<7?1:c<14?2:3;st.forEach((s,i)=>T(s,x0+i*W*.225,H*.1,i==a?M:G,17,i==a?700:400));
 T(open+' open',x0,H*.945,P,20,700);T(done+' fixed',x0+W*.24,H*.945,M,20,700);if(c>13.4&&out>.5)T('2 exceptions, with an end date',x0+W*.88,H*.945,L,14,500,'Inter','right')},
/* many findings pass three questions; few reach the top of the list */
vg101b(t){const Q=['Is it being exploited?','Can an attacker reach it?','Does the system matter?'],y=[.2,.42,.64],n=90;
 for(let i=0;i<n;i++){const u=(t*.11+i/n)%1,j=Math.floor(t*.11+i/n),id=i+j*97,r=rnd(id),stop=r<.5?0:r<.78?1:r<.92?2:3,Y=u*H*1.02,lim=stop<3?H*y[stop]-22*S:1e9,sp=.86-.62*cl(Y/(H*.7)),X0=W/2+(rnd(id+.3)-.5)*W*sp;let X=X0,al=1,Z=Y;
  if(Y>lim){const d=(Y-lim)/(H*.16);Z=lim+Math.min(d,1)*H*.05;X=X0+(X0<W/2?-1:1)*d*W*.3;al=1-cl(d)}
  if(al<=0)continue;const pass=stop==3&&Y>H*y[2];x.globalAlpha=al;x.fillStyle=pass?M:V;x.beginPath();x.arc(X,Z,(pass?6:4)*S,0,7);x.fill();x.globalAlpha=1}
 Q.forEach((s,i)=>{const Y=H*y[i],w=W*(.88-.2*i),X=(W-w)/2;x.fillStyle=I;rr(X,Y-17*S,w,34*S,8*S);x.fill();x.strokeStyle=N;x.lineWidth=1.5*S;x.stroke();T(s,W/2,Y+6*S,P,15.5,600,'Inter','center')});
 x.fillStyle='#0d1c30';x.fillRect(0,0,W,H*.11);x.fillRect(0,H*.83+2*S,W,H*.2);T('Everything the scanner found',W/2,H*.075,G,15,500,'Inter','center');x.fillStyle='rgba(83,245,176,.14)';rr(W*.29,H*.83,W*.42,46*S,10*S);x.fill();x.strokeStyle=M;x.lineWidth=2*S;x.stroke();T('Fix these first',W/2,H*.83+30*S,M,18,700,'Inter','center')},
/* rollout in rings: a fault in ring 2 stops it, rolls back, then it goes on */
vg101c(t){const c=t%17,cx=W*.335,cy=H*.5,R=[[1,0],[8,.13],[16,.235],[26,.345]],N1=['Test','Pilot','Early','Everyone'],bad=c>4.6&&c<7.4,on=[ez(c/.8),ez((c-1.8)/1),c<4?ez((c-3.4)/.9):c<6.2?1:c<7.4?1-ez((c-6.2)/.9):ez((c-8.8)/1),ez((c-10.8)/1.6)],out=1-ez((c-16)/.8);
 R.forEach(([n,r],k)=>{if(r){x.strokeStyle=N;x.lineWidth=1.5*S;x.beginPath();x.arc(cx,cy,r*H*1.25,0,7);x.stroke()}
  for(let i=0;i<n;i++){const a=i/n*6.2832+k*.4,q=on[k]*out>i/n*.8+.1,f=k==2&&bad&&i%5==1&&q;x.fillStyle=f?L:q?M:N;x.beginPath();x.arc(cx+Math.cos(a)*r*H*1.25,cy+Math.sin(a)*r*H*1.25,(k?6.5:11)*S*(f?1.25+.2*Math.sin(t*9):1),0,7);x.fill();if(f){x.strokeStyle=L;x.lineWidth=2*S;x.beginPath();x.arc(cx+Math.cos(a)*r*H*1.25,cy+Math.sin(a)*r*H*1.25,13*S,0,7);x.stroke()}}});
 N1.forEach((s,k)=>{const Y=H*(.25+k*.12),q=on[k]*out>.9;x.fillStyle=q?M:N;x.beginPath();x.arc(W*.713,Y-5*S,6*S,0,7);x.fill();T(s,W*.745,Y,q?P:G,17,q?600:400)});
 const msg=c<4.6?'Roll out in rings':c<6.2?'Fault found: stop':c<7.4?'Roll back':c<8.8?'Fix and test again':c<12.6?'Continue':'Done, then rescan';T(msg,W*.69,H*.78,bad?L:M,15.5,700)}
};

Object.assign(scenes,{
/* closing mark: the ESLabs book opens */
mark(t){const u=.5+.5*Math.sin(t*.9),g=H*.05+u*H*.045,b=H*.44,w=H*.27,sl=H*.15,cx=W/2,cy=H*.52,q=(X,Y,w,h,s,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(X,Y);x.lineTo(X+w,Y+s);x.lineTo(X+w,Y+s+h);x.lineTo(X,Y+h);x.closePath();x.fill()};q(cx-g/2-w,cy-b/2-sl/2,w,b,sl,M);q(cx+g/2,cy-b/2+sl*.62,w,b,-sl,V);q(cx+g/2,cy-b/2-H*.02-u*H*.05+sl*.05,w,H*.07,-sl,V)}
});

const stills={vg101:11.5,vg101b:6,vg101c:5.2,mark:1.7};
let paused=R.matches,last=0,raf=0;
const st=[...D.querySelectorAll('canvas[data-scene]')].map(c=>({c,k:c.dataset.scene,x:c.getContext('2d'),t:0,on:false}));
const size=o=>{const r=o.c.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2);o.W=r.width;o.H=r.height;o.c.width=r.width*q;o.c.height=r.height*q;o.x.setTransform(q,0,0,q,0,0)};
const draw=(o,t)=>{W=o.W;H=o.H;S=W/560;x=o.x;x.clearRect(0,0,W,H);scenes[o.k](t)};
const tick=n=>{const d=last?Math.min(.05,(n-last)/1000):0;last=n;let any=false;st.forEach(o=>{if(o.on){any=true;o.t+=d;draw(o,o.t)}});raf=any&&!paused?requestAnimationFrame(tick):0};
const go=()=>{if(!raf&&!paused){last=0;raf=requestAnimationFrame(tick)}};
const pb=D.querySelector('.pause'),lab=()=>{pb.setAttribute('aria-label',paused?'Play animations':'Pause animations');pb.title=pb.getAttribute('aria-label');pb.innerHTML=`<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="${paused?'M3 1l11 7-11 7z':'M3 1h3.5v14H3zM9.5 1H13v14H9.5z'}"/></svg>`;D.documentElement.classList.toggle('still',paused)};
pb.hidden=false;pb.onclick=()=>{paused=!paused;lab();if(paused){cancelAnimationFrame(raf);raf=0}else go()};lab();
const redraw=()=>st.forEach(o=>{size(o);draw(o,paused&&o.t<1||R.matches?stills[o.k]:o.t)});
addEventListener('resize',redraw);redraw();D.fonts&&D.fonts.ready.then(redraw);
const vo=new IntersectionObserver(es=>{es.forEach(e=>{const o=st.find(q=>q.c==e.target);if(e.isIntersecting&&!o.on&&o.k.length>5&&o.k!='mark')o.t=0;o.on=e.isIntersecting});go()},{rootMargin:'-40px'});st.forEach(o=>vo.observe(o.c));
window.__still=(t,k)=>{paused=true;cancelAnimationFrame(raf);raf=0;const o=st.find(q=>q.k==k)||st[0];draw(o,t)};
/* numbers count up once */
if(!R.matches){const f=D.querySelector('.facts');new IntersectionObserver((e,ob)=>{if(!e[0].isIntersecting)return;ob.disconnect();f.querySelectorAll('dd').forEach(d=>{const v=+d.textContent,s=performance.now();if(isNaN(v))return;const r=n=>{const u=cl((n-s)/1100);d.textContent=Math.round(v*(1-Math.pow(1-u,3)));if(u<1)requestAnimationFrame(r);else d.textContent=v};requestAnimationFrame(r)})}).observe(f)}
/* list items arrive one after another */
D.querySelectorAll('.in,.out').forEach(g=>g.querySelectorAll('li').forEach((l,i)=>l.style.setProperty('--i',i)));
})();
