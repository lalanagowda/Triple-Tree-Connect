(()=>{
const timer=document.querySelector('#timer'), start=Date.parse(timer.dataset.start)
function tick(){
 const now=Date.now(),s=Math.max(0,Math.ceil((start-now)/1000))
 const values=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]
 timer.querySelectorAll('b').forEach((b,i)=>{const v=String(values[i]).padStart(2,'0');if(b.textContent!==v){b.textContent=v;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)b.animate([{opacity:.55,transform:'translateY(-4px)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'})}})
 if(s>0)setTimeout(tick,1000)
 else if(now<Date.parse(timer.dataset.end)){timer.querySelector('strong').textContent='Summit in progress';setTimeout(tick,1000)}
 else {
 timer.querySelector('strong').textContent='Event completed'
 document.querySelectorAll('a[href^="delegate-interest"]').forEach(a=>a.textContent='Register interest ↗')
 document.querySelector('.conf-hero small').textContent='This event has ended. Enquiries are for the next edition.'
 }
}
tick()
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const strip=document.querySelector('.voices')
const [prev,next]=document.querySelectorAll('.lineup button')
function move(dir){
 const step=strip.children[1].offsetLeft-strip.children[0].offsetLeft
 strip.scrollBy({left:dir*step,behavior:reduced.matches?'instant':'smooth'})
}
prev.onclick=()=>move(-1)
next.onclick=()=>move(1)
function edges(){
 prev.disabled=strip.scrollLeft<2;prev.parentElement.hidden=strip.scrollWidth<=strip.clientWidth+2
 next.disabled=strip.scrollWidth-strip.clientWidth-strip.scrollLeft<2
}
strip.addEventListener('scroll',edges)
window.addEventListener('resize',edges)
edges()
const numbers=document.querySelector('.conf-count')
const stats=Array.from(numbers.querySelectorAll('b'),el=>{
 const value=el.textContent
 el.insertAdjacentHTML('beforebegin','<svg aria-hidden="true" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56"/><circle pathLength="100" cx="60" cy="60" r="56"/></svg>')
 return {el,end:parseInt(value),suffix:value.includes('+')?'+':'',ring:el.previousElementSibling.lastElementChild}
})
let frame
function play(){
 cancelAnimationFrame(frame)
 const begin=performance.now()
 function draw(now){
 stats.forEach(({el,end,suffix,ring},i)=>{
 const x=reduced.matches?1:Math.min(1,Math.max(0,(now-begin-i*95)/3000))
 const p=x*x*(3-2*x)
 el.textContent=Math.round(end*p)+suffix
 ring.style.strokeDashoffset=100*(1-p)
 })
 if(!reduced.matches&&now-begin<3300)frame=requestAnimationFrame(draw)
 }
 frame=requestAnimationFrame(draw)
}

if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting&&entry.intersectionRatio>=.25){play();observer.unobserve(numbers)}
 },{threshold:.25})
 observer.observe(numbers)
}
})()
