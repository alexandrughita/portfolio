const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const isEnglish=document.documentElement.lang==='en'
const examples=isEnglish?[
 {role:'guard',alt:'a robotic guard dog',title:'Who can access your data?',
  text:'Before connecting AI to company documents, we define what it can read and what stays private. We test permissions with sample data and ask for your approval before any quote is sent.'},
 {role:'math',alt:'a robot with glasses and a calculator board',title:'From email to quote',
  text:'A customer asks for a price. The assistant extracts quantities from the email and calculates the total using your price list. You receive the draft on your phone, check the numbers and decide whether to send it.'},
 {role:'support',alt:'a robot wearing a headset and microphone',title:'A helpful website assistant',
  text:'A visitor asks when an order can be delivered. The assistant checks your delivery policy and replies instantly. If a person needs to step in, it sends your team a summary of the request.'},
 {role:'detective',alt:'a detective robot with a magnifying glass',title:'Where did that answer come from?',
  text:'Your website says returns are accepted within 14 days, while an internal guide says 30. The assistant shows you both sources and asks for confirmation before replying to the customer.'}
]:[
 {role:'guard',alt:'un câine robot de pază',title:'Cine are acces la date?',
  text:'Înainte să conectăm AI-ul la documentele firmei, stabilim ce poate citi și ce rămâne privat. Testăm accesul cu date fictive și cerem aprobarea ta înainte de trimiterea ofertelor.'},
 {role:'math',alt:'un robot cu ochelari și o tablă de calcul',title:'Din e-mail în ofertă',
  text:'Un client cere un preț. Asistentul extrage cantitățile din e-mail și calculează totalul folosind lista ta de tarife. Primești oferta pe telefon, verifici cifrele și decizi dacă o trimiți.'},
 {role:'support',alt:'un robot cu cască și microfon',title:'Un asistent pe site',
  text:'Un vizitator întreabă când îi poți livra comanda. Asistentul consultă condițiile de livrare și îi răspunde pe loc. Dacă e nevoie de ajutor, trimite echipei un rezumat al cererii.'},
 {role:'detective',alt:'un robot detectiv cu lupă',title:'De unde vine răspunsul?',
  text:'Pe site apar 14 zile pentru retur, iar în ghidul intern apar 30. Asistentul îți arată ambele surse și cere o confirmare înainte să îi răspundă clientului.'}
]
$('.tape div').innerHTML=('<span>'+ (isEnglish?['Web design','AI consulting','E-commerce','SEO','Automation','WordPress','AI search','Security']:['Web design','Consultanță AI','E-commerce','SEO','Automatizări','WordPress','AI Search','Securitate']).map(x=>'<b>'+x+'</b>').join('')+'</span>').repeat(3)

all('#list details').forEach((d,i)=>{
 d.ontoggle=()=>{if(!d.open)return
 all('#list details').forEach(el=>{if(el!==d)el.open=false})
 if(d.getBoundingClientRect().top<0)d.scrollIntoView({block:'start'})
 }

})

