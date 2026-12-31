const $=s=>document.querySelector(s)
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const time=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'})
function tick(){$('time').textContent=time.format(new Date())+' IST'}
tick();setInterval(tick,1000)
gsap.registerPlugin(ScrollTrigger)
const vault=$('#vault')
for(let i=-6;i<=6;i++){
 const x=600+i*110,y=400+i*122
 vault.innerHTML+='<path d="M'+x+' 0 Q'+(x+i*36)+' 400 '+x+' 800 M0 '+y+' Q600 '+(y-i*54)+' 1200 '+y+'"/>'
}
document.querySelectorAll('article').forEach((row,i)=>{
 const a=document.createElement('a')
 a.href='#'+row.id
 a.innerHTML='<img alt="" src="'+row.querySelectorAll('img')[i===0?1:0].getAttribute('src')+'"><span>0'+(i+1)+' / '+row.querySelector('h3').textContent+' &#8599;</span>'
 $('.indexArt').append(a)
})
const idle=gsap.timeline({repeat:-1,yoyo:true,paused:reduce})
 .fromTo('.pilot img',{yPercent:-2,rotation:-4},{yPercent:3,rotation:4,duration:3.2,ease:'sine.inOut'})
const orbit=gsap.to('.satellite',{rotation:360,repeat:-1,ease:'none',duration:10,paused:reduce})
let moving=!reduce
function label(){
 $('#sound span').textContent=moving?'Float on':'Float off'
 $('#sound').setAttribute('aria-pressed',moving)
}
label()
$('#sound').onclick=()=>{moving=!moving;idle.paused(!moving);orbit.paused(!moving);label()}
if(!reduce){
 const tx=gsap.quickTo('.pilot','x',{duration:.9}),ty=gsap.quickTo('.pilot','y',{duration:.9})
 $('.stage').onpointermove=e=>{if(moving){tx((e.clientX/innerWidth-.5)*62);ty((e.clientY/innerHeight-.5)*38)}}
 $('.stage').onpointerleave=()=>{tx(0);ty(0)}
 const words=document.querySelectorAll('.sky text')
 gsap.from(words,{opacity:0,y:90,duration:.85,stagger:.1,ease:'power3.out'})
 gsap.from('.pilot',{scale:.4,rotation:-21,opacity:0,duration:1.12,ease:'power3.out'})
 const fly=gsap.timeline({scrollTrigger:{trigger:'.intro',start:'top top',end:'bottom bottom',scrub:.38}})
 fly.to('.identity,.descend',{autoAlpha:0,duration:.15},0)
 .to(words[0],{x:-600,duration:.5},0).to(words[1],{x:650,duration:.5},0)
 .to('.loop',{scale:2.6,rotation:-55,opacity:0,duration:.5},0)
 .to('.pilot',{yPercent:180,rotation:32,scale:1.45,duration:.67,ease:'power2.in'},0)
 .to('#vault',{scale:2.2,opacity:0,duration:1},0)
 .fromTo('.indexArt a',{autoAlpha:0,scale:.14,rotation:i=>i%2?30:-30,x:i=>(1.5-i)*innerWidth*.19,y:innerHeight*.34},{autoAlpha:1,scale:1,x:0,y:0,rotation:i=>(i-1.5)*6,duration:.4,stagger:.05},.32)
 .to('.indexArt a',{yPercent:-180,opacity:0,stagger:.035,duration:.34},1.12)

 gsap.from('.chapter h2',{scale:.65,opacity:0,scrollTrigger:{trigger:'.chapter',start:'top 96%',end:'center 58%',scrub:true}})
 document.querySelectorAll('article,#about').forEach((row,index)=>{
 const images=row.querySelectorAll('.visual > img, #about > img')
 const reveal=gsap.timeline({scrollTrigger:{trigger:row,start:'top 88%',end:'top 14%',scrub:.45}})
 reveal.from(images,{rotationY:index%2?35:-35,rotationZ:index%2?6:-6,y:90,scale:.68,opacity:0,stagger:.12,duration:1})
 .from(row.lastElementChild.children,{opacity:0,y:55,stagger:.09,duration:.6},.18)
 gsap.to(images,{scrollTrigger:{trigger:row,start:"top bottom",end:"bottom top",toggleActions:"play pause resume pause"},yPercent:index===0?i=>i===1?-6:6:-5,ease:'sine.inOut',duration:3.4,repeat:-1,yoyo:true})
 })
}


