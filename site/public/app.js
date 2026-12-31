const $=s=>document.querySelector(s)
const p=window.portfolio
function el(tag,text,cls){
  const n=document.createElement(tag)
  n.textContent=text
  if(cls)n.className=cls
  return n
}
function link(title,url){
  if(!/^https?:\/\//i.test(url))return el('span',title)
  const a=el('a',title)
  a.href=url
  a.target='_blank'
  a.rel='noopener noreferrer'
  return a
}
const names=p.name.split(' ')
$('h1').append(names.shift(),el('br',''),names.join(' '),el('span','.'))
document.title=p.name+' | Cybersecurity & Data Science'
$('#intro').textContent=p.intro
const logos={
  'Tableau Public':[[12,12,4.5],[12,2.8,2.6],[12,21.2,2.6],[2.8,12,2.6],[21.2,12,2.6],[5.5,5.5,3],[18.5,5.5,3],[5.5,18.5,3],[18.5,18.5,3]].map(([x,y,r])=>{
    const w=r/4
    return 'M'+(x-w)+' '+(y-r)+'h'+(2*w)+'v'+(r-w)+'h'+(r-w)+'v'+(2*w)+'h-'+(r-w)+'v'+(r-w)+'h-'+(2*w)+'v-'+(r-w)+'h-'+(r-w)+'v-'+(2*w)+'h'+(r-w)+'Z'
  }).join(''),
  GitHub:'M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.1-2.91 0 0 .93-.3 3.03 1.13a10.4 10.4 0 0 1 5.51 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1.01.75 2.04v3.01c0 .29.2.64.76.53A11 11 0 0 0 12 1Z',
  LinkedIn:'M4 2H20Q22 2 22 4V20Q22 22 20 22H4Q2 22 2 20V4Q2 2 4 2ZM5 9H8V19H5ZM6.5 4.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 1 0 0-3.5ZM10 9H13V10.4C14.6 7.8 19.3 8 19.3 13V19H16.3V13.5C16.3 10.8 13 10.9 13 13.5V19H10Z'
}
for(const [label,url] of Object.entries(p.links)){
  const a=link(label,url)
  if(Object.hasOwn(logos,label)){
    a.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd"><path d="'+logos[label]+'"/></svg>')
  }
  const arrow=el('i','↗')
  arrow.setAttribute('aria-hidden','true')
  a.append(arrow)
  $('#social').append(a)
  $('#links').append(a.cloneNode(true))
}
const icons={
  store:'M-32 -20 H32 L36 30 Q36 36 30 36 H-30 Q-36 36 -36 30 Z M-14 -12 V-27 A14 14 0 0 1 14 -27 V-12 M-14 5 Q0 25 14 5',
  list:'M-23 -35 H23 Q30 -35 30 -28 V28 Q30 35 23 35 H-23 Q-30 35 -30 28 V-28 Q-30 -35 -23 -35 Z M-20 -17 l4 4 8 -9 M0 -17 H18 M-20 0 l4 4 8 -9 M0 0 H18 M-19 14 h8 v8 h-8 Z M0 18 H18',
  calculator:'M-21 -38 H21 Q29 -38 29 -30 V30 Q29 38 21 38 H-21 Q-29 38 -29 30 V-30 Q-29 -38 -21 -38 Z M-18 -26 H18 V-10 H-18 Z M-18 4 H-9 M-13.5 0 V8 M-18 20 H-9 M-18 26 H-9 M8 0 L16 8 M8 8 L16 0 M8 23 H16 M12 17 h.01 M12 29 h.01'
}
function art(key){
  const box=el('span','','art '+key)
  let waves=''
  for(let i=0;i<22;i++){
    const y=i*5-45
    waves+='<path d="M-230 '+y+' Q-125 '+(y*2-90)+' -62 '+y+' T62 '+y+' T230 '+y+'"/>'
  }
  box.innerHTML='<svg viewBox="-180 -90 360 180" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" aria-hidden="true"><g opacity=".24" stroke-width=".65">'+waves+'</g><circle r="64" fill="#0c1927" stroke-opacity=".55"/><circle r="73" stroke-dasharray="2 6" opacity=".7"/><path stroke-linejoin="round" stroke-linecap="round" stroke-width="3" d="'+icons[key]+'"/></svg>'
  return box
}
function preview(item){
  if(!item.preview)return art(item.art)
  const frame=el('span','','chartPreview')
  const image=document.createElement('img')
  image.alt=''
  image.src='public/'+item.preview
  frame.append(image)
  return frame
}
function render(category){
  $('.cards').replaceChildren()
  for(const item of p.projects){
    if(category!=='All'&&item.category!==category)continue
    const card=el('button','','card'),copy=el('span','','copy'),title=el('span',item.title,'title')
    title.append(el('i','↗'))
    const tags=el('span','','tags')
    tags.append(...item.tools.map(t=>el('span',t,'tag')))
    copy.append(title,el('span',item.description,'desc'),tags)
    card.append(preview(item),copy)
    card.onclick=()=>{
      const content=$('#detail div')
      const heading=el('h2',item.title)
      heading.id='projectName'
      content.replaceChildren(el('small',item.category),heading,el('p',item.details))
      if(item.url)content.append(link(item.category==='Tableau'?'View on Tableau Public ↗':'View code on GitHub ↗',item.url))
      $('#detail').showModal()
    }
    $('.cards').append(card)
  }
  if(!$('.cards').children.length)$('.cards').append(el('p','No projects in this category yet.'))
}
render('All')
for(const category of new Set(['All',...p.projects.map(item=>item.category)])){
  const button=el('button',category)
  button.setAttribute('aria-pressed',category==='All')
  $('.filters').append(button)
}
const filters=document.querySelectorAll('.filters button')
for(const btn of filters)btn.onclick=()=>{
  filters.forEach(b=>b.setAttribute('aria-pressed',b===btn))
  render(btn.textContent)
}
for(const entry of p.education){
  const item=el('li','')
  item.append(el('span',entry.period,'period'),el('h4',entry.school),el('p',entry.program))
  if(entry.institute)item.append(el('p',entry.institute))
  $('#education').append(item)
}
function showSimulation({title,provider,url,completed,modules}){
  const box=$('#simulation')
  const summary=el('div','','summary')
  summary.append(el('span',completed===modules.length?'Completed':'In progress'),
    el('span',completed+' of '+modules.length+' tasks complete'))
  const list=el('ol','')
  modules.forEach((label,index)=>{
    const state=index<completed?'Complete':index===completed?'Current':'Upcoming'
    const row=el('li','',state.toLowerCase())
    const icon=el('b',index<completed?'✓':index+1)
    icon.setAttribute('aria-hidden','true')
    row.append(icon,label,el('span',state))
    list.append(row)
  })
  box.append(el('h4',title),el('p',provider),summary,list,link('View simulation on Forage ↗',url))
}
showSimulation(p.simulation)
for(const key of ['skills','coursework','certificates','tasks','ideas','quotes']){
  const container=$('#'+key)
  container.closest('article').hidden=!p[key].length
  for(const row of p[key]){
    const line=el('p','')
    line.append(typeof row==='string'?row:link(row.title,row.url))
    container.append(line)
  }
}
for(const btn of document.querySelectorAll('.contact'))btn.onclick=()=>$('#message').showModal()
for(const btn of document.querySelectorAll('.close'))btn.onclick=()=>btn.closest('dialog').close()
if(document.body.hasAttribute('data-static')){
  const links=$('#contactLinks')
  if(p.email){
    const email=el('a',p.email+' ↗')
    email.href='mailto:'+p.email
    links.append(el('p','Open a draft in your email app or copy my address.'),email)
  }
  for(const [name,url] of Object.entries(p.links))links.append(link(name+' ↗',url))
}else $('form').onsubmit=async e=>{
  e.preventDefault()
  const form=e.target,status=$('#message p')
  if(location.protocol==='file:'){status.textContent='Open the site through the Node server to send messages.';return}
  status.textContent='Sending…'
  form.querySelector('button').disabled=true
  try{
    const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))})
    status.textContent=response.ok?'Message saved. Thank you!':response.status===429?'Please try again in a minute.':'Check your details and try again.'
    if(response.ok)form.reset()
  }catch{status.textContent='Could not reach the server. Please try again.'}
  finally{form.querySelector('button').disabled=false}
}
const nav=[...document.querySelectorAll('nav a')]
function highlight(){
  const active=innerHeight+scrollY>=document.documentElement.scrollHeight-2?nav.at(-1):nav.filter(a=>$(a.hash).getBoundingClientRect().top<=135).at(-1)
  nav.forEach(a=>a.classList.toggle('active',a===active))
}
addEventListener('scroll',highlight)
highlight()

