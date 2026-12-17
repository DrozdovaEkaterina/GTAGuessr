'use strict';
const $=id=>document.getElementById(id);
function cover(){
 const c=$('sunset'),w=c.width=Math.round(innerWidth*1.5),h=c.height=Math.round(innerHeight*1.5),g=c.getContext('2d'),X=w*.74,Y=h*.44,R=Math.min(w*.26,h*.27);
 let seed=63;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 const sky=g.createLinearGradient(0,0,0,h);
 ['#352258','#ac5488','#ff866e','#ffbc78','#b55068','#291b42','#111021'].forEach((x,i)=>sky.addColorStop(i/6,x));g.fillStyle=sky;g.fillRect(0,0,w,h);
 g.save();g.beginPath();g.arc(X,Y,R,0,7);g.clip();g.fillStyle='#ffe7a3';g.fillRect(X-R,Y-R,2*R,R);for(let i=0;i<13;i++)g.fillRect(X-R,Y+i*R/13,R*2,R/13*(1-i/15));g.restore();
 for(let j=0;j<3;j++){g.fillStyle=['#b25e75','#623a64','#362547'][j];g.beginPath();g.moveTo(0,h);for(let i=0;i<75;i++)g.lineTo(w*i/74,h*(.54+j*.067+.033*Math.sin(i/5+j)+.018*rand()));g.lineTo(w,h);g.fill()}
 for(let i=0;i<110;i++){const x=rand()*w,b=(.012+.033*rand())*w,y=h*(.73-rand()*.27*Math.exp(-Math.pow((x/w-.59)*6,2)));g.fillStyle=rand()<.4?'#211b36':'#2c2040';g.fillRect(x,y,b,h-y);g.fillRect(x+b*.24,y-8,b*.5,9);g.fillStyle='#ffb68799';for(let u=x+4;u<x+b-2;u+=8)for(let v=y+8;v<h*.8;v+=11)if(rand()<.22)g.fillRect(u,v,4,3)}
 g.fillStyle='#171528';g.fillRect(0,h*.79,w,h*.21);
 function palm(x,y,s,k){g.save();g.translate(x,y);g.scale(s*k,s);g.fillStyle='#181327';g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(22,130,18,550);g.lineTo(47,550);g.quadraticCurveTo(31,110,7,0);g.fill();
 for(let i=0;i<14;i++){g.save();g.rotate(i*.45);g.scale(.6+rand()*.64,.8);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(82,-49,153,31);for(let d=150;d>0;d-=5){let y=d*d*.004-d*.4;g.lineTo(d,y+rand()*25);g.lineTo(d-4,y-7)}g.fill();g.restore()}g.restore()}
 palm(w*.94,h*.19,h/570,1);palm(w*.83,h*.53,h/900,-1);palm(w*.51,h*.35,h/710,-1);palm(w*.08,h*.22,h/620,1);
}
cover();window.addEventListener('resize',cover);
const A='T53s1QppTa0';
const locations=[
 ['Via Rodeo',40,64,'YiPSAqTbI2o',25,50,75],
 ['Santa Maria Pier',20,85,'90FXTLIv5jc',25,50,75],
 ['Pershing Square',55,72,'vMhGaEHZAnY',25,50,75],
 ['The Strip',77,24,'yEEOL4h0s-Y',25,50,75],
 ['Old Venturas Strip',80,15,'mkg6E9LaGUk',25,50,75],
 ['Walk of Fame',46,57,'dHiojwZw81A',25,50,75],
 ['Chumash',14,48,A,5870],
 ['Del Perro Beach',20,72,A,5540],
 ['Vespucci Canals',29,76,A,4090,4430],
 ['South Los Santos',55,83,A,11850,12300,12740],
 ['Rockford Hills',35,58,A,2780,3200],
 ['Sandy Shores',57,32,A,1670,2000,2400],
 ['Grapeseed',60,20,A,7900],
 ['Mirror Park',71,64,A,7200],
 ['Vinewood Boulevard',56,56,A,6500],
 ['Downtown',49,68,A,9490,9820],
 ['Paleto Bay',35,12,A,6090],
 ['Vespucci Beach',23,79,A,250,660],
 ['Little Seoul',38,71,A,10820],
 ['Alamo Sea',45,26,A,8410],
 ['Raton Canyon',22,24,A,8730],
 ['Vinewood Hills',55,49,A,74],
 ['Galileo Observatory',42,46,A,6970],
 ['Kortz Center',26,53,A,3720],
 ['West Vinewood',49,61,A,10090],
 ['Puerto Del Sol',34,84,A,11160],
 ['Del Perro',27,67,A,5010],
 ['Mount Chiliad',43,18,A,9325],
 ['Lake Vinewood Estates',61,46,A,7730],
 ['Chumash Beach Resort',12,40,A,1300]
];
const all=locations.flatMap((p,id)=>p.slice(4).map(time=>({id,time,video:p[3]})));
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function deck(n){const buckets=locations.map((_,id)=>shuffle(all.filter(v=>v.id===id))),order=[];
 while(buckets.some(b=>b.length)){let sa=shuffle(buckets.slice(0,6).filter(b=>b.length)),v=shuffle(buckets.slice(6).filter(b=>b.length));while(sa.length||v.length){if(v.length)order.push(v.pop().pop());if(sa.length)order.push(sa.pop().pop())}}
 return order.slice(0,n)}
