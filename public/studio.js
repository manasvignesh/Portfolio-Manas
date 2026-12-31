(()=>{
const dialog=document.createElement('dialog')
dialog.innerHTML='<section><small></small><button aria-label="Close preview">Close &times;</button></section><figure></figure><section><button aria-label="Previous image">&larr;</button><output></output><button aria-label="Next image">&rarr;</button></section>'
document.body.append(dialog)
const [close,prev,next]=dialog.querySelectorAll('button')
const projects=[
 [['screen-1.webp','Launch'],['screen-2.webp','Discover stories'],['screen-3.webp','Browse the feed']],
 [['vaak-classroom.webp','Follow live captions'],['vaak-notes.webp','Review class notes']],
 [['after-desktop-method.webp','Research method'],['after-desktop-case.webp','Case study'],['after-desktop-install.webp','Installation']],
 [['arena.mp4','Gameplay preview']]]
let list,idx
function show(n){
 idx=(n+list.length)%list.length
 const [src,label]=list[idx],movie=src.endsWith('mp4')
 const el=document.createElement(movie?'video':'img')
 el.src=src
 if(movie){el.controls=true;el.playsInline=true;el.muted=true;el.loop=true;el.autoplay=true}
 else el.alt=label
 dialog.querySelector('figure').replaceChildren(el)
 dialog.querySelector('output').textContent=(movie?'':(idx+1)+' / '+list.length+'  ')+label
 prev.hidden=next.hidden=movie
 if(!reduce)gsap.from(el,{opacity:0,y:10,duration:.28})
}
close.onclick=()=>dialog.close()
dialog.onclose=()=>dialog.querySelector('figure').replaceChildren()
prev.onclick=()=>show(idx-1)
next.onclick=()=>show(idx+1)
dialog.onkeydown=e=>{if(list.length>1&&e.key==='ArrowLeft')prev.click();if(list.length>1&&e.key==='ArrowRight')next.click()}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
let start
dialog.ontouchstart=e=>start=e.touches[0].clientX
dialog.ontouchend=e=>{let delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>50&&list.length>1)show(idx-Math.sign(delta))}
document.querySelectorAll('.visual').forEach((v,i)=>{
 const button=document.createElement('button')
 button.className='preview'
 button.textContent=['Explore the app','Captions to notes','Explore the workflow','Watch gameplay'][i]+'  \u2197'
 v.append(button)
 v.onclick=e=>{
 list=projects[i]
 const name=v.parentElement.querySelector('h3').textContent
 dialog.setAttribute('aria-label',name+' preview')
 dialog.querySelector('small').textContent=name
 dialog.showModal()
 show(Math.max(0,[...v.querySelectorAll('img')].indexOf(e.target)))
 }
})
const foot=document.querySelector('footer'),copy=document.createElement('button')
copy.className='copyEmail';copy.textContent='Copy email'
foot.querySelector('a').after(copy)
copy.onclick=async()=>{
 try{await navigator.clipboard.writeText('manasvig43@gmail.com');copy.textContent='Email copied'}
 catch{const r=document.createRange();r.selectNodeContents(foot.querySelector('a'));getSelection().removeAllRanges();getSelection().addRange(r);copy.textContent='Select Copy to save'}
 setTimeout(()=>copy.textContent='Copy email',2200)
}
if(!reduce)foot.onpointermove=e=>{foot.style.setProperty('--mx',e.clientX+'px');foot.style.setProperty('--my',e.clientY-foot.getBoundingClientRect().top+'px')}
function progress(){document.querySelector('header').style.setProperty('--progress',100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%')}
addEventListener('scroll',progress,{passive:true});progress()
ScrollTrigger.refresh()
})()

document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>{
 const dest=document.querySelector(a.hash)
 const align=()=>{if(location.hash===a.hash && Math.abs(dest.getBoundingClientRect().top)<155)dest.scrollIntoView({behavior:"instant"})}
 document.addEventListener("scrollend",align,{once:true})
}))

