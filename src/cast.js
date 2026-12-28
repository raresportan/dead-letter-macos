// The same ink drawings are used at portrait and miniature scales.
const nib='#090e1b', paths=new Map()
function pen(d,fill,stroke=nib,w=3){
 if(!paths.has(d))paths.set(d,new Path2D(d))
 let shape=paths.get(d)
 if(fill){c.fillStyle=fill;c.fill(shape)}
 if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(shape)}
}
function wash(d,color){pen(d,color,null)}
function stroke(d,color,width=2){pen(d,null,color,width)}
function rivet(x,y,r,f){oval(x,y,r+1.6,r+1.6,nib);oval(x,y,r,r,f);oval(x-r*.25,y-r*.33,r*.35,r*.26,white)}
function head(role,blink){
 let m=role==='clerk',v=role==='guard',i=role==='you'
 let skin=v?'#98503d':m?'#e09565':'#c8876c',lit=v?'#d88155':m?'#ffd19a':'#ffc197',deep=v?'#492237':'#804053',hi=v?'#ffbf90':'#ffe6b7'
 if(m){
 pen('M36 58 Q9 90 23 141 L13 164 Q32 170 42 160 L36 179 Q77 186 100 151 L142 168 L156 163 Q174 120 152 67Z','#22162b')
 stroke('M33 84Q14 137 30 151L23 162M44 76Q30 117 43 143','#e85a39',4)}
 pen(v?'M53 94Q63 43 145 63L162 97L158 119L161 140L155 171L139 188L111 184L70 155Z':m?'M54 88Q93 46 145 73Q168 98 155 118Q161 129 152 146Q147 164 133 178Q126 185 116 180L84 160L56 129Z':'M51 83L137 53L158 90L155 113L159 126L150 160L136 183L108 178L72 155Z',skin)
 wash('M54 88L143 68L155 93L123 87L78 108L86 131L111 144L114 160L129 180L85 159L57 125Z',deep)
 wash('M94 97L115 83L146 77L155 94L130 105L118 98Z M91 124L121 120L129 130L112 147L98 140Z M132 111L138 120L144 134L132 131Z M118 149L133 142L143 147L146 154L121 151Z M124 165L143 163L133 176L122 171Z',lit)
 pen('M71 112C46 88 47 141 69 141L77 133',skin,nib,2)
 stroke('M57 117Q59 108 69 121L64 125L68 132',deep,3)
 for(let far of [false,true]){
 c.save()
 if(far){c.translate(208,3);c.scale(-.58,.98)}
 wash('M82 106L104 100L127 108L120 119L98 121Z',deep)
 wash(m?'M83 106Q94 93 111 99L124 105L115 104Q96 99 83 106':'M82 97L99 94L123 105L120 109L98 101Z',nib)
 if(!blink){
 pen('M89 111Q103 105 118 114Q105 124 89 111','#fff1d2',nib,1.4)
 oval(106,113,6,5,nib);oval(107,114,4,3.8,i?ice:m?'#b7531c':'#66391e')
 oval(107,113,2.4,3,nib);oval(109,112,1.4,1.4,white)
 wash('M82 107Q101 107 109 109L120 115Q103 109 94 114Z',nib)
 }else stroke('M86 111Q102 119 118 113',nib,3)
 stroke('M98 122L113 121',deep,1.4)
 c.restore()}
 wash('M130 108L124 136L136 141L147 137L138 121Z',lit)
 stroke('M134 114L145 135L140 139M134 140L128 138L125 140','#59263a',2.1)
 stroke('M135 124L140 134L136 134',hi,2.2)
 wash(m?'M111 153L125 148L131 150L136 148L144 152L135 160L124 159Z':'M112 154L127 150L145 153L137 160L123 160Z',m?'#a4333e':deep)
 stroke('M112 154Q126 152 131 154L144 153',nib,1.8)
 stroke('M125 157L133 158',lit,2)
 if(m)postCap()
 if(i)courierHair()
 if(v)officerHelm()
}
function postCap(){
 wash('M38 81Q88 34 134 70Q121 81 110 86L115 79Q78 99 83 137L76 125L73 154L52 161Q65 147 50 131Z','#21172b')
 stroke('M95 77Q62 102 73 136M78 83Q46 108 61 141','#713251',4)
 stroke('M93 85Q64 103 69 143','#ff7749',1.8)
 pen('M29 97L19 67Q12 44 43 33Q91 0 143 37L161 61L159 78Q79 67 29 97Z','#be3826')
 wash('M26 73Q16 49 67 33Q109 18 142 44L148 60L67 72Z','#f36b2b')
 stroke('M23 60Q41 29 93 26Q124 24 141 39','#ffe68d',4)
 stroke('M88 28Q63 37 61 70M128 32L137 60','#942338',2)
 pen('M25 78Q88 54 156 59L163 79Q94 73 30 100Z','#472235')
 pen('M69 83Q132 52 187 81Q175 98 143 92Q115 83 69 83Z','#ed6025')
 wash('M84 83Q133 68 184 82Q168 95 141 88Z','#6a2330')
 stroke('M75 81Q129 59 185 81','#ffde79',4)
 // Bridge over the nose and a strap that runs back to the earpiece.
 stroke('M44 111L88 109M119 111Q129 104 136 111','#1f172a',10)
 stroke('M47 109L87 107M119 109Q128 103 136 109',gold,3)
 for(let [x,y,w,h] of [[145,113,15,14],[104,113,22,17]]){
 c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.strokeStyle=nib;c.lineWidth=5;c.stroke();c.beginPath();c.ellipse(x,y,w-1,h-1,0,0,7);c.strokeStyle=gold;c.lineWidth=3;c.stroke();c.beginPath();c.ellipse(x,y,w-4,h-4,0,0,7);c.strokeStyle='#451c32';c.lineWidth=2;c.stroke()
 oval(x,y,w-5,h-5,'#28b4d333')
 c.save();c.beginPath();c.ellipse(x,y,w-5,h-5,0,0,7);c.clip()
 c.translate(x,y)
 wash('M-22 1L-5 -14H2L-19 8Z M-4 14L18 -8V-4L0 14Z','#baffff68')
 stroke('M-15 -6L-7 -10','#fffcc9',1.8);c.restore()}
 rivet(42,120,14,'#dc5023');rivet(42,120,9,gold);rect(37,118,10,3,nib)
 stroke('M41 135Q50 171 95 157',nib,4);oval(96,157,7,4,nib);rect(95,155,4,2,ice)
 for(let j=0;j<6;j++)oval(96+j*4,134+(j*7)%4,.97,.94,'#9b5141')
}
function courierHair(){
 pen('M57 137L35 115L38 102L20 109L29 90L11 83L30 69L15 56L47 53L32 29L70 39L69 19L103 27Q139 13 170 41L152 44L176 70L155 66L163 98L137 72L129 88L119 70Q87 83 78 128L68 106Z','#8094b0')
 wash('M25 65L70 61L49 40L93 51L85 30L123 37L115 27L155 39L141 43L163 62L134 53L151 80L121 57L127 75L112 55Q76 73 55 96L61 75L25 90L46 70Z','#e7eee2')
 stroke('M36 54L63 57L38 34M21 84L48 69M77 26L102 31L121 26L141 29','#aaffff',4)
 stroke('M46 101L73 74M73 94Q81 78 108 62M103 40L132 48','#4a6078',2)
 pen('M68 116L94 141L139 129L156 139L151 165L136 187L109 183L78 161Z','#122339')
 wash('M82 138L118 145L137 137L135 151L120 156L91 151Z M137 157L152 146L146 163L137 176Z','#36526c')
 stroke('M80 132L99 141L137 131L153 139','#85ffff',2.4)
 for(let j=0;j<4;j++)line(ink,3,101+j*7,155+j,105+j*7,164+j)
 rivet(87,151,12,'#517082');rivet(87,151,7,ice)
 pen('M56 96L75 91L75 127L57 139L47 123Z','#203344')
 stroke('M53 112L63 126L69 120M75 108L86 113L98 113',ice,3)
 glow(107,114,19,'#35ffff98')
}
function officerHelm(){
 wash('M72 120L90 127L112 149L110 161L125 168L144 167L155 150L154 170L139 187L110 182L78 156Z','#251926')
 for(let j=0;j<8;j++)line('#83606a',1.6,88+j*4,143+j*5,85+j*4,150+j*5)
 stroke('M103 89L115 119L112 135','#ffad75',2)
 pen('M19 113L17 78Q24 15 88 13Q157 9 170 67L176 89L121 84L78 93L63 128Z','#273c58',nib,5)
 wash('M31 70Q35 26 95 19L72 61L49 70Z M86 60L111 21Q154 27 161 63Z','#637b91')
 stroke('M22 66Q30 25 81 17L111 17','#97faff',4)
 pen('M17 81L90 63L171 65L182 90L103 84L21 104Z','#111c2c')
 stroke('M32 83L108 71L170 75','#708a9c',4)
 rect(107,34,10,24,'#ed6138');rect(120,34,5,24,gold)
 pen('M71 78L115 71L114 90L72 108L66 162L46 155L37 92Z','#44546b')
 rivet(46,114,26,'#546980');rivet(46,114,20,navy);rivet(46,114,10,'#ef5036')
 stroke('M27 137L49 162L72 169L82 155','#111523',8)
 stroke('M40 104L55 120M79 91L107 82',red,5)
 glow(90,88,27,'#ff432777')
}
function bust(role){
 let m=role==='clerk',v=role==='guard',accent=m?gold:v?red:ice
 c.lineJoin=c.lineCap='round'
 pen('M-16 256L-5 200L42 173L32 137L161 153L161 189L210 204L215 260Z',v?'#384d65':m?'#c73c26':'#12394a')
 pen('M67 124L126 168L120 210L78 218L53 177Z','#492536')
 head(role,!quiet&&t%4.7>4.56)
 if(m){
 pen('M-8 260Q-2 209 39 202L46 177Q103 209 151 177L152 196Q196 206 205 256Z','#ee6225',nib,4)
 wash('M44 182Q79 203 147 184L132 211L115 222L67 207Z','#a22a32')
 stroke('M48 181Q107 210 148 180M1 228Q21 203 45 205','#ffdc78',5)
 stroke('M47 203L113 226L151 199M114 227L120 252M35 220L60 249',nib,4)
 stroke('M159 224L181 224M159 233L171 233','#ffea9e',5)
 return
 }
 if(v){
 pen('M-7 248L-5 165Q38 158 65 193L117 214L165 178L202 164V257H-7Z','#405675',nib,6)
 pen('M-4 178Q45 173 68 216L58 244L-4 253Z','#758595',nib,5)
 stroke('M0 183Q45 178 63 219M77 213L116 231L165 199','#b5deeb',5)
 txt('07',12,230,30,ink)
 rect(84,235,24,7,red)
 return
 }
 pen('M-12 234Q-4 192 37 189L18 144Q86 178 112 210L154 187L174 165L168 202L209 212L211 264L-10 262Z',m?'#ef6327':v?'#354861':'#164763')
 wash('M24 153L100 201L72 194L112 222L93 218L118 248L126 216L167 179L159 208L139 256L90 259Z',m?'#992237':'#08172c')
 stroke('M22 149L75 179L106 206M134 207L170 172',accent,5)
 stroke('M0 220Q26 186 71 215L95 260M180 210L147 249',nib,6)
 stroke('M2 214Q27 189 61 208',m?'#ffeb98':'#7ce4fe',4)
 line(nib,20,58,208,75,254);line('#b26e47',12,58,208,75,254);rivet(66,232,6,gold)
}
const heads={}
function miniature(role){
 if(!heads[role]){
 let pic=document.createElement('canvas'),main=c
 pic.width=200;pic.height=200;c=pic.getContext('2d')
 c.lineJoin=c.lineCap='round';head(role,false);heads[role]=pic;c=main}
 c.drawImage(heads[role],-16,-114,36,36)
}
function postwoman(idle){
 // Shift weight onto the near boot, with the other knee slightly bent.
 pen('M0 -46Q17 -48 14 -35L9 -23L16 -9L10 -6L1 -20L-6 -36Z','#422738',nib,2)
 pen('M0 -23L11 -26L15 -11Q26 -9 24 -5L10 -5L5 -12Z','#251f30',nib,1.8)
 stroke('M4 -21L11 -23M12 -8L22 -7','#bc7961',1.6)
 pen('M-16 -42Q-19 -34 -13 -24Q-16 -17 -11 -5L-5 -5L-3 -23L3 -42Z','#643a44',nib,2)
 pen('M-15 -24L-3 -25L-5 -9Q5 -5 3 -2L-12 -2Q-16 -17 -15 -24Z','#252133',nib,2)
 stroke('M-13 -21L-4 -22M-12 -4L1 -4','#d0996d',1.5)
 stroke('M-12 -18L-11 -9','#835465',2)
 c.translate(0,idle*.65)
 // Far sleeve, bent elbow and letter pinched at its lower corner
 pen('M7 -76Q16 -77 17 -69L21 -56L28 -61L32 -55Q19 -38 14 -49L8 -61Z','#aa3020',nib,2)
 stroke('M17 -51L26 -57','#ffb43e',2)
 c.save();c.translate(30,-64);c.rotate(-.27+idle*.025)
 pen('M-10 -7H11V7H-10Z','#ffe4aa',nib,1.6)
 line('#ac5c36',1,-10,-6,0,2,11,-7);rect(5,-5,4,3,red)
 pen('M-8 9L-8 3Q-7 -1 -4 1L0 5L-2 10Z','#51303a',nib,1.6);c.restore()
 // Fitted postal jacket, offset belt, side vents and double stitching
 pen('M-13 -74Q-11 -80 1 -80L11 -76Q13 -72 17 -67Q20 -61 11 -58L9 -51Q15 -46 15 -36Q7 -32 -1 -35L-5 -38L-8 -34Q-15 -34 -20 -38Q-19 -47 -12 -53L-13 -62Z','#e35423',nib,2)
 wash('M-11 -72L-4 -61Q3 -57 14 -61L8 -56L-7 -55L-5 -49L-10 -42L-10 -36L-19 -39L-12 -53Z','#962538')
 wash('M5 -72L10 -73Q17 -65 15 -63L9 -62L5 -65ZM5 -48L10 -48L13 -39L7 -38Z','#ff9e38')
 stroke('M5 -75Q11 -64 5 -54L4 -39M-17 -40L-10 -37M0 -38L12 -39',gold,1.4)
 pen('M-12 -55L10 -54L11 -50L-13 -49Z','#492639',nib,1.3)
 rect(3,-54,5,4,gold);line('#ffe6a4',1,5,-53,7,-53)
 stroke('M-5 -71L1 -71M-5 -68L-1 -68','#fff7ad',1.3)
 pen('M-20 -50L-9 -49L-10 -37L-23 -38Z','#834029',nib,1.6)
 stroke('M-21 -46L-11 -45',gold,1.5)
 c.save();c.translate(1,-2);miniature('clerk');c.restore()
 pen('M-12 -85Q1 -79 13 -82L9 -75L4 -72L-10 -77Z','#ae2530',nib,1.8)
 stroke('M-11 -84Q-1 -80 8 -81','#ffde72',1.8)
 pen('M-9 -76Q-17 -79 -18 -68L-23 -57Q-25 -53 -21 -50L-12 -45L-9 -50L-15 -56L-7 -68Z','#e65624',nib,1.8)
 wash('M-17 -66L-20 -57L-15 -59L-13 -65Z','#aa3020')
 stroke('M-22 -56L-18 -62M-17 -69Q-16 -75 -11 -75','#ffce60',2)
 line('#582531',4,-16,-67,-11,-65);line(gold,1,-16,-67,-11,-65)
 pen('M-15 -47L-10 -52L-5 -49L-5 -45L-10 -43Z','#482333',nib,1.5)
 stroke('M-10 -49L-7 -47M-12 -47L-9 -45','#cb8063',1)
}

