document.addEventListener('portfolio:ready',()=>{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const dialog=document.createElement('dialog')
dialog.innerHTML='<section><small></small><button aria-label="Close preview">Close &times;</button></section><figure></figure><section><button aria-label="Previous image">&larr;</button><output></output><button aria-label="Next image">&rarr;</button></section>'
document.body.append(dialog)
const [close,prev,next]=dialog.querySelectorAll('button')
let list,idx,returnFocus
function show(n){
 idx=(n+list.length)%list.length
 const [src,label]=list[idx]
 const movie=src.endsWith('.mp4')
 const el=document.createElement(movie?'video':'img')
 if(movie){
   el.controls=true
   el.playsInline=true
   el.muted=true
   el.autoplay=!matchMedia('(prefers-reduced-motion: reduce)').matches
   el.setAttribute('aria-label',label)
   el.poster=returnFocus.parentElement.querySelector('img').src
 }else el.alt=label
 el.src=src
 dialog.querySelector('figure').replaceChildren(el)
 dialog.querySelector('output').textContent=(list.length===1?'':(idx+1)+' / '+list.length+'  ')+label
 prev.hidden=next.hidden=list.length===1
 if(!reduce && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 gsap.fromTo(el,{clipPath:'polygon(0 0, 0 0, 0 100%, 0 100%)',rotationY:-22,transformPerspective:950,transformOrigin:'left center'}, {clipPath:'polygon(0 0, 100% 0, 100% 100%, 0 100%)',rotationY:0,duration:.55,ease:'power2.out',clearProps:'clipPath,transform,transformOrigin'})
 }
}
close.onclick=()=>dialog.close()
dialog.onclose=()=>{
 document.dispatchEvent(new Event('portfolio:close'))
 dialog.querySelector('video')?.pause()
 dialog.querySelector('figure').replaceChildren()
 returnFocus?.focus({preventScroll:true})
 returnFocus=null
 ScrollTrigger.update()
}
prev.onclick=()=>show(idx-1)
next.onclick=()=>show(idx+1)
dialog.onkeydown=e=>{if(list.length>1&&e.key==='ArrowLeft')prev.click();if(list.length>1&&e.key==='ArrowRight')next.click()}
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const {left,right,top,bottom}=dialog.getBoundingClientRect()
 if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)dialog.close()
}
let start
dialog.ontouchstart=e=>start=e.touches[0].clientX
dialog.ontouchend=e=>{let delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>50&&list.length>1)show(idx-Math.sign(delta))}
document.querySelectorAll('#work .visual').forEach(v=>{
 const button=v.querySelector('.preview')
 const images=[...v.querySelectorAll('.project-photo img')]
 const gallery=images.map(img=>[img.getAttribute('src'),img.alt])
 for(const [file,label] of JSON.parse(v.dataset.extra))gallery.push(['/'+file,label])
 v.onclick=e=>{
 if(dialog.open)return
 list=v.dataset.movie?[['/'+v.dataset.movie,'Gameplay']]:gallery
 returnFocus=button
 const name=v.parentElement.querySelector('h3').textContent
 dialog.setAttribute('aria-label',name+' preview')
 dialog.querySelector('small').textContent=name
 show(Math.max(0,images.indexOf(e.target)))
 dialog.showModal()
 document.dispatchEvent(new Event('portfolio:preview'))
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
},{once:true})
