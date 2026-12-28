const archiveSites={clerk:[2,6,'MARA LIN'],guard:[10,5,'OFFICER VALE'],west:[2,4,'A  /  INTAKE'],east:[9,2,'B  /  RETURN'],south:[8,9,'C  /  DRAIN'],core:[6,5,'INDEX 41']}
const stacks=[[4,2],[5,2],[4,7],[4,8],[6,9],[8,4],[8,5],[10,8],[5,11],[9,10]]
const switches=['west','east','south'],masks=[3,6,4],initial=[2,4,0]
let archive,chapter=1,entry
function descend(n){
 chapter=2;sites=archiveSites;blocks=stacks
 entry={n,empty:flags.vent||n===2}
 restartArchive()
}
function restartArchive(){
 p=[3,9];facing=1;after=null;route=[];dialog=null
 flags={vent:entry.empty,power:initial[entry.n]}
 note=['Your thank-you note has a return address. It’s here, beneath the ferry dock.',
 'Mara led you underground. The men at her door are looking for Index 41.',
 'The recording ends with the hiss of a pneumatic tube. Mara knows the sound.'][entry.n]
 if(!archive)archive=paintArchive()
}
function circuit(n){return switches.map((_,j)=>'ABC'[j]+(n&(1<<j)?' ●':' ○')).join('   ')}
function advice(){
 let n=flags.power,order=[]
 for(let j=0;j<3;j++)if(!(n&(1<<j))){order.push('ABC'[j]);n^=masks[j]}
 return order.length?'Try '+order.join(' then ')+'.':'The index is open.'
}
function archiveTalk(key){
 const j=switches.indexOf(key)
 if(j!==-1){
 if(flags.power===7)return show('PRESSURE LOCK','All three lines are lit. The cylinder is ready.',leave)
 let next=flags.power^masks[j]
 return show(sites[key][2],['A reverses both A and B.','B reverses both B and C.','C reverses only C.'][j]+' Light all three lines to open the index.',
 ['Turn wheel    '+circuit(flags.power)+'   →   '+circuit(next),()=>{
 flags.power=next;closeBox();sound(next===7?880:185+j*80)
 note=next===7?'Pressure equalized. Open the cylinder at the center.':'Line '+ 'ABC'[j]+' turned. Light all three lines to release Index 41.'
 }],leave)}
 if(key==='clerk'){
 
 return show('MARA LIN   /   THE DEAD OFFICE',[
 '“The last woman on the ferry pressed this into my hand. She said you’d know the brass key. Ivo, it fits your wrist.”',
 '“I left my coat on the chair. They shot through it before they checked. Here. This key is the only thing I took.”',
 '“I heard that recording when I was a girl. Your voice told me to put this key somewhere safe. I’ve worn it ever since.”'][entry.n],
 ['Take the key and ask about the cylinder',()=>{flags.brass=true;note=flags.vow?'Two witnesses ready. You can seal the index.':'Brass key collected. Vale knows who built the index.'
 show('MARA LIN   /   THE DEAD OFFICE','“The old couriers used a witness lock. Two people could seal a record so even the company couldn’t change it. Find Vale. He was here when it went in.”',leave)}],leave)}
 if(key==='guard'){
 
 return show('OFFICER VALE   /   THE DEAD OFFICE','“I signed the first delivery down here. Six years before you were born. The courier wore your badge. Same silver hair. Different eyes.”',
 ['Ask him to stand witness',()=>{flags.vow=true;note=flags.brass?'Two witnesses ready. You can seal the index.':'Vale will witness the record. Mara holds the other key.'
 show('OFFICER VALE   /   THE DEAD OFFICE','“If we seal it, my name goes on it too. I’m done letting someone else decide which of us counts.”',leave)}],
 ['Ask about the pressure lines',()=>show('OFFICER VALE   /   MAINTENANCE','“Start upstream. Set A first, then B, then C. Leave a line alone if it’s already lit.” '+advice(),leave)],leave)}
 if(flags.power!==7)return show('INDEX 41   /   PRESSURE LOCK','All three lines must be lit. Turn the brass wheels around the room. Each wheel reverses its own line and the next one downstream.', ['Read the maintenance marks',()=>show('INDEX 41   /   SERVICE LOG',advice(),leave)],leave)
 flags.record=true;note='Ivo is a succession of couriers. Decide what happens to the next one.'
 show('DEAD LETTER   /   VOICE OF IVO 40',
 '“They give a new courier my name every time I refuse an order. You’re number 41. I sent you the notice so you’d find this room. They’ve already picked 42.”',
 ['Cut the transfer. Lose your inherited memories.',()=>finish(0)],
 ['Send a warning to the next courier. Keep the line alive.',()=>finish(1)],
 ...(flags.brass&&flags.vow?[['Seal the evidence with Mara and Vale as witnesses.',()=>finish(2)]]:[]),
 [flags.brass&&flags.vow?'Step away':'Step away  /  Two witnesses could seal this record.',closeBox])
}
function finish(n){
 flags.done=true
 show(['02   /   FIRST LIGHT','02   /   RETURN TO SENDER','02   /   THREE SIGNATURES'][n],
 ['Your first memory is a woman in an orange coat asking your name. You check the badge. Before you can read it, she covers it with her hand. “Take your time.”',
 'The tube takes your letter. A minute later it knocks twice. A reply, in a child’s careful script. “I already have a name. Can you come and get me?”',
 'Mara turns the key. Vale signs. One by one, forty names appear beneath yours. You read them aloud until the sun comes up. The slot for 42 stays empty.'][n],
 ['Replay the Dead Office',restartArchive],['Start again at Pier 07',reset])
}
function archiveNotes(){
 show('DEAD LETTER   /   FIELD NOTES',
 (flags.power!==7?'A switches A and B. B switches B and C. C switches itself. Light all three.':'Open the central cylinder to hear the previous courier.')+
 '   Brass key — '+(flags.brass?'collected':'ask Mara')+'.   Witness — '+(flags.vow?'Vale agreed':'ask Vale')+'.',
 ['Return to the archive',closeBox],['Restart this chapter',restartArchive],['Restart at Pier 07',reset])
}
function paintArchive(){
 let pic=document.createElement('canvas');pic.width=2880;pic.height=1800
 c=pic.getContext('2d');c.scale(2,2);seed=73
 rect(0,0,W,H,'#061b24')
 for(let x=0;x<1500;x+=130){
 rect(x,0,45,H,'#04121a');rect(x+3,0,5,H,'#1a3840')
 for(let y=10;y<H;y+=100)rect(x-5,y,54,10,ink)}
 glow(720,580,1050,'#006c63ba')
 for(let i=0;i<8500;i++)rect(rand()*W,rand()*H,rand()*63,rand()*2,rand()<.5?'#03151d99':'#57dbc933')
 box(5.5,5.5,12,12,39,'#231e25','#683d2a','#35202a',-39)
 for(let x=0;x<12;x++)for(let y=0;y<12;y++){
 box(x,y,.977,.977,2,['#57483f','#443e3d','#424044','#594c42'][Math.floor(rand()*4)],ink,ink,-2)
 let [u,v]=iso(x,y)
 for(let j=0;j<52;j++){let a=rand()-.5,b=rand()-.5;rect(u+50*(a-b),v+25*(a+b),rand()*6,1,j%2?'#ffcd842a':'#05172866')}
 if((x===2||y===8)&&x%3)for(let k=-4;k<=4;k++)line('#1a1b22',3,u-22+5*k,v-11-2.5*k,u+22+5*k,v+11-2.5*k)
 }
 for(let d of [1,-1]){
 c.save();if(d<0){c.translate(W,0);c.scale(-1,1)}
 face(.5,11.5,0,1,()=>{for(let k=-56;k<616;k+=56){rect(k,4,52,29,ink);rect(k+3,8,47,19,'#79402c');rect(k+5,9,38,2,gold)}})
 for(let i=0;i<12;i++){
 let [x,y]=iso(i,.43)
 box(i,.4,.99,1.8,235,'#594239','#50332b','#221622')
 if(i===5||i===10){
 face(i-.5,1.31,208,1,()=>{
 rect(0,0,56,203,ink);rect(6,5,44,192,'#067379');rect(12,7,5,185,ice)
 for(let h=3;h<200;h+=31)rect(0,h,56,6,'#352431')
 })
 glow(x-46,y-72,90,'#26eccd80',2)
 }else face(i-.5,1.31,230,1,()=>{
 rect(0,0,56,231,'#291923')
 for(let j=0;j<11;j++)for(let k=0;k<2;k++){
 let a=k*25+3,b=j*20+5
 rect(a,b,23,18,rand()<.5?'#61312b':'#814632')
 rect(a,b,23,2,'#b67a46');rect(a+6,b+4,11,4,rand()<.17?gold:'#bd9268')
 rect(a+7,b+11,9,4,ink);rect(a+6,b+10,11,2,'#cd8550')}
 })
 if(i%3===0){box(i,1.41,.2,.24,239,'#fa9d52','#993e24','#452835')
 for(let z=8;z<240;z+=50)box(i,1.41,.25,.3,7,gold,navy,ink,z)}
 }
 for(let z of [30,162,183]){
 box(5.5,1.6,12,.14,11,'#dd8846','#76361f','#2a2029',z)
 box(5.5,1.68,12,.05,2,gold,gold,ink,z+8)}
 for(let i of [2,6,9,11]){
 let [x,y]=iso(i,1.8,146)
 line(ink,4,x,y-180,x,y)
 oval(x,y,25,11,ink);oval(x,y+3,21,6,'#fff5b4')
 glow(x,y+5,110,'#ff9126ae');glow(x,y+139,154,'#ff982e67',.56)
 poly('#ffbd4d14',x-17,y,x+17,y,x+85,y+145,x-85,y+145)}
 for(let j=0;j<4;j++)cable(0,50+j*8,570,-30,236+j*16,3+j%2)
 c.restore()}
 face(2,1.83,155,1,()=>{rect(0,0,276,54,ink);rect(4,4,268,46,'#8f3120');txt('DEAD OFFICE',17,39,33,'#ffdf87')})
 for(let key of switches){
 let [a,b]=archiveSites[key]
 for(let [f,w] of [[ink,15],['#ab5d36',10],['#f5b760',2]])line(f,w,...iso(a,b),...iso(a,5),...iso(6,5))}
 for(let i=0;i<300;i++){
 let [x,y]=iso(1+rand()*10,2+rand()*9)
 if(rand()<.85)continue
 c.save();c.translate(x,y);c.rotate(rand()-.5);rect(0,0,17,8,'#d7b385');rect(2,3,7,1,ink);rect(13,1,3,3,red);c.restore()}
 for(let i=0;i<95000;i++)rect(rand()*W,rand()*H,1,1,i%2?'#ffffff10':'#0000001e')
 c=ctx;return pic
}
function vaultObject(a,b,key){
 if(!key){
 for(let z=0;z<(a%2?54:30);z+=14){
 box(a,b,.8,.68,13,'#c08c5c','#803d28','#412536',z)
 face(a-.4,b+.34,z+12,1,()=>{rect(10,1,22,6,'#d8b576');rect(14,3,12,2,ink)})}
 return}
 let [x,y]=iso(a,b),j=switches.indexOf(key)
 if(j>=0){
 let on=flags.power&(1<<j),f=on?ice:gold
 box(a,b,.7,.7,12,'#ba8344','#674332','#311d2b')
 box(a,b,.31,.31,42,'#e58037','#864728','#421d27',10)
 c.save();c.translate(x,y-48);c.scale(1,.72)
 for(let r of [29,26,21,17])oval(0,0,r,r,r===26?'#e26a28':r===21?gold:ink)
 for(let k=0;k<3;k++){c.rotate(Math.PI/3);line('#b55a2b',5,-20,0,20,0)}
 oval(0,0,12,12,f);c.restore()
 txt('ABC'[j],x,y-42,16,ink,'center')
 glow(x,y-48,69,f+'69');return}
 let on=flags.power===7,f=on?ice:gold
 for(let z of [0,11,21,122,134]){
 let w=z===0?68:57
 oval(x,y-z,w,25,ink);rect(x-w,y-z-10,w*2,10,'#814029');oval(x,y-z-10,w,25,'#d88842');oval(x,y-z-13,w-6,21,'#2d1f24')
 if(z===21){
 rect(x-48,y-126,96,98,'#136167');oval(x,y-28,48,18,'#136167')
 for(let k=-36;k<=36;k+=12)rect(x+k,y-121,3,102,'#78fff871')
 glow(x,y-74,108,'#00bdb794')
 for(let i=0;i<8;i++){let h=quiet?i*11:(t*14+11*i)%87;rect(x-21+Math.sin(i*7+h/20)*9,y-27-h,39,6,'#ffdf96')}
 for(let d of [-1,1]){rect(x+43*d-5,y-129,10,113,'#492632');rect(x+43*d-4,y-129,3,113,gold)}
 }}
 oval(x,y-151,39,15,f);glow(x,y-153,100,f+'77')
 for(let j=0;j<3;j++){let u=x-28+j*28;oval(u,y-7,12,12,ink);txt('ABC'[j],u,y-1,16,flags.power&(1<<j)?ice:'#926952','center')}
}