// Draw a sampled height field from the far ridge to the foreground.
function terrain(){
  const canvas=$('canvas'),ctx=canvas.getContext('2d'),d=Math.min(devicePixelRatio,2)
  const w=canvas.clientWidth,h=canvas.clientHeight,mobile=w<=740
  canvas.width=w*d;canvas.height=h*d
  const width=mobile?w:Math.min(w*.64,960),height=mobile?280:h
  ctx.scale(d,d)
  ctx.translate(mobile?0:(w-width)/2+Math.min(w*.21,285),h-height)
  ctx.scale(width/860,height/600)
  let seed=55
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  ctx.strokeStyle='#66caff16'
  ctx.lineWidth=.7
  for(let x=0;x<880;x+=52){ctx.beginPath();ctx.moveTo(x,35);ctx.lineTo(x,555);ctx.stroke()}
  for(let y=48;y<560;y+=52){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(880,y);ctx.stroke()}
  for(let i=0;i<500;i++){
    ctx.fillStyle='rgba(110,240,225,'+rand()*.65+')'
    const r=rand()*2
    ctx.fillRect(rand()*870,rand()*500+35,r,r)
  }
  const {sin,cos,exp}=Math
  let last=[]
  for(let j=0;j<=95;j++){
    const z=j/95,points=[]
    for(let k=0;k<=147;k++){
      const x=k*6+14*sin(z*7+k*.07)
      const peak=(a,b,r,s)=>exp(-(((x-a)/r)**2+((z-b)/s)**2))
      const amp=285*peak(466,.36,135,.23)+146*peak(244,.52,110,.18)+156*peak(723,.3,117,.21)+105*peak(615,.72,150,.18)
      const ripples=sin(x*.034+z*9)*.10+cos(x*.077-z*15)*.045+sin(x*.16+z*24)*.019
      const y=345+z*190-amp*(1+ripples)+23*cos(x*.016+z*8)+13*sin(x*.031-z*11)+rand()*3
      points.push([x,y])
    }
    ctx.beginPath()
    for(const [x,y] of points)ctx.lineTo(x,y)
    ctx.lineTo(900,660);ctx.lineTo(-20,660);ctx.fillStyle='#091c28';ctx.fill()
    const color=ctx.createLinearGradient(0,0,820,0)
    color.addColorStop(0,'#3267ff');color.addColorStop(.54,'#42ffdb');color.addColorStop(1,'#2794fa')
    ctx.strokeStyle=ctx.fillStyle=color
    ctx.globalAlpha=.57-.35*z
    ctx.beginPath()
    points.forEach(([x,y],i)=>{
      if(i){ctx.moveTo(...points[i-1]);ctx.lineTo(x,y)}
      if(j){ctx.moveTo(x,y);ctx.lineTo(...last[i]);if(i&&j%2===0)ctx.lineTo(...points[i-1])}
    })
    ctx.stroke()
    for(const [x,y] of points){
      ctx.globalAlpha=.3+rand()*.7
      const r=rand()>.96?2.8:1.35
      ctx.fillRect(x-r/2,y-r/2,r,r)
    }
    last=points;ctx.globalAlpha=1
  }
  ctx.globalCompositeOperation='destination-in'
  for(const [g,stops] of [[ctx.createLinearGradient(0,0,860,0),mobile?[0,.05,.95,1]:[0,.31,.84,1]],[ctx.createLinearGradient(0,0,0,600),[.04,.21,.68,.96]]]){
    stops.forEach((pos,i)=>g.addColorStop(pos,i===0||i===3?'transparent':'black'))
    ctx.fillStyle=g;ctx.fillRect(-100,-10,1100,700)
  }
}
new ResizeObserver(terrain).observe($('canvas'))