const map=$('map'),g=map.getContext('2d');
let session=[],i=0,total=0,pin=null,revealed=false,player,ready=false,timer,active=false,paused=true,wasPlaying=false,skipped=0;
function draw(){
 g.setTransform(12,0,0,9.6,0,0);g.fillStyle='#183048';g.fillRect(0,0,100,100);
 const line=(pts,color,width)=>{g.beginPath();pts.forEach(([x,y])=>g.lineTo(x,y));g.lineWidth=width;g.strokeStyle=color;g.stroke()};
 const coast=[[8,38],[16,29],[14,21],[26,11],[49,9],[54,13],[71,5],[91,9],[95,31],[86,43],[89,57],[85,80],[72,94],[42,96],[33,88],[18,89],[15,78],[18,66],[10,54],[8,38]];
 line(coast,'#83b7b0',.4);g.fillStyle='#374f52';g.fill();g.save();g.clip();
 for(let j=0;j<100;j+=3){line([[j,50],[j-6,100]],'#496263',.23);line([[0,j+50],[100,j+43]],'#496263',.23)}
 g.fillStyle='#203b51';g.beginPath();g.ellipse(47,25,10,5,-.18,0,7);g.fill();
 for(const route of [[[14,48],[22,24],[40,15],[60,20],[77,24],[80,15]],[[14,48],[20,72],[20,85],[29,76],[38,71],[49,68],[62,73],[71,64],[77,24]],[[20,72],[35,58],[46,57],[56,56],[71,64]],[[57,32],[56,56],[55,83],[29,76]],[[60,20],[57,32],[22,35],[14,48]],[[40,64],[55,72],[55,83]]]){line(route,'#27343e',1.4);line(route,'#ab9e85',.53)}
 g.restore();g.setTransform(1,0,0,1,0,0);g.textAlign='center';g.font='bold 28px Arial';g.fillStyle='#e6dfc9';
 for(const [s,x,y] of [['LAS VENTURAS',77,35],['BLAINE COUNTY',43,41],['LOS SANTOS',55,93],['N ↑',94,7]])g.fillText(s,x*12,y*9.6);
 function dot(x,y,col,r){g.beginPath();g.arc(x*12,y*9.6,r,0,7);g.fillStyle=col;g.fill();g.strokeStyle='#152137';g.lineWidth=4;g.stroke()}
 for(const p of locations)dot(p[1],p[2],'#eeeacd',10);
 if(revealed){let a=locations[session[i].id];g.setLineDash([10,9]);line([[pin.x*12,pin.y*9.6],[a[1]*12,a[2]*9.6]],'#ffeace',4);g.setLineDash([]);dot(a[1],a[2],'#78ffc6',22)}
 if(pin)dot(pin.x,pin.y,'#ff9068',15)
}
map.onclick=e=>{if(revealed)return;const r=map.getBoundingClientRect();pin={x:(e.clientX-r.left)*100/r.width,y:(e.clientY-r.top)*100/r.height};$('confirm').disabled=false;draw()};
function say(s){$('msg').textContent=s}
function fail(){clearTimeout(timer);say('Если плеер недоступен, открой видео по ссылке или пропусти маршрут.')}
function state(e){if(!active)return;paused=e.data!==1;$('pause').textContent=paused?'Смотреть':'Пауза';if(e.data===1){clearTimeout(timer);say('');if($('atlas').open)player.pauseVideo()}if(e.data===0)say('Конец отрезка. Вернись к началу или отметь место.')}
function run(){if(!ready||!active)return;const p=session[i];player.loadVideoById({videoId:p.video,startSeconds:p.time,endSeconds:p.time+55})}
window.onYouTubeIframeAPIReady=()=>{if(active)mount()};
function mount(){if(player){run();return}
 const p=session[i];player=new YT.Player('player',{width:'100%',height:'100%',videoId:p.video,playerVars:{playsinline:1,rel:0,origin:location.origin,start:p.time,end:p.time+55},events:{onReady:()=>{ready=true;player.mute();run()},onStateChange:state,onError:fail,onAutoplayBlocked:()=>say('Нажми ▶ в плеере, чтобы начать прогулку.')}})}
