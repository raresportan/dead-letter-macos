function check(ok,msg){if(!ok){window.stats=msg;throw Error(msg)}}
function visit(k){
 mx=point(k)[0];my=point(k)[1]
 check(hit()===k,'marker '+k)
 go(sites[k],k)
 for(let i=0;i<200;i++)step(.05)
 check(dialog&&dist(p,sites[k])===1,'travel '+k)
}
function choose(n){dialog.options[n][1]()}
mute=true
for(let k of ['clerk','terminal','vent']){
 reset();check(!find(sites.relay,true),'sealed')
 visit(k)
 if(k==='clerk'){choose(1);visit('guard');choose(0);choose(0)}
 if(k==='terminal'){choose(0);choose(0);choose(2)}
 if(k==='vent')choose(0)
 check(flags.route,'unlock')
 visit('relay')
 check(dialog.options.length===(k==='vent'?3:4),'cost')
 choose(k==='clerk'?2:k==='terminal'?1:0)
 check(flags.done,'ending')
 choose(0)
}
reset();mx=my=-1
draw(0)
window.stats='3 routes passed'
mute=false
for(let k of Object.keys(sites)){
 reset();let [x,y]=point(k);mx=x;my=y-27;check(hit()===k,'label '+k)
}
reset();mx=my=-1
draw(0)
window.stats='3 routes, 3 endings and all labels passed'
mute=true
for(let n=0;n<3;n++){
 reset();end(n);choose(0)
 check(chapter===2,'transition')
 visit('core');choose(1)
 for(let key of [['west','east','south'],['west'],['west','south']][n]){visit(key);choose(0)}
 check(flags.power===7,'pressure')
 visit('core');check(dialog.options.length===3,'witness gate');choose(2)
 visit('clerk');choose(0);choose(0)
 visit('guard');choose(0);choose(0)
 visit('core');check(dialog.options.length===4,'seal')
 choose(n);check(flags.done,'archive ending')
 choose(0);check(flags.power===initial[n]&&!flags.vow,'restart')
}
reset();mute=false;mx=my=-1;draw(0)
window.stats='Both chapters, 3 entries, 3 finales passed'
mute=true
for(let n=0;n<3;n++){
 brief();choose(1);choose(n)
 check(chapter===2&&flags.power===initial[n],'chapter select')
 archiveNotes();choose(2)
}
mute=false;mx=my=-1
window.stats='Both chapters, 3 entries, 3 finales and chapter select passed'