function person(x,y,role,walk){
 const m=role==='clerk',v=role==='guard',i=role==='you'
 const coat=m?'#d64920':v?'#344459':'#17314e',shade=m?'#792137':'#0a1429',light=m?'#ff9b38':v?'#708499':'#366182',rim=m?'#ffe68a':v?'#ade3ff':ice
 let swing=walk?Math.sin(t*13):0,idle=quiet?0:Math.sin(t*2.2+x),near=dist(p,[x,y])<=2
 c.save();c.translate(...iso(x,y));c.lineCap=c.lineJoin='round'
 oval(0,0,26,9,'#06101aca')
 let dir=i?facing:near?(p[0]-p[1]<x-y?-1:1):-1
 c.scale(dir*(v?1.17:m?.94:.92),v?1.06:m?.96:1)
 if(m){postwoman(idle);c.restore();return}
 for(let d of [1,-1]){
 let lift=walk?Math.max(0,d*Math.cos(t*13))*10:0
 let foot=d*((v?16:10)+swing*12),knee=foot*.6+lift*.68,ankle=-7-lift-(d===1?4:0)
 line(nib,v?19:13,d*(v?9:6),-48,knee,-28,foot,ankle)
 line(d===1?'#182135':'#354056',v?15:9,d*(v?9:6),-48,knee,-28,foot,ankle)
 line('#152032',v?14:9,knee,-26,foot,ankle)
 line(light,2,foot-4,ankle-2,knee-5,-25)
 line(nib,v?12:9,foot,ankle,foot+(d<0?6:10),ankle+2)
 line('#637988',1.6,foot-4,ankle+3,foot+(d<0?9:13),ankle+5)
 c.save();c.translate(knee,-28);if(v)c.scale(1.34,1.2);pen('M-6 -4L4 -6L6 1L2 6L-5 4Z',v?light:shade,nib,1.3);line('#82919b',1.4,-5,-3,3,-4);c.restore()}
 c.translate(0,walk?-2.8*Math.abs(swing):idle*.8)
 if(i){
 c.save();c.translate(-8,-51);c.rotate(walk?.31+swing*.18:idle*.055)
 pen('M-7 -4L18 1L24 27L13 22L1 32L-23 36Q-12 20 -7 -4Z',coat,nib,2)
 wash('M-8 0L-8 23L-21 34L-4 29L6 13L7 28L20 21L11 1Z',shade)
 stroke('M-9 4L-13 21L-22 34L-6 28',ice,1.3);c.restore()}
 line(nib,v?21:12,12,-73,20,-55,19+swing*10,-43)
 line(coat,v?17:8,12,-73,20,-55,19+swing*10,-43)
 line(shade,4,18,-57,22,-59)
 if(i){oval(19+swing*10,-42,5,6,nib);line(light,1.3,17+swing*10,-43,21+swing*10,-44)}
 pen(v?'M-23 -74Q-10 -86 14 -81L23 -71L18 -53L19 -40L0 -36L-18 -41L-17 -54Z':'M-18 -74Q-12 -83 10 -81L19 -71L11 -53L14 -39L3 -36L-14 -40L-11 -53Z',coat,nib,2.4)
 wash('M-13 -73L1 -58L13 -56L12 -49L-12 -52L-15 -39L0 -37L-9 -58Z',shade)
 stroke('M14 -72L9 -56L11 -48M-15 -75L-2 -79',light,3)
 line(nib,7,-13,-48,14,-46);rect(6,-50,7,5,'#a1a1a0')
 if(v){
 pen('M-20 -75L-8 -82L14 -81Q23 -78 22 -67L16 -58L2 -56L-15 -61Z',light,nib,2)
 wash('M-14 -71L4 -65L18 -70L14 -60L2 -58L-12 -62Z','#425271')
 stroke('M-15 -73L1 -69L16 -74',rim,1.5)
 line(nib,4,-9,-66,14,-65);rect(6,-66,7,2,red)
 for(let j=0;j<3;j++)rect(-13+j*6,-54,5,8,navy)}
 else{
 stroke('M-3 -57L8 -54L4 -54M3 -68L3 -60M14 -63L9 -59',shade,1.5)
 line(nib,6,9,-78,-13,-48);line('#bc7042',3,9,-78,-13,-48)
 c.save();if(i)c.translate(-5,3);pen('M-27 -52L-9 -50L-8 -35L-26 -34Z','#844026',nib,2)
 stroke('M-25 -50L-11 -48L-11 -45L-25 -44',gold,1.6);rect(-20,-46,4,5,ink);c.restore()}
 miniature(role)
 pen('M-18 -88Q-10 -81 6 -80L16 -83L11 -74L3 -71L-14 -77Z',i?'#138488':v?shade:'#a32628',nib,1.8)
 stroke('M-16 -86Q-4 -80 2 -80',rim,1.8)
 if(i){
 c.save();c.translate(-13,-80);c.rotate(walk?.24+swing*.21:idle*.12)
 pen('M1 -3Q-9 -6 -16 2L-30 3L-23 6L-28 10L-15 9L0 3Z','#168d94',nib,1.3)
 stroke('M-2 -2L-14 3L-26 4',ice,1.4);c.restore()}
 if(v){
 c.save();c.translate(6,-53);c.rotate(.22)
 pen('M-22 -8H-9L-6 -12H7L9 -9H22V-6H34V-2H18L10 0L9 8H3L1 0H-5L-9 6H-14L-12 -3H-21Z','#202635',nib,2)
 line('#8696a1',2,-18,-7,18,-7);rect(4,-6,9,2,red);rect(29,-7,5,6,nib);c.restore()
 oval(21,-49,5,5,nib)}
 let wrist=i?-9-swing*14:1,wy=i?-42:-54
 line(nib,v?21:12,-14,-70,v?-22:-18,-56,wrist,wy);line(coat,v?17:8,-14,-70,v?-22:-18,-56,wrist,wy)
 line(light,3,-22,-57,wrist-3,wy)
 c.save();c.translate(wrist,wy);c.rotate(i?-.25:1.35)
 pen('M-5 -6L4 -6L6 -1L4 5L-3 6L-6 2Z','#222738',nib,1.5)
 stroke('M-4 -4L3 -4M-4 -1L-3 3M0 -1L0 3M3 -1L3 2','#687286',1.1)
 c.restore()
 stroke('M-21 -61L-15 -59M-22 -57L-17 -56',shade,1.5)
 if(v){stroke('M-8 -70L5 -73L12 -71','#b0c8ce',1.6);rect(6,-69,5,1.5,red)}
 if(i){stroke('M-16 -57L-9 -58M13 -53L17 -57',rim,1.3);rect(3,-49,3,2,ice)}
 c.save();if(v){c.translate(-19,-71);c.scale(1.5,1.28);c.translate(15,70)}
 pen('M-23 -65Q-23 -80 -12 -78L-6 -74L-8 -65L-18 -62Z',light,nib,2)
 stroke('M-22 -68Q-21 -78 -12 -77',rim,2)
 rect(-18,-72,8,5,shade);rect(-17,-71,5,1.6,v?red:rim);c.restore()
 if(v){line('#617288',1.5,10,-55,18,-53);rect(21,-53,4,2,red)}
 if(i)glow(3,-94,4,'#43ffff30')
 c.restore()
}