const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const menu=$('.menu')
function toggle(state){menu.setAttribute('aria-expanded',state);$('#links').classList.toggle('open',state)}
menu.onclick=()=>toggle(!$('#links').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
document.addEventListener('click',e=>{
 if(!menu.contains(e.target))toggle(false)
 const a=e.target.closest('a[href="#contact"]')
 if(a){const topic=a.dataset.topic||(isEnglish?'Web or AI project':'Proiect web sau AI')
 $('#email').href=$('#email').href.split('?')[0]+'?subject='+encodeURIComponent(topic)
 const whatsapp=$('.actions a[href^="https://wa.me"]')
 whatsapp.href=whatsapp.href.split('?')[0]+'?text='+encodeURIComponent(isEnglish?'Hi Alex! I’d like to discuss: '+topic+'.':'Salut, Alex! Aș vrea să discutăm despre: '+topic+'.')}
})
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){
 const index=all('.reveal').indexOf(e.target), direction=index%2===0?-1:1
 if(!reduce.matches)e.target.animate([{opacity:0,transform:`translateX(${direction*56}px)`},{opacity:1,transform:'translateX(0)'}],{duration:850,easing:'cubic-bezier(.16,1,.3,1)'})
 io.unobserve(e.target)
}}),{threshold:.06})
all('.reveal').forEach(el=>io.observe(el))
let queued=false
const blobs=all('.blob')
function move(){
 queued=false
 if(reduce.matches)return
 blobs.forEach(el=>{let r=el.parentNode.getBoundingClientRect()
 if(r.bottom>0&&r.top<innerHeight)el.style.translate='0 '+Math.max(-24,Math.min(24,Math.round((innerHeight/2-r.top-r.height/2)*.14)))+'px'})
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(move)}},{passive:true})
// Replace clay poses on a stepped timeline, keeping the laptop and feet stationary.
const puppet=$('.stage .puppet')
let paused=reduce.matches,visible=false,ready=false,clock
const beats=[[0,''],[1350,'shut'],[1460,'down'],[1620,'down tap'],[1740,'down'],[1930,'down tap'],[2040,'down'],[2190,'down tap'],[2310,'down'],[2840,'down tap'],[2970,'down'],[3200,'down tap'],[3320,'down'],[3590,'shut'],[3700,''],[5650,'']]
function step(index){
 const [time,state]=beats[index]
 puppet.className='puppet '+state
 if(index===beats.length-1)return step(0)
 clock=setTimeout(()=>step(index+1),beats[index+1][0]-time)
}
function label(player,stop){
 player.title=stop?(isEnglish?'Play animation':'Pornește animația'):(isEnglish?'Pause animation':'Oprește animația')
 player.setAttribute('aria-label',player.title)
 player.querySelector('path').setAttribute('d',stop?'M5 3L17 10L5 17Z':'M5 3h3v14H5zM12 3h3v14h-3z')
}
function playback(){
 clearTimeout(clock)
 puppet.className='puppet'
 label($('#typeplay'),paused)
 if(visible&&ready&&!paused&&!document.hidden)step(0)
}
function retro(stop){
 $('.showcase').classList.toggle('paused',stop)
 label($('#play'),stop)
}
retro(reduce.matches)
$('#play').onclick=()=>retro(!$('.showcase').classList.contains('paused'))
$('#typeplay').onclick=()=>{paused=!paused;playback()}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;playback()}).observe(puppet)
document.addEventListener('visibilitychange',playback)
reduce.addEventListener('change',()=>{paused=reduce.matches;retro(paused);playback()})
Promise.all(all('.stage img').map(im=>im.decode())).then(()=>{ready=true;playback()}).catch(()=>{$('#typeplay').hidden=true})

// Both gestures share three clay poses but run on separate beats.
const phoneScene=$('.phone-scene'),waveButton=$('#waveplay')
const frameSources=['ai.webp','mid.webp','up.webp']
let frames=[],assetsRequested=false
function loadAIAssets(){
 if(assetsRequested)return
 assetsRequested=true
 frames=frameSources.map(src=>{const img=new Image();img.decoding='async';img.src='/clay/'+src;return img})
 Promise.all(frames.map(im=>im.decode())).then(()=>{loaded=true;updateAI()}).catch(()=>updateAI())
 const sheet=new Image()
 sheet.decoding='async'
 sheet.src='/clay/companions.webp'
 sheet.decode().then(()=>{
  if(!companion.isConnected)phoneScene.append(companion)
  phoneScene.classList.add('with-crew')
  figure.alt='Alex derulează pe telefon alături de '+examples[current].alt+'.'
 }).catch(()=>{})
}
let stopAI=reduce.matches, aiTimer, aiVisible=false, loaded=false
const gestures=[[0,0,0],[650,1,0],[760,2,0],[1100,1,0],[1230,0,0],
 [1690,0,1],[1830,0,2],[2110,0,1],[2230,0,0],[2410,0,1],[2530,0,2],
 [2810,0,1],[2960,0,0],[3560,1,0],[3660,2,0],[3940,1,0],[4070,0,0],[6000,0,0]]
function gesture(i){
 const [at,finger,paw]=gestures[i]
 $('.swipe').style.backgroundImage='url('+frames[finger].src+')'
 $('.wave').style.backgroundImage='url('+frames[paw].src+')'
 aiTimer=setTimeout(()=>gesture((i+1)%(gestures.length-1)),gestures[i+1][0]-at)
}
function updateAI(){
 clearTimeout(aiTimer)
 label(waveButton,stopAI)
 const active=loaded&&aiVisible&&!stopAI&&!document.hidden
 phoneScene.classList.toggle('running',active)
 scheduleExample()
 if(active)gesture(0)
 else phoneScene.querySelectorAll('div').forEach(el=>el.style.backgroundImage='none')
}
waveButton.onclick=()=>{stopAI=!stopAI;updateAI()}
reduce.addEventListener('change',()=>{stopAI=reduce.matches;updateAI()})
document.addEventListener('visibilitychange',updateAI)
new IntersectionObserver(([e])=>{aiVisible=e.isIntersecting;updateAI()}).observe(phoneScene)
const aiAssetObserver=new IntersectionObserver(([e])=>{
 if(!e.isIntersecting)return
 loadAIAssets()
 aiAssetObserver.disconnect()
},{rootMargin:'600px 0px'})
aiAssetObserver.observe(phoneScene)

