let sites,blocks
const pierSites={
 clerk:[2,4,'MARA  /  POSTMASTER'],guard:[8,6,'OFFICER VALE'],terminal:[6,8,'DISPATCH'],vent:[7,2,'SERVICE HATCH'],gate:[9,5,'CHECKPOINT'],relay:[10,2,'RELAY 07']}
const pierBlocks=[[1,5],[0,5],[0,4],[4,7],[5,7],[8,10],[9,10],[11,8]]
let labels=false
let p,facing,route,after,dialog,flags,note,buttons=[],hover='',mx=-1,my=-1,quiet=matchMedia('(prefers-reduced-motion: reduce)').matches,mute=false,ac
function reset(){
 chapter=1;sites=pierSites;blocks=pierBlocks
 p=[2,9];facing=1;route=[];after=null;flags={};dialog=null
 note='A letter arrived in your handwriting. It says you died tomorrow.'
}
reset()
function dist(a,b){return Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])}
function solid([x,y]){
 if(chapter===2)return x<2||y<2||x>11||y>11||[...blocks,...Object.values(sites)].some(a=>!dist(a,[x,y]))
 return x<0||y<0||x>11||y>11||(y===0&&x>=7)||(x<=5&&y<=2)||
 (x===7&&y<=5&&!(flags.vent&&y===2))||(y===5&&x>=7&&!(flags.gate&&x===9))||
 blocks.some(a=>!dist(a,[x,y]))||Object.entries(sites).some(([k,a])=>k!=='gate'&&k!=='vent'&&!dist(a,[x,y]))
}
function find(goal,near){
 let start=p.map(Math.round),q=[[start]],seen=new Set([String(start)])
 for(let a of q){
 let v=a.at(-1)
 if(dist(v,goal)<=(near?1:0))return a
 for(let [i,j] of [[1,0],[0,1],[-1,0],[0,-1]]){
 let b=[v[0]+i,v[1]+j]
 if(!seen.has(String(b))&&!solid(b)){q.push([...a,b]);seen.add(String(b))}}
 }
}
function go(goal,key){
 let r=find(goal,!!key)
 if(!r){route=[p.map(Math.round)];after=null;note=key==='relay'?'Relay sealed. Try Vale, dispatch or the service hatch.':'No clear path. Choose another spot.';return}
 route=r;after=key
}
function step(dt){
 if(dialog||!route.length)return
 let v=route[0],d=dist(p,v),amount=dt*4.3
 if(d>.001)facing=(v[0]-p[0])>(v[1]-p[1])?1:-1
 if(d<=amount){p=route.shift();if(!route.length&&after){let key=after;after=null;facing=p[0]-p[1]>sites[key][0]-sites[key][1]?-1:1;talk(key)}}
 else p=p.map((n,i)=>n+(v[i]-n)*amount/d)
}
function sound(freq=530){
 if(mute||!window.AudioContext)return
 if(!ac){ac=new AudioContext()
 let b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),a=b.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*.043
 let n=ac.createBufferSource(),f=ac.createBiquadFilter();n.buffer=b;n.loop=true;f.frequency.value=1650;n.connect(f).connect(ac.destination);n.start()
 for(let hz of [55,82.41,110.3,164.6]){let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=hz;g.gain.value=.023;o.connect(g).connect(ac.destination);o.start()}}
 let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=freq;g.gain.value=.045;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.22);o.connect(g).connect(ac.destination);o.start();ac.resume()
}
function show(title,body,...options){dialog={title,body,options};sound(340)}
function closeBox(){dialog=null}
const leave=['Step away',closeBox]
function unlock(kind){
 flags[kind]=true;flags.route??=kind
 note=kind==='vent'?'Hatch open. The bypass left no entry in the access log.':'Checkpoint open. The relay is yours.'
 closeBox();sound(920)
}
function talk(key){
 flags[key+'Seen']=true
 if(chapter===2)return archiveTalk(key)
 switch(key){
 case 'clerk':
 flags.stub=true;note='Carbon receipt collected  /  Recipient L. Vale  •  03:16'
 show('MARA LIN   /   NIGHT POSTMASTER',
 '“I delivered forty death notices tonight. Every last one signed for in person. Vale’s daughter was the last. Here, take the carbon. Tell him she still dots her i’s with little stars.”',
 ['Who ordered the notices?',()=>show('MARA LIN   /   NIGHT POSTMASTER','“The seawall company. They owe a flat inland to every living tenant on this pier. The register closes at dawn. After that, they can open the sluices.”',leave)],leave);break
 case 'gate':case 'guard':
 if(flags.gate)return show('OFFICER VALE   /   PORT SECURITY','“You’ve got a green light. Whatever you do in there, make it count.”',leave)
 show('OFFICER VALE   /   PORT SECURITY',
 '“Nobody crosses until the register closes. My girl lives out there. If I walk off this post, they take her place on the ferry.”',
 ...(flags.stub?[['Hand him his daughter’s signed death notice.',()=>show('OFFICER VALE   /   PRIVATE CHANNEL','“Those little stars … They already took her off the list. Go. I’ll put the entry under my own name.”',['Accept his clearance',()=>unlock('gate')],leave)]]:[]),
 ['Ask about other ways in',()=>show('OFFICER VALE   /   PORT SECURITY','“Dispatch can issue a maintenance pass. Or talk to the postmaster. She seems to know more about my family than I do.”',leave)],leave);break
 case 'vent':
 if(flags.vent)return show('SERVICE HATCH   /   OPEN','Your palm print has melted into the lock.',leave)
 show('SERVICE HATCH   /   INDUCTION LOCK','Your wrist implant can burn out the latch without logging your name. It will consume the only charge you could use to copy the register.',
 ['Discharge implant  /  open hatch',()=>unlock('vent')],leave);break
 case 'terminal':
 if(flags.pass)return show('DISPATCH   /   MAINTENANCE','Pass issued. Checkpoint unlocked.',leave)
 show('DISPATCH   /   RECOVER PASS','Three mail vans left in sequence. Each doubled the previous load and took one extra bag. The first carried 3. Enter the fourth load to verify the manifest.',
 ...[28,30,31].map(n=>['Manifest  /  '+n,()=>{if(n===31){flags.pass=true;unlock('gate');note='Maintenance pass issued. A hidden file links the purge to Seawall Holdings.'}
 else show('DISPATCH   /   MISMATCH','The first three loads were 3, 7 and 15. Double the last load and add one.', ['Retry',()=>talk('terminal')],leave)}]),leave);break
 case 'relay':
 flags.read=true;note='40 residents marked deceased  /  Sluice release at dawn'
 show('RELAY 07   /   SCHEDULED AT DAWN',
 'Seawall Holdings has marked 40 living tenants dead to avoid relocating them. Your name is forty-first. Your implant key signed the order six years before you were born.',
 ['Restore the ferry list. The original ledger will be erased.',()=>end(0)],
 ['Broadcast the ledger, including the tenants’ private addresses.',()=>end(1)],
 ...(!flags.vent?[['Use your charge to forge a delay and keep a copy.',()=>end(2)]]:[]),leave)
 }
}
function end(n){
 flags.done=true
 show(['01   /   THE CROSSING','01   /   OPEN FREQUENCY','01   /   BORROWED TIME'][n],
 ['Forty names turn green. Across the water the ferry sounds twice. Your own name is still grey. As the last passenger boards, your implant receives a thank-you note from itself.',
 'The dockworkers chain the sluices shut. By sunrise every screen in the city carries your evidence. Mara calls. “There are men at the first address. How long before they get to mine?”',
 'You buy the pier twenty-four hours. Inside the copy, a recording plays in your voice. “If this is the first time you’ve heard this message, I’m sorry. We’ve done this before.”'][n],
 ['Descend to the Dead Office',()=>descend(n)],['Replay Pier 07',reset])
}
function brief(){
 if(chapter===2)return archiveNotes()
 let intel=flags.read?'The ferry register is rigged. Your key signed the order.':flags.stub?'Mara gave you a receipt signed by Vale’s daughter. Show him the signature.':flags.pass?'Dispatch links the death notices to Seawall Holdings.':flags.vent?'Your bypass left no trace. The implant is drained.':''
 show('DEAD LETTER   /   FIELD NOTES',intel?intel+' '+(flags.route?'Access granted. Inspect the relay on the right.':'The officer is guarding the checkpoint.'):
 'Pier 07, 03:17. You’re Ivo, a bonded courier. Find out why the post office sent you your own death notice. Click a diamond to walk over and interact. Click the deck to move freely.',
 ['Return to the pier',closeBox],['Chapter select  /  The Dead Office',()=>show('DEAD LETTER   /   CHAPTER 02','Skip to the archive. Choose the decision Ivo made at Pier 07. This replaces your current run.',
 ...['Restore the ferry list','Broadcast the ledger','Keep a copy and delay the sluices'].map((s,n)=>[s,()=>{reset();descend(n)}]),['Cancel',closeBox])],['Restart this mission',reset])}
