'use strict';
const SIZE=800, STEP=100, ROAD=23, roadPoints=Array.from({length:8},(_,i)=>45+i*100);
const districts=[
 {name:'SUNSET BAY',color:'#e8c8a0',palette:['#f9c0a0','#f8e9c9','#e79da0','#a8e0db'],height:12},
 {name:'PALM HEIGHTS',color:'#ecc7c8',palette:['#f8a1a7','#ffedce','#c9e4dc','#e2c0aa'],height:17},
 {name:'DOWNTOWN',color:'#bdced7',palette:['#93c5d2','#a6b5cb','#e9bfa6','#e6dfd3'],height:48},
 {name:'RED MESA',color:'#cba387',palette:['#d99765','#d2a081','#edd3a5','#c5876a'],height:10},
 {name:'OCEAN DRIVE',color:'#b1dcdc',palette:['#69d1c9','#ffd2df','#f2e3b1','#faf5dc'],height:22},
 {name:'NEON STRIP',color:'#d8aeca',palette:['#dc76ac','#fcb279','#797dbd','#f1d8e0'],height:25},
 {name:'SOUTH DOCKS',color:'#b1b9b9',palette:['#9a9ea2','#6f9eac','#b1c3c0','#e1b590'],height:12},
 {name:'AIRFIELD',color:'#c9c8a4',palette:['#c0c0ac','#e8d4b6','#aaa99b','#aeb9a3'],height:9}
];
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
const random=rng(22807), blocks=[], buildings=[], signs=[], spawns=[], verts=[];
const district=(x,z)=>districts[Math.min(3,Math.max(0,Math.floor(x/200)))+4*Math.min(1,Math.max(0,Math.floor(z/400)))];
function rgb(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255)}
function tri(a,b,c,col,kind=0){for(const p of [a,b,c])verts.push(...p,...col,kind)}
function quad(a,b,c,d,color,kind=0){tri(a,b,c,color,kind);tri(a,c,d,color,kind)}
function tint(c,n){return c.map(x=>x*n)}
function plane(x,z,w,d,y,c){quad([x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d],rgb(c))}
function box(x,y,z,w,h,d,hex,kind=0){const c=rgb(hex),a=[x,y,z],b=[x+w,y,z],e=[x+w,y,z+d],f=[x,y,z+d],A=[x,y+h,z],B=[x+w,y+h,z],E=[x+w,y+h,z+d],F=[x,y+h,z+d];quad(A,F,E,B,tint(c,1.07));quad(a,A,B,b,tint(c,.85),kind);quad(b,B,E,e,tint(c,.70),kind);quad(e,E,F,f,tint(c,.96),kind);quad(f,F,A,a,tint(c,.78),kind)}
function palm(x,z,s=1){box(x-.23*s,0,z-.23*s,.46*s,6*s,.46*s,'#a47955');for(let i=0;i<7;i++){const a=i*Math.PI*2/7, h=6*s, p=[x,h,z], tip=[x+Math.cos(a)*3.9*s,h-1.1*s,z+Math.sin(a)*3.9*s], middle=[x+Math.cos(a)*1.8*s,h+.65*s,z+Math.sin(a)*1.8*s], l=[middle[0]-Math.sin(a)*.8*s,middle[1],middle[2]+Math.cos(a)*.8*s],r=[middle[0]+Math.sin(a)*.8*s,middle[1],middle[2]-Math.cos(a)*.8*s];tri(p,l,middle,rgb('#60a05c'));tri(p,middle,r,rgb('#3a8251'));tri(middle,l,tip,rgb('#58a866'));tri(middle,tip,r,rgb('#2d7352'))}}
function car(x,z,vertical,col){if(vertical){box(x-1.1,.2,z-2.1,2.2,1.1,4.2,col);box(x-.9,1.3,z-1.1,1.8,.65,2.2,'#46616f')}else{box(x-2.1,.2,z-1.1,4.2,1.1,2.2,col);box(x-1.1,1.3,z-.9,2.2,.65,1.8,'#46616f')}}
plane(-2500,-2500,5800,5800,-.38,'#2f9ba9');plane(0,0,SIZE,SIZE,-.2,'#c9b69e');plane(0,0,25,SIZE,-.12,'#f6d59a');
for(let i=0;i<8;i++){const p=roadPoints[i];plane(p-ROAD/2,0,ROAD,SIZE,.01,'#51515a');plane(0,p-ROAD/2,SIZE,ROAD,.02,'#51515a');for(let k=0;k<SIZE;k+=12){if(!roadPoints.some(r=>Math.abs(k-r)<15)){plane(p-.14,k,.28,5,.04,'#f7d76e');plane(k,p-.14,5,.28,.04,'#f7d76e')}}}
for(let iz=0;iz<7;iz++)for(let ix=0;ix<7;ix++){
 const x=roadPoints[ix]+ROAD/2,z=roadPoints[iz]+ROAD/2,w=STEP-ROAD,d=w,D=district(x+w/2,z+d/2);
 blocks.push({x,z,w,d,color:D.color});box(x,0,z,w,.19,d,'#ddd3bd');
 const special=(ix===0&&iz===1)||(ix===1&&iz===3)||(ix===4&&iz===1)||(ix===5&&iz===5)||(ix===6&&iz===5);
 if(special){const park=ix<2;plane(x+3,z+3,w-6,d-6,.23,park?'#78ad77':'#bdb6ac');if(park){plane(x+w/2-2,z+5,4,d-10,.25,'#f6e7c8');plane(x+5,z+d/2-2,w-10,4,.25,'#f6e7c8');box(x+w/2-7,.3,z+d/2-7,14,.8,14,'#e4d8bc');box(x+w/2-5,1.1,z+d/2-5,10,.25,10,'#60c1d4');for(let i=0;i<6;i++)palm(x+8+i*11,z+10,1.2)}else {box(x+12,.2,z+12,w-24,9,d-24,D.palette[0],1);buildings.push({x:x+12,z:z+12,w:w-24,d:d-24});} }else{
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){let bx=x+5+a*37,bz=z+5+b*37,bw=23+random()*7,bd=23+random()*7,h=D.height*(.55+random()*.9),col=D.palette[Math.floor(random()*D.palette.length)];
 if(ix===6&&iz>=4){h=5+random()*5;bw=30;bd=30}
 box(bx,.2,bz,bw,h,bd,col,1);box(bx-0.5,h+.2,bz-.5,bw+1,.45,bd+1,'#e8d7bc');if(h>32)box(bx+bw*.34,h+.65,bz+bd*.34,bw*.32,4,bd*.32,'#a2b1ba',1);buildings.push({x:bx,z:bz,w:bw,d:bd});if((a+b)%2===0){box(bx+1,.2,bz-1,Math.min(bw-2,19),2.7,1,'#436c78',2);box(bx+1,3,bz-2,Math.min(bw-2,19),.36,3,D.palette[0])}
 }
 }for(let p=0;p<3;p++){palm(x+3,z+12+p*25,.85);palm(x+w-3,z+12+p*25,.9)} 
 if(random()<.7)car(roadPoints[ix]+6,z+25,true,['#e96582','#f2cf55','#65d1ce','#ece8da'][Math.floor(random()*4)]);if(random()<.8)car(x+50,roadPoints[iz]+6,false,'#df9363');
}
for(let i=0;i<8;i++){for(let j=0;j<8;j++){const x=roadPoints[i],z=roadPoints[j];spawns.push({x:x+4,z:z+28,yaw:(i+j)%2?Math.PI:0});signs.push({x:x+10,z:z+10,y:5,name:district(x,z).name});box(x+10,0,z+10,.25,5,.25,'#697d81')}}
for(let i=0;i<14;i++){palm(18,28+i*56,1.35)}
for(let i=0;i<10;i++){box(10,.08,30+i*70,15,.2,5,'#eacb9e')}
const cv=document.getElementById('world'), gl=cv.getContext('webgl',{antialias:true,alpha:true});
let camera={x:245,z:271,yaw:0,pitch:0}, keys={}, active=false;
if(gl){
const vs=`attribute vec3 aPos; attribute vec3 aColor;attribute float aKind; uniform vec2 uCam; uniform vec2 uRot; uniform float uAspect;varying vec3 vPos;varying vec3 vColor;varying float vKind;varying float vDist;void main(){vec3 q=aPos-vec3(uCam.x,2.4,uCam.y);float sn=sin(uRot.x), cs=cos(uRot.x);float xx=q.x*cs-q.z*sn;float zz=q.x*sn+q.z*cs;float yy=q.y*cos(uRot.y)-zz*sin(uRot.y);zz=q.y*sin(uRot.y)+zz*cos(uRot.y);gl_Position=vec4(xx*1.3/uAspect,yy*1.3,zz-0.35,zz);vPos=aPos;vColor=aColor;vKind=aKind;vDist=length(q);}`;
const fs=`precision mediump float;varying vec3 vPos;varying vec3 vColor;varying float vKind;varying float vDist;void main(){vec3 c=vColor;if(vKind>0.5&&vKind<1.5){float a=max(abs(fract(vPos.x/4.)-.5),abs(fract(vPos.z/4.)-.5));float b=fract(vPos.y/3.5);float gx=fract((vPos.x+vPos.z)/4.);if(b>.28&&b<.79&&gx>.16&&gx<.83){c=mix(c,vec3(.15,.31,.38),.84);if(gx<.28)c=mix(c,vec3(.65,.82,.83),.35);}else if(b<.07)c*=.86;}float fog=clamp((vDist-100.)/650.,0.,.88);c=mix(c,vec3(.86,.80,.69),fog);gl_FragColor=vec4(c,1.);}`;
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);for(const [name,n,offset] of [['aPos',3,0],['aColor',3,12],['aKind',1,24]]){const loc=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,28,offset)}gl.enable(gl.DEPTH_TEST);gl.clearColor(.44,.76,.82,0);const camLoc=gl.getUniformLocation(prog,'uCam'),rotLoc=gl.getUniformLocation(prog,'uRot'),aspLoc=gl.getUniformLocation(prog,'uAspect');
const signLayer=document.querySelector('#signs');for(const s of signs){s.el=document.createElement('span');s.el.className='world-sign';s.el.textContent=s.name;signLayer.append(s.el)}
function canMove(x,z){return x>6&&z>6&&x<SIZE-6&&z<SIZE-6&&!buildings.some(b=>x>b.x-1&&x<b.x+b.w+1&&z>b.z-1&&z<b.z+b.d+1)}
function move(dx,dz){if(canMove(camera.x+dx,camera.z))camera.x+=dx;if(canMove(camera.x,camera.z+dz))camera.z+=dz}
let last=performance.now();function render(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(active){let f=(keys.forward?1:0)-(keys.back?1:0),r=(keys.right?1:0)-(keys.left?1:0);if(f||r){let speed=dt*15/Math.hypot(f,r);move((Math.sin(camera.yaw)*f+Math.cos(camera.yaw)*r)*speed,(Math.cos(camera.yaw)*f-Math.sin(camera.yaw)*r)*speed)}}else if(!document.querySelector('#menu').hidden){camera.yaw+=dt*.035}
const w=Math.round(cv.clientWidth*Math.min(devicePixelRatio,1.7)),h=Math.round(cv.clientHeight*Math.min(devicePixelRatio,1.7));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(camLoc,camera.x,camera.z);gl.uniform2f(rotLoc,camera.yaw,camera.pitch);gl.uniform1f(aspLoc,w/h);gl.drawArrays(gl.TRIANGLES,0,verts.length/7);for(const s of signs){const dx=s.x-camera.x,dz=s.z-camera.z,xx=dx*Math.cos(camera.yaw)-dz*Math.sin(camera.yaw),zz0=dx*Math.sin(camera.yaw)+dz*Math.cos(camera.yaw),yy=(s.y-2.4)*Math.cos(camera.pitch)-zz0*Math.sin(camera.pitch),zz=(s.y-2.4)*Math.sin(camera.pitch)+zz0*Math.cos(camera.pitch);const visible=active&&zz>3&&zz<60&&Math.abs(xx/zz)<w/h*.8;s.el.hidden=!visible;if(visible){s.el.style.left=(50+xx*65/zz/(w/h))+'%';s.el.style.top=(50-yy*65/zz)+'%';s.el.style.fontSize=Math.max(6,Math.min(24,160/zz))+'px'}}document.getElementById('compass').textContent=['S','SE','E','NE','N','NW','W','SW'][((Math.round(camera.yaw/(Math.PI/4))%8)+8)%8];requestAnimationFrame(render)}requestAnimationFrame(render)
}else{document.body.classList.add('no-webgl')}
