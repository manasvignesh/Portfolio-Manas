document.addEventListener('portfolio:ready',()=>{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const data=[
['React','#102636','#73edff','Built the article feed and discovery interface.',1],
['TypeScript','#2157d4','#fff','Used typed speech events to update live captions.',2],
['Python','#ffe485','#162c54','Wrote research scripts using only the standard library.',3],
['Three.js','#f24e29','#161320','Rendered the court and shuttle in 3D.',4],
['Firebase','#321633','#ffb52d','Connected sign-in and data sync for readers.',1],
['Speech APIs','#643ada','#fafafa','Turned spoken lectures into accessible captions.',2],
['MediaPipe','#c8f695','#13301f','Tracked upper-body movement with a webcam.',4],
['Godot','#94eaff','#10204b','Simulated contraptions built from everyday parts.',5]]
const q=s=>document.querySelector(s),root=q('#skills'),field=q('.field')
let grid=''
for(let i=-7;i<=7;i++){
 const x=600+i*81
 grid+='<path d="M'+x+' 0 Q'+(x+i*64)+' 400 '+x+' 800"/>'
}
q('#grid').innerHTML=grid
let current=-1
const tiles=data.map(([name,bg,ink],i)=>{
 const el=document.createElement('button')
 el.className='tile'
 el.style.cssText='--bg:'+bg+';--ink:'+ink
 let art=''
 for(let j=0;j<18;j++)art+='<ellipse cx="'+(i%2?165:32)+'" cy="60" rx="'+(20+j*5)+'" ry="'+(8+j*2)+'" transform="rotate('+(i*26+j*5)+' '+(i%2?165:32)+' 60)"/>'
 el.innerHTML='<svg viewBox="0 0 200 110" fill="none" stroke="currentColor" aria-hidden="true">'+art+'</svg><span>'+name+'</span>'
 field.append(el)
 el.onclick=()=>choose(i)
 return el
})
function choose(i){
 i=(i+8)%8
 if(i===current)return
 current=i
 const [name,,,detail,n]=data[i]
 tiles.forEach((el,k)=>el.setAttribute('aria-pressed',k===i))
 q('.readout small').textContent='0'+(i+1)+' / 08'
 q('.readout h3').textContent=name
 q('.readout p').textContent=detail
 const link=q('.readout a')
 link.href='#project'+n
 link.textContent=q(n===1?'#breakpoint h3':'#project'+n+' h3').textContent+' \u2197'
 if(!reduce)gsap.fromTo('.readout>div',{y:8,opacity:.35},{y:0,opacity:1,duration:.28,overwrite:true})
}
const fly=q('#fly'),gridEl=q('#grid')
fly.setAttribute('role','button')
fly.setAttribute('aria-label','Drag Manas or use arrow keys')
fly.tabIndex=0
let drag=null,tilt=0
fly.onpointerdown=e=>{fly.setPointerCapture(e.pointerId);drag=e.clientX}
fly.onpointermove=e=>{if(drag!==null)tilt=Math.max(-15,Math.min(15,(e.clientX-drag)*.14))}
fly.onpointerup=e=>{if(drag!==null&&Math.abs(e.clientX-drag)<4)tilt=10;drag=null}
fly.onpointercancel=()=>{drag=null}
fly.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight','Enter',' '].includes(e.key)){
 e.preventDefault();e.stopPropagation();tilt=e.key==='ArrowLeft'?-12:12
 }}
const lines=Array.from({length:7},()=>{
 const path=document.createElementNS('http://www.w3.org/2000/svg','path')
 gridEl.append(path);return path
})
let phase=0,target=0,paused=reduce,active=false,hold=0,hover=0
const toggle=document.createElement('button')
q('.skilltop span').replaceWith(toggle)
function label(){toggle.textContent=paused?'Resume skill motion':'Pause skill motion'}
label()
toggle.onclick=()=>{paused=!paused;target=phase;label()}
function render(){
 const w=field.clientWidth,h=field.clientHeight,mob=w<=760
 if(!w||!h)return
 tiles.forEach((el,i)=>{
 const t=((i-phase+4.5)%8+8)%8/8
 const theta=i*Math.PI+1.04+(0.5-t)*Math.PI*2
 const side=Math.sin(theta),depth=Math.cos(theta)
 const x=w*side*(mob?.368:.374)
 const y=h*(t-.5)*1.22
 const edge=Math.max(0,(Math.abs(t-.5)-.32)*5.55)
 const scale=.88+.24*depth
 const front=depth>0 && i%2===0
 el.style.zIndex=front?150:30
 el.style.opacity=(.87+.13*depth)*Math.min(1,(.5-Math.abs(t-.5))*18)
 el.style.pointerEvents=edge>.5?'none':'auto'
 el.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px) rotateY('+(-side*66)+'deg) rotateX('+((t-.5)*edge*130)+'deg) rotateZ('+side*4+'deg) scale('+scale+')'
 })
 lines.forEach((el,i)=>{
 const y=(((i-phase*.8)%7+7)%7)*142-100
 el.setAttribute('d','M0 '+y+' Q600 '+(y+(400-y)*.21)+' 1200 '+y)
 })
 if(Math.abs(tilt-lastLean)>.05){
 const lean=Math.abs(tilt)<.1?0:tilt
 fly.dispatchEvent(new CustomEvent('flightpose',{detail:lean}))
 lastLean=lean
 }
}
function focusSkill(i){
 choose(i)
 hold=performance.now()+4500
}
tiles.forEach((el,i)=>{
 el.onclick=()=>focusSkill(i)
 el.onpointerenter=e=>{if(e.pointerType==='mouse')hover=performance.now()+1000}
 el.onpointerleave=()=>hover=0
})
function step(delta){
 const i=(current+delta+8)%8
 target=i+.5+8*Math.round((phase-i-.5)/8)
 if(paused){phase=target;render()}
 focusSkill(i)
}
q('.readout button').onclick=()=>step(-1)
q('.readout button:last-child').onclick=()=>step(1)
root.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}}
let lastLean=0
render();choose(0)
window.addEventListener('resize',render)
ScrollTrigger.create({trigger:root,start:'top 6%',end:'bottom 10%',toggleClass:{targets:document.body,className:'inskills'}})
new IntersectionObserver(([entry])=>active=entry.isIntersecting).observe(root)
let prev=0
ScrollTrigger.create({trigger:root,start:'top top',end:'bottom bottom',onUpdate:s=>{
 const shift=(s.progress-prev)*12
 prev=s.progress
 if(!paused){target+=shift*.72;hold=0}
}})
gsap.ticker.add((time,ms)=>{
 if(!active)return
 const dt=Math.min(ms,65)/1000
 if(drag===null)tilt*=Math.exp(-dt*5)
 if(!paused){
 const manual=performance.now()<hold
 if(!manual&&performance.now()>hover)target+=dt*.53
 phase+=(target-phase)*(1-Math.exp(-dt*6))
 if(!manual)choose((Math.floor(phase)%8+8)%8)
 }
 render()
})
},{once:true})