function button(x,y,w,h,label,fn,color=ice){
 let hot=mx>=x&&mx<x+w&&my>=y&&my<y+h
 buttons.push({x,y,w,h,fn,hot})
 rect(x,y,w,h,hot?'#234358':'#101f33')
 rect(x,y,hot?4:2,h,color);txt(label,x+14,y+h/2+6,16,hot?white:color)
}
function tag(key,x,y){
 let hot=key===hover,f=(key==='relay'||key==='core')?gold:flags[key+'Seen']?'#abbed1':ice
 if(flags[key])f='#7df29a'
 let w=sites[key][2].length*9+22
 poly(ink,x-14,y,x,y-14,x+14,y,x,y+14)
 poly(f,x-10,y,x,y-10,x+10,y,x,y+10)
 if(!hot)rect(x-4,y-4,8,8,ink)
 if(key==='clerk'||key==='guard'){
 oval(x,y,14,14,ink);oval(x,y,11,11,f)
 for(let i=-1;i<=1;i++)rect(x+i*5-1.5,y-1.5,3,3,ink)
 }
 if(hot||labels||key==='relay'||key==='core'||switches.includes(key)){
 rect(x-w/2,y-39,w,24,hot?f:'#07101ff0')
 txt(sites[key][2],x,y-22,14,hot?ink:f,'center')}
}
const heights={core:193,west:87,east:87,south:87,clerk:126,guard:137,terminal:79,relay:124,gate:45,vent:81}
function point(key){return iso(...sites[key].slice(0,2),heights[key])}
function hit(){
 for(let key of Object.keys(sites)){
 if(flags[key])continue
 let [x,y]=point(key),dx=Math.abs(mx-x),dy=my-y
 if((dx<36&&dy>=-17&&dy<=heights[key]+10)||(dx<sites[key][2].length*4.5+11&&dy>=-40&&dy<0))return key}
 return ''
}
function tile(){let a=(mx-720)/112,b=(my-154)/56;return [Math.round(a+b),Math.round(b-a)]}
function panel(x,y,w,h,f){
 poly('#040d1cf7',x,y,x+w,y,x+w,y+h-14,x+w-14,y+h,x,y+h)
 line(f+'65',1,x,y+h,x+w-14,y+h,x+w,y+h-14,x+w,y)
 rect(x,y,4,h,f)}