function next(){
 clearTimeout(timer);pin=null;revealed=false;wasPlaying=false;
 if(i>=session.length){finish(true);return}
 const p=session[i];$('round').textContent='Раунд '+(i+1)+' / '+session.length;$('score').textContent=total.toLocaleString('ru-RU')+' очк.';
 $('source').href='https://www.youtube.com/watch?v='+p.video+'&t='+p.time+'s';
 $('answer').textContent='Отметь район на схеме. Светлые точки показывают возможные места.';$('confirm').textContent='Подтвердить';$('confirm').disabled=true;
 say('Загрузка прогулки…');timer=setTimeout(fail,12500);
 if(window.YT?.Player)mount();else if(!$('api')){const t=document.createElement('script');t.id='api';t.src='https://www.youtube.com/iframe_api';t.onerror=()=>{t.remove();fail()};document.head.append(t)}
}
$('start').onclick=()=>{session=deck(+$('count').value);active=true;i=total=skipped=0;$('home').hidden=true;$('play').hidden=false;next()};
function finish(report){clearTimeout(timer);active=false;if(ready)player.stopVideo();$('home').hidden=false;$('play').hidden=true;cover();$('headline').textContent=report?'Итог поездки':'Узнаешь эти улицы?';$('description').textContent=report?total.toLocaleString('ru-RU')+' из '+(session.length*5000).toLocaleString('ru-RU')+' очков. Пропущено маршрутов – '+skipped+'.':'Смотри прогулки от первого лица и отмечай места на общей схеме. Чем ближе метка, тем больше очков.';$('start').textContent=report?'Ещё раз →':'Играть →'}
$('exit').onclick=()=>finish(false);
$('skip').onclick=()=>{i++;skipped++;next()};
$('pause').onclick=()=>{if(ready)paused?player.playVideo():player.pauseVideo();else fail()};
function seek(d){if(!ready)return;const p=session[i],t=Math.max(p.time,Math.min(p.time+54,player.getCurrentTime()+d));player.seekTo(t,true)}
$('back').onclick=()=>seek(-10);$('forward').onclick=()=>seek(10);$('reset').onclick=run;
setInterval(()=>{if(active&&ready&&!paused&&player.getCurrentTime()>=session[i].time+55){player.pauseVideo();say('Отметь место или вернись к началу.')}},350);
$('open').onclick=()=>{wasPlaying=ready&&!paused;if(ready)player.pauseVideo();$('atlas').showModal();draw()};
$('close').onclick=()=>$('atlas').close();
$('atlas').onclose=()=>{if(ready&&wasPlaying&&!revealed&&active)player.playVideo()};
$('confirm').onclick=()=>{if(revealed){wasPlaying=false;$('atlas').close();i++;next();return}if(!pin)return;
 const p=session[i],a=locations[p.id],dist=Math.hypot(pin.x-a[1],(pin.y-a[2])*.8),points=Math.round(5000*Math.exp(-Math.max(0,dist-2.2)/12));total+=points;revealed=true;draw();
 $('score').textContent=total.toLocaleString('ru-RU')+' очк.';$('answer').textContent=a[0]+' · '+(p.id<6?'San Andreas':'GTA V')+' · +'+points+' очк. Зелёная точка – район прогулки, оранжевая – твой ответ.';$('confirm').textContent=i+1===session.length?'Результат':'Дальше →'};
