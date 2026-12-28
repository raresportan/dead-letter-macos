const canvas=document.querySelector('canvas'), W=1440,H=900
canvas.width=W*2;canvas.height=H*2
const ctx=canvas.getContext('2d')
ctx.scale(2,2)
let c=ctx,seed=93,t=0
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const ink='#070f1e',navy='#122038',white='#e5f7fa',gold='#ffbb60',ice='#69fff5',red='#ff593f'
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function path(a){c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])}
function poly(f,...a){path(a);c.fillStyle=f;c.fill()}
function line(f,w,...a){path(a);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function oval(x,y,w,h,f){c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fillStyle=f;c.fill()}
function glow(x,y,r,f,s=1){c.save();c.translate(x,y);c.scale(1,s);c.globalCompositeOperation='lighter'
let g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');rect(-r,-r,r*2,r*2,g);c.restore()}
function txt(str,x,y,size,f=white,align='left',font='Menlo',weight=700){c.font=weight+' '+size+'px "'+font+'"';c.fillStyle=f;c.textAlign=align;c.fillText(str,x,y)}
const iso=(x,y,z=0)=>[720+56*(x-y),154+28*(x+y)-z]
function box(x,y,w,d,h,top='#456079',a='#233954',b=navy,z=0){
let [u,v]=iso(x-w/2,y-d/2,z+h),l=56*d,r=56*w,k=v+(l+r)/2
poly(a,u-l,v+l/2,u+r-l,k,u+r-l,k+h,u-l,v+l/2+h)
poly(b,u+r,v+r/2,u+r-l,k,u+r-l,k+h,u+r,v+r/2+h)
poly(top,u,v,u+r,v+r/2,u+r-l,k,u-l,v+l/2)
line('#acdeff44',1,u-l,v+l/2,u+r-l,k,u+r,v+r/2)}
function face(x,y,z,dir,draw){c.save();c.translate(...iso(x,y,z));c.transform(dir,.5,0,1,0,0);draw();c.restore()}
function cable(x,y,X,Y,sag,w=2,f=ink){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+X)/2,(y+Y)/2+sag,X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function city(){
rect(0,0,W,H,'#426489')
glow(1040,130,650,'#32989abc')
for(let layer=0;layer<4;layer++){
 for(let x=-80;x<W;){
 let w=42+rand()*117,y=layer*149-110+rand()*260,base=['#385478','#233f61','#162b48','#0c1930'][layer]
 rect(x,y,w,1000,base);rect(x,y,w*.27,1000,'#00092242')
 for(let j=0;j<6;j++){let a=x+rand()*w;rect(a,y-rand()*64,2,68,base);rect(a,y-16,rand()*17,28,base)}
 rect(x,y,4,3,red);glow(x,y,18,'#ff401d70')
 for(let j=0;j<72;j++)for(let i=4;i<w-8;i+=11)if(rand()<.43)rect(x+i,y+9+j*12,rand()*8+1,rand()*5+1,rand()<.2?'#ffbb7780':'#6dcfff66')
 if(rand()<.52){rect(x+w-14,y+11,4,90,rand()<.5?red:ice);glow(x+w-14,y+54,35,'#55bcff44',3)}
 x+=w+rand()*12}
}
for(let [x,y,f,s] of [[85,178,'#ff6953','夢電社'],[1300,106,ice,'海岸線'],[1170,335,gold,'薬局']]){
rect(x-34,y-12,68,196,ink);rect(x-30,y-8,60,188,f);rect(x-28,y-6,56,184,navy)
for(let i=0;i<s.length;i++)txt(s[i],x,y+47+i*57,47,f,'center')
glow(x,y+70,95,f+'69',2)}
for(let i=0;i<5;i++){cable(-10,110+i*8,430,10,160+i*15,i%3+1);cable(1120,-20,1480,160+i*12,146+i*12)}
rect(0,0,W,H,'#07173742')
for(let i=0;i<2;i++){
c.save();if(i){c.translate(W,0);c.scale(-1,1)}
for(let j=0;j<6;j++){let h=621+j*9;line(ink,7,0,h,550,h+275);line('#486482',1,0,h-4,550,h+271)}
for(let j=0;j<8;j++){let x=j*70;rect(x,618+x/2,13,300,ink);rect(x,620+x/2,4,40,'#53627b')}
c.restore()}
}
function deck(){
box(5.5,5.5,12,12,280,'#162439','#0c192c','#080e20',-280)
for(let d of [1,-1])face(d==1?-.5:11.5,d==1?11.5:-.5,0,d,()=>{
for(let i=0;i<672;i+=56){
rect(i,4,54,170,'#122138');rect(i+4,18,40,120,ink);rect(i+5,19,37,8,'#243852')
for(let j=0;j<7;j++)rect(i+8,31+j*6,32,2,'#203349')
rect(i,0,53,4,'#598396');if(i%168==0)rect(i+6,7,41,4,ice)}
for(let y of [81,98]){rect(0,y,672,14,ink);rect(0,y+1,672,4,'#395168')}})
for(let i=0;i<12;i++)for(let j=0;j<12;j++){
let [x,y]=iso(i,j)
box(i,j,.98,.98,2,['#29445c','#304960','#344d63','#30465e'][Math.floor(rand()*4)],ink,ink,-2)
for(let n=0;n<70;n++){let a=rand()-.5,b=rand()-.5
rect(x+48*(a-b),y+24*(a+b),rand()*6,rand()*1.7,n%2?'#040e2038':'#8cb9df2b')}
for(let a of [-46,46])rect(x+a,y,2,2,ink)
if((j===10||i===5)&&rand()<.55)for(let k=-4;k<=4;k++)line('#101c30',3,x-22+5*k,y-11-2.5*k,x+22+5*k,y+11-2.5*k)
}
for(let j of [3.5,9.5])line('#94deec77',2,...iso(-.5,j),...iso(11.5,j))
for(let i=0;i<12;i++)for(let j of [0,11])box(i,j===0?-.41:11.41,.7,.13,2,gold)
for(let [a,b,f] of [[1,6,'#ff6428'],[4,3,'#ff753f'],[9,3,'#28edff'],[9,9,'#41cfff'],[1,10,'#ffaa44']]){
let [x,y]=iso(a,b);glow(x,y,220,f+'58',.75)
for(let i=0;i<340;i++){let u=rand()-.5,v=rand()-.5;rect(x+u*134,y+v*212,rand()*23,rand()*2,f+((u*u+v*v)<.08?'55':'1c'))}}
for(let i=0;i<12;i++)for(let side of [0,1]){
let x=side?i:11.46,y=side?11.46:i
box(x,y,.09,.09,32,'#698591',ink,ink)
for(let z of [11,28])box(x,y,side?1:.06,side?.06:1,4,'#5e8398',ink,ink,z)
if(i%3==0)box(x,y,.12,.12,6,ice,ice,ice,31)}
}
function post(){
box(2.5,.75,6,2.5,157,'#243954','#141d30',ink)
face(-.5,2,157,1,()=>{
for(let j=0;j<21;j++)rect(0,j*7,336,2,'#33425a')
for(let i=6;i<330;i+=55){
rect(i,53,52,93,ink);rect(i+4,61,44,68,'#b44832')
rect(i+4,61,44,40,'#ff9956');rect(i+4,61,44,7,'#ffefad')
for(let k=0;k<8;k++)rect(i+4+rand()*36,96+rand()*25,6,29,'#5a2930')
rect(i+24,60,4,69,ink);rect(i,92,52,4,ink);rect(i,123,52,8,ink)}
rect(0,7,336,50,ink);rect(4,11,328,42,'#672836')
txt('夜 郵',12,46,36,'#fff0bf');txt('NIGHT POST',114,44,31,'#ffcf80')
rect(3,53,330,3,red)})
box(2.5,1.98,6.17,.96,10,'#914036','#411f29',ink,62)
for(let i=0;i<16;i++)box(-.4+i*.386,2,.07,.95,3,'#da6846',ink,ink,72)
box(2.5,2.48,6,.05,4,gold,gold,gold,60)
box(2.5,2.23,6,.52,25,'#996853','#322031',ink)
for(let j=0;j<3;j++){
box(5.65,.05+j*.65,.24,.46,132,'#7898a3','#233a50','#345068')
box(5.65,.05+j*.65,.27,.5,7,navy,ink,ink,90)}
glow(570,182,214,'#ff5a245c',.68)
for(let i=0;i<3;i++){box(.5+1.5*i,.8,1,1,29,'#486073',navy,ink,157);let [u,v]=iso(.5+1.5*i,.8,187);oval(u,v,31,15,ink);for(let n=-3;n<=3;n++)rect(u-20,v+n*3,40,1,'#455874')}
}
function crate(x,y,z=0){
box(x,y,.83,.83,41,'#745550','#453343','#33283a',z)
for(let d of [1,-1])face(x+(d<0?.415:-.415),y+.415,41+z,d,()=>{
if(d<0)c.translate(-46,-23)
for(let i of [3,37])rect(i,0,6,41,ink)
rect(11,7,23,26,'#1c1d2b');rect(14,11,17,3,gold);rect(14,17,11,1,white)})
for(let a of [-.3,.3])box(x+a,y,.1,.84,2,'#303548',ink,ink,41+z)}
function lamp(x,y,f){
box(x,y,.29,.29,21);box(x,y,.1,.1,135,'#7896af','#43657d',ink)
box(x,y,.27,.27,44,f,f,f,115);box(x,y,.32,.32,6,navy,ink,ink,159)
glow(...iso(x,y,135),108,f+'80');glow(...iso(x,y),130,f+'48',.65)}
function fence(x,y){
let d=x===7&&y<5?-1:1
box(x,y,.12,.12,62)
for(let z of [0,47])box(x,y,d>0?1:.1,d>0?.1:1,9,'#49647a',ink,navy,z)
face(x,y,47,d,()=>{
rect(-28,0,56,38,'#09162ba6')
for(let i=-28;i<28;i+=7)rect(i,0,2,38,'#537996')
rect(-20,-6,40,3,red)})}
function server(x,y,large){
let h=large?104:54
box(x,y,.84,.72,h,'#547087','#1e394b',ink)
for(let z=8;z<h;z+=19)box(x+.42,y,.05,.6,5,navy,ink,'#355168',z)
face(x-.42,y+.36,h,1,()=>{
rect(3,3,41,h-6,ink);rect(6,7,35,22,'#067c93')
for(let i=0;i<5;i++)rect(8,10+i*3,rand()*26+3,1,ice)
rect(6,33,35,3,ice)
for(let i=45;i<h-8;i+=9){rect(6,i,35,6,'#264257');rect(8,i,4,3,gold);rect(28,i,11,2,ice)}})
box(x,y+.51,.86,.31,6,'#65919a',ink,navy,h-38)
glow(...iso(x,y+.5,h-23),75,'#14ecff75')}
function weatheredDeck(){
 c.save()
 path([720,126,1392,462,720,798,48,462]);c.clip()
 rect(0,0,W,H,'#0310264c')
 for(let [x,y,f,w] of [[333,344,'#ffc064',92],[612,310,'#ff6025',181],[884,336,'#33faff',54],[1160,533,'#43eeff',72],[381,608,'#49cfff',64],[1042,492,'#ff391e',32]]){
 glow(x,y,w*1.6,f+'48',1.45)
 for(let i=0;i<1100;i++){
 let a=(rand()+rand()-1),b=rand()*2-1
 c.globalAlpha=(1-Math.abs(a))*(1-Math.abs(b))*rand()*.48
 rect(x+a*w,y+b*160,rand()*17,rand()*2.2,f)}
 c.globalAlpha=1}
 for(let i=0;i<80;i++){
 let [x,y]=iso(rand()*12,rand()*12)
 for(let j=0;j<20;j++)rect(x+rand()*55,y+rand()*12,rand()*21,1,'#05102042')}
 for(let [x,y] of [[1,5],[0,5],[0,4],[4,7],[5,7],[8,10],[9,10],[11,8],[6,8],[10,2]]){
 let [u,v]=iso(x,y);poly('#03081a80',u-47,v,u,v-23,u+75,v+25,u+26,v+49)
 oval(u,v,55,22,'#06112190')}
 for(let n=0;n<3;n++)cable(815,323+n*4,597,548+n*4,65,3,n===1?'#9e5636':ink)
 face(3,8.35,0,1,()=>{c.transform(1,0,-1,1,0,0);txt('07',0,0,42,'#d7efff61','left','Helvetica Neue');rect(-3,6,56,3,'#daffff66')})
 for(let i=0;i<22;i++){
 let [x,y]=iso(rand()*4,3+rand()*1.1)
 c.save();c.translate(x,y);c.rotate(rand()-.5);rect(0,0,14,7,'#c7af91');rect(2,2,7,1,'#634434');rect(10,1,3,2,red);c.restore()}
 c.restore()
}
function postalDetail(){
 face(-.5,2.47,56,1,()=>{
 rect(0,0,335,5,'#ff9944')
 for(let i=0;i<6;i++){
 let x=i*55+6
 rect(x,29,51,24,'#402638');rect(x+4,30,44,2,'#ac6542')
 for(let j=0;j<3;j++){rect(x+4+j*15,35,12,14,ink);rect(x+5+j*15,37,10,2,gold)}
 rect(x+2,7,8,19,'#ffcc83')
 }
 })
 for(let i=0;i<7;i++){
 let [x,y]=iso(-.34+i*.91,2.53,64)
 rect(x-3,y-4,6,15,ink);oval(x,y+15,8,11,'#ff5222');oval(x-2,y+14,4,9,'#ffdf95')
 for(let a of [5,23])rect(x-6,y+a,12,3,ink)
 glow(x,y+14,47,'#ff621da8')}
 for(let i=0;i<3;i++){
 let [x,y]=iso(5.3,.5+i*.62,129)
 cable(x,y,x+33,y+79,18,4);cable(x,y,x+33,y+78,18,1,'#7ba4b5')
 oval(x+33,y+79,5,4,ink);oval(x+33,y+79,2,2,gold)}
 for(let i=0;i<6;i++)glow(...iso(i,2.6,6),76,'#ff471f44')
}
function atmosphere(){
 for(let [x,y,f] of [[332,254,gold],[891,182,ice],[1150,531,ice]]){
 poly(f+'0c',x-11,y,x+11,y,x+85,y+170,x-85,y+170)}
 for(let i=0;i<4;i++){
 let x=i%2?1440:0,y=540+i*50
 cable(x,y,x+(i%2?-390:390),930,100,i+2)
 }
 for(let x of [0,1440])glow(x,545,290,'#165bab45')
 for(let [x,y] of [[620,471],[1170,394],[411,581],[136,295]])glow(x,y,104,'#43bbfe25')
}

function paintBase(){
seed=143;city();deck();weatheredDeck();post();postalDetail()
for(let i=7;i<=11;i++){
box(i,-.31,.98,.44,109,'#47677b',navy,ink)
face(i-.5,-.09,109,1,()=>{rect(5,5,46,99,ink);for(let n=0;n<12;n++)rect(9,12+n*7,38,3,n%4?'#284658':ice)})}
face(7,-.04,145,1,()=>{rect(-28,0,279,40,ink);txt('▰  RELAY    /    07',-17,28,21,ice)})
for(let [x,y] of [[-.35,6.6],[5.3,11.38],[11.3,6.75],[6.79,-.4]])lamp(x,y,x<2?gold:ice)
for(let i=0;i<=4;i++)if(i!==2)fence(7,i)
for(let i=7;i<12;i++)if(i!==9)fence(i,5)

for(let j of [0,1]){let [x,y]=iso(j?11.3:5.3,j?6.75:11.38,154)
for(let i=0;i<3;i++)cable(x,y,j?1450:0,j?595:739,100+i*16,i+1)}
let [x,y]=iso(2,11.46,30)
face(1,11.49,32,1,()=>{rect(0,0,136,54,ink);rect(3,3,130,48,'#ff6533');txt('P–07',10,40,39,ink);txt('▸',107,39,32,ink)})
glow(x,y,125,'#ff67224d')
atmosphere();for(let i=0;i<95000;i++)rect(rand()*W,rand()*H,1,1,i%2?'#ffffff10':'#0000001e')
}
const base=document.createElement('canvas')
base.width=2880;base.height=1800;c=base.getContext('2d');c.scale(2,2);paintBase();c=ctx
function portrait(title,x,y){
 let mara=title.startsWith('MARA'),vale=title.startsWith('OFFICER'),f=mara?gold:ice
 c.save();c.translate(x,y)
 rect(0,0,196,248,'#0e293a')
 c.beginPath();c.rect(0,0,196,248);c.clip()
 for(let j=0;j<20;j++)rect(j*14,0,6,248,'#173546')
 glow(116,113,130,f+'60')
 if(mara||vale||title.startsWith('DEAD LETTER')){
 let role=mara?'clerk':vale?'guard':'you'
 bust(role)
 }else{
 for(let j=0;j<5;j++){c.strokeStyle=j%2?f:'#58929a';c.lineWidth=1;c.beginPath();c.arc(98,120,65+j*6,0,7);c.stroke()}
 rect(47,89,102,67,ink);line(f,4,47,89,149,89,149,156,47,156,47,89,98,129,149,89)
 txt(chapter===2?'B 4    /    4 1':'P I E R   0 7',98,232,13,f,'center')}
 for(let j=0;j<248;j+=4)rect(0,j,196,1,'#03102344')
 rect(0,0,4,248,f);c.restore()
}