// The copy and companion share a single scroll index, with no scroll capture.
const companion=document.createElement('span')
companion.className='companion'
companion.setAttribute('aria-hidden','true')
const figure=phoneScene.querySelector('img')
const panel=$('#example')
panel.setAttribute('aria-live','off')
$('#ai .tabs').remove()
const copies=examples.map(({title,text})=>{
 const copy=document.createElement('div')
 copy.innerHTML='<h3>'+title+'</h3><p>'+text+'</p>'
 panel.append(copy)
 return copy
})
let current=-1
function showExample(index){
 if(index===current)return
 const {role,alt}=examples[index]
 companion.dataset.role=role
 if(companion.isConnected)figure.alt='Alex derulează pe telefon alături de '+alt+'.'
 copies.forEach((copy,i)=>copy.classList.toggle('active',i===index))
 if(current!==-1 && !stopAI && !reduce.matches){
  companion.getAnimations().forEach(animation=>animation.cancel())
  companion.animate([
   {opacity:.25,translate:'0 7%',rotate:'4deg'},
   {opacity:1,translate:'0 -2%',rotate:'-1deg',offset:.72},
   {opacity:1,translate:'0 0',rotate:'0deg'}
  ],{duration:190,easing:'steps(6,end)'})
  copies[index].animate([{opacity:.25,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:180})
 }
 current=index
}
showExample(0)
let exampleTimer, lastScroll=-Infinity, previousY=scrollY
function advanceExample(direction){
 showExample((current+direction+examples.length)%examples.length)
}
function scheduleExample(){
 clearTimeout(exampleTimer)
 if(!aiVisible || stopAI || document.hidden)return
 exampleTimer=setTimeout(()=>{
  advanceExample(1)
  scheduleExample()
 },5000)
}
// Group trackpad inertia and smooth scrolling into one gesture.
function cycleCompanion(){
 const delta=scrollY-previousY
 previousY=scrollY
 if(!delta || document.hidden)return
 const now=performance.now()
 const newGesture=now-lastScroll>180
 lastScroll=now
 if(!aiVisible)return
 if(newGesture)advanceExample(Math.sign(delta))
 scheduleExample()
}
// Companion artwork is fetched lazily when the AI section approaches the viewport.

// Each M in the original word artwork starts a separate pen stroke.
async function readInk(word) {
 const url=word.style.getPropertyValue('--art').match(/url\(["']?([^"')]+)["']?\)/)[1]
 const response=await fetch(url)
 if(!response.ok)throw Error('Missing ink artwork')
 const svg=new DOMParser().parseFromString(await response.text(),'image/svg+xml').documentElement
 const path=svg.querySelector('path')
 const data=path.getAttribute('d')
 const ends=Array.from(data.matchAll(/M/g),m=>m.index)
 if(!ends.length)throw Error('Missing strokes')
 ends.push(data.length)
 path.setAttribute('stroke','currentColor')
 path.removeAttribute('d')
 svg.setAttribute('aria-hidden','true')
 return {word,svg,path,data,ends}
}

function drawInk(heading,words){
 const count=words.reduce((sum,w)=>sum+w.ends.length-1,0)
 const duration=Math.min(1550,650+count*1.1)
 for(const {word,svg} of words)word.append(svg)
 heading.classList.add('drawing')
 const start=performance.now()
 function frame(now){
  const progress=(now-start)/duration
  if(progress>=1 || reduce.matches || !heading.isConnected){
   heading.classList.remove('drawing')
   for(const {svg} of words)svg.remove()
   return
  }
  let remaining=Math.max(1,Math.floor(progress*count))
  for(const w of words){
   const strokes=w.ends.length-1
   const end=w.ends[Math.min(remaining,strokes)]
   if(w.end!==end){
    w.path.setAttribute('d',w.data.slice(0,end))
    w.end=end
   }
   remaining-=strokes
   if(remaining<=0)break
  }
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}

if(!reduce.matches && CSS.supports('mask-image','url(x)')){
 const inkObserver=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   inkObserver.unobserve(target)
   const words=[...target.querySelectorAll('.ink')]
   Promise.all(words.map(readInk)).then(parts=>{
    target.classList.remove('ink-ready')
    if(!reduce.matches && target.isConnected)drawInk(target,parts)
   }).catch(()=>target.classList.remove('ink-ready'))
  }
 },{rootMargin:'120px 0px',threshold:.12})
 for(const heading of all('h1,h2')){
  if(!heading.querySelector('.ink'))continue
  // English headings stay as real HTML text. The custom SVG lettering
  // distorts translated glyphs at responsive sizes; the gold hero underline
  // remains as the shared visual accent.
  if(isEnglish)continue
  heading.classList.add('ink-ready')
  inkObserver.observe(heading)
 }
}