function hud(){
 buttons=[]
 let objective=flags.done?'Transmission complete':flags.read?'Decide the fate of the register':flags.route?'Inspect the relay':'Find a way into Relay 07'
 if(chapter===2)objective=flags.power===7?"Open Index 41":"Light all three pressure lines"
 if(!dialog){
 panel(24,36,380,78,gold)
 txt(chapter===2?'02    /    DEAD OFFICE    •    B4':'01    /    PIER 07     •     03:17',45,62,14,gold)
 txt(objective,44,95,23,white,'left','Avenir Next')
 panel(1019,25,399,48,ice)
 button(1032,32,115,34,'J  Notes',brief)
 button(1150,32,132,34,quiet?'M  FX off':'M  Motion',()=>quiet=!quiet)
 button(1285,32,116,34,mute?'S  Muted':'S  Audio',audioToggle)
 panel(24,805,225,75,flags.vent?red:ice)
 for(let i=0;i<5;i++)rect(43+i*8,830,6,24,flags.vent?'#703849':ice)
 txt('IVO  /  07',98,836,17)
 txt(flags.vent?'CELL EMPTY':'CELL READY',98,860,14,flags.vent?red:ice)
 panel(266,805,915,75,'#648fa8')
 txt(note,290,837,19,white,'left','Avenir Next',600)
 txt('CLICK TO WALK    /    ◆  INTERACT    /    HOLD TAB FOR LABELS',290,862,14,'#89b4cb')
 if(chapter===2){panel(1198,805,218,75,ice);txt(circuit(flags.power),1212,848,17,ice)}
 else if(flags.stub){panel(1198,805,218,75,gold);txt('▤  SIGNED RECEIPT',1216,848,16,gold)}
 else txt('D E A D  L E T T E R',1413,858,15,'#99bacd','right')
 return}
 let {title,body,options}=dialog
 let lines=[],a=''
 c.font='500 21px "Avenir Next"'
 for(let w of body.split(' ')){if(c.measureText(a+w).width>932){lines.push(a);a=''}a+=w+' '}
 lines.push(a)
 let h=Math.max(210,69+lines.length*27+options.length*43),y=880-h
 rect(0,0,W,H,'#02081838')
 panel(127,y,1186,h,gold)
 c.save();c.translate(143,y+(h-186)/2);c.scale(.75,.75);portrait(title,0,0);c.restore()
 txt(title,318,y+32,18,gold)
 lines.forEach((s,i)=>txt(s,318,y+62+i*27,21,white,'left','Avenir Next',500))
 options.forEach(([s,fn],i)=>button(317,868-(options.length-i)*43,966,38,'['+(i+1)+']  '+s,fn,i===options.length-1&&!flags.done?'#b4c3d6':ice))
}
function audioToggle(){mute=!mute;if(ac)mute?ac.suspend():ac.resume()}
let last=0
function draw(now){
 let dt=Math.min(.05,(now-last)/1000);last=now;t+=dt
 step(dt);hover=dialog?'':hit()
 c.drawImage(chapter===2?archive:base,0,0,W,H)
 seed=818
 if(chapter===1)for(let k of ['gate','vent']){
 let [x,y]=sites[k]
 if(flags[k]){box(x,y,.8,.8,1,'#266069');line(ice,3,...iso(x-.25,y),...iso(x+.25,y))}
 else if(k==='vent'){box(x,y,.3,.92,57);for(let z=9;z<52;z+=7)box(x+.17,y,.05,.79,3,navy,ink,ink,z)}
 else for(let h of [6,17,28]){line(red,2,...iso(x-.5,y,h),...iso(x+.5,y,h));glow(...iso(x,y,h),44,'#ff432336')}
 }
 let q=tile()
 if(!hover&&!dialog&&!solid(q)&&my>82&&my<817){let [x,y]=iso(...q);line(ice,2,x-54,y,x,y-27,x+54,y,x,y+27,x-54,y)}
 if(!dialog){
 let preview=hover?find(sites[hover],true):null
 if(preview&&!route.length)for(let v of preview.slice(1))oval(...iso(...v),5,2.5,'#bcfffaab')
 if(hover&&!preview){let [u,v]=point(hover);txt('LOCKED',u,v-48,14,gold,'center')}
 for(let v of route)oval(...iso(...v),5,2.5,ice)
 }
 let [x,y]=iso(...p);oval(x,y,30,15,ice);oval(x,y,27,13,navy)
 const actors=chapter===2?[[...p,'you'],...blocks,...Object.entries(sites).map(([k,[a,b]])=>[a,b,k])]:[[...p,'you'],[2,4,'clerk'],[8,6,'guard'],...blocks,[6,8,'station'],[10,2,'station']]
 for(let [a,b,k] of actors.sort((a,b)=>a[0]+a[1]-b[0]-b[1])){
 if(chapter===2&&!['you','clerk','guard'].includes(k)){
 let [u,v]=iso(a,b);if(v>y&&v-y<(k==='core'?190:85)&&Math.abs(u-x)<(k==='core'?85:60))c.globalAlpha=.42
 vaultObject(a,b,k);c.globalAlpha=1
 }else if(k==='station'||!k){
 let [u,v]=iso(a,b)
 if(v>y&&v-y<109&&Math.abs(u-x)<62)c.globalAlpha=.48
 if(k)server(a,b,a===10)
 else {crate(a,b);if((a===0&&b===5)||(a===8&&b===10))crate(a,b,43)}
 c.globalAlpha=1
 }else person(a,b,k,k==='you'&&route.length&&!quiet)
 }
 if(!quiet&&chapter===2)for(let j=0;j<110;j++)oval(rand()*W,(rand()*H+H-t*14%H)%H,1.3,1.3,'#ffecab77')
 if(!quiet&&chapter===1)for(let i=0;i<470;i++){
 let u=(rand()*W+W-t*68%W)%W,v=(rand()*H+t*515)%H
 line('#bdeaff48',1,u,v,u-2,v+13)
 if(i<45){let f=(t*1.6+i*.31)%1;oval(...iso(rand()*11,rand()*11),7*f,3*f,'#98e6ff3d')}}
 if(!dialog){for(let key of Object.keys(sites))if(key!==hover&&!flags[key]){
 let [u,v]=point(key)
 if(labels||Math.abs(x-u)>40||v>y+8||v<y-122)tag(key,u,v)
 }
 if(hover)tag(hover,...point(hover))
 txt('▼',x,y-121,17,ice,'center')}
 hud();canvas.style.cursor=hover||buttons.some(b=>b.hot)?'pointer':'default'
 requestAnimationFrame(draw)
}
function locate(e){let r=canvas.getBoundingClientRect();mx=(e.clientX-r.left)*W/r.width;my=(e.clientY-r.top)*H/r.height}
window.onkeyup=e=>{if(e.key==='Tab')labels=false}
 window.onblur=()=>{labels=false;mx=my=-1}
 canvas.onpointerleave=()=>{mx=my=-1}
 canvas.onpointermove=locate
canvas.onpointerdown=e=>{
 locate(e);sound()
 let b=buttons.find(b=>mx>=b.x&&mx<b.x+b.w&&my>=b.y&&my<b.y+b.h)
 if(b){buttons=[];return b.fn()}
 if(dialog||my<82||my>805)return
 let k=hit()
 if(k)go(sites[k],k)
 else if(!solid(tile()))go(tile())
}
window.onkeydown=e=>{
 if(e.key==='Tab'){e.preventDefault();labels=true;return}
 if(e.repeat)return
 let k=e.key.toLowerCase()
 if(k==='m')quiet=!quiet
 if(k==='s')audioToggle()
 if(dialog){
 if(k==='escape'&&!flags.done)closeBox()
 else dialog.options[Number(k)-1]?.[1]()
 }else if(k==='j')brief()
}
draw(0)
