/* ProKuiz Kembara: enjin pengembaraan RPG retro untuk belajar.
   Dunia dijana daripada tema; setiap game (games.js) beri cerita, watak penjaga dan bank soalan.
   Pemain berjalan (joystick/anak panah), bercakap dengan penjaga (A), jawab soalan untuk buka pintu. */
(function(){
'use strict';
const W=256,H=192,T=16,VW=W/T,VH=H/T;            // skrin logik 16x12 petak
const ROOM_W=15,ROOM_H=11;                         // setiap bilik (termasuk dinding kiri)
const $=id=>document.getElementById(id);
const L=(()=>{try{return localStorage.getItem('pk_lang')||'ms'}catch(e){return'ms'}})(),tr=(m,e)=>L==='en'?e:m;

/* ---------- warna tema ---------- */
const THEMES={
 forest:{ground:['#5fb24a','#4fa13d','#6cc255'],path:['#d8b878','#c9a764'],wall:'tree',deco:['tree','bush','flower','rock'],sky:'#2c6b2f',gate:'#8b5a2b'},
 beach:{ground:['#f1dc9a','#e6cd84','#f7e6b0'],path:['#e9d08a','#dcc07a'],wall:'water',deco:['palm','shell','rock','flower'],sky:'#3aa0d8',gate:'#a0522d'},
 village:{ground:['#7cc463','#6db554','#88cf6f'],path:['#c8a46b','#b8945b'],wall:'fence',deco:['house','tree','flower','well'],sky:'#3c8a3a',gate:'#7a4a22'},
 castle:{ground:['#9a9aa8','#8a8a98','#a6a6b4'],path:['#b9b0a0','#aaa190'],wall:'brick',deco:['pillar','torch','banner','rock'],sky:'#3a3550',gate:'#5a3a1a'},
 cave:{ground:['#6b5848','#5c4a3c','#776352'],path:['#8a7360','#7c6654'],wall:'cavewall',deco:['crystal','rock','mushroom','rock'],sky:'#241a14',gate:'#3a2a1a'},
 space:{ground:['#3b4660','#33405a','#44506c'],path:['#55607a','#4c5670'],wall:'metal',deco:['console','light','crate','plant'],sky:'#0b0f22',gate:'#2a3a6a'},
 desert:{ground:['#e8c27a','#ddb66c','#f0cd88'],path:['#d6ad66','#c99f58'],wall:'cliff',deco:['cactus','rock','skull','pot'],sky:'#d08a3a',gate:'#8a5a2a'},
 snow:{ground:['#eef4fb','#dde8f4','#f8fbff'],path:['#cfdcea','#c2d1e2'],wall:'ice',deco:['pine','snowman','rock','ice'],sky:'#9cc3e6',gate:'#6a8aa8'},
 city:{ground:['#8d949e','#7f8690','#99a0aa'],path:['#5a6068','#50565e'],wall:'building',deco:['lamp','bench','tree','car'],sky:'#3a4a5a',gate:'#4a4a6a'},
 melaka:{ground:['#7cc463','#6db554','#88cf6f'],path:['#d9c08c','#ccb07a'],wall:'fort',deco:['house','palm','cannon','flower'],sky:'#3c8a3a',gate:'#8a2a1a'},
 school:{ground:['#e0c896','#d4ba86','#e8d2a4'],path:['#c9b07c','#bca270'],wall:'schoolwall',deco:['desk','board','book','plant'],sky:'#6a4a2a',gate:'#5a7a3a'},
 ocean:{ground:['#2d7fb8','#2873aa','#3389c4'],path:['#e3d08c','#d6c27c'],wall:'coral',deco:['coral','seaweed','shell','rock'],sky:'#0a3a6a',gate:'#c0703a'}
};

/* ---------- lukisan petak piksel (prosedural) ---------- */
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function px(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function speckle(c,cols,seed,n){const r=rng(seed);for(let i=0;i<n;i++)px(c,(r()*16)|0,(r()*16)|0,1,1,cols[(r()*cols.length)|0])}
function makeTile(kind,th,seed){
  const cv=document.createElement('canvas');cv.width=cv.height=T;const c=cv.getContext('2d');const g=th.ground;
  const base=()=>{px(c,0,0,16,16,g[0]);speckle(c,[g[1],g[2]],seed,22)};
  switch(kind){
   case'ground':base();break;
   case'path':px(c,0,0,16,16,th.path[0]);speckle(c,[th.path[1]],seed,18);break;
   case'tree':base();px(c,7,10,3,6,'#6b4423');c.fillStyle='#2f7d32';c.beginPath();c.arc(8,7,7,0,7);c.fill();c.fillStyle='#3f9a3f';c.beginPath();c.arc(6,5,4,0,7);c.fill();px(c,4,3,2,2,'#62c062');break;
   case'pine':base();px(c,7,12,2,4,'#6b4423');c.fillStyle='#2e6b45';c.beginPath();c.moveTo(8,0);c.lineTo(15,13);c.lineTo(1,13);c.fill();c.fillStyle='#fff';px(c,6,3,4,1,'#fff');px(c,4,8,3,1,'#fff');break;
   case'palm':base();px(c,7,6,2,10,'#8b5a2b');c.fillStyle='#2f9a3f';[[-6,-2],[6,-2],[-5,2],[5,2],[0,-5]].forEach(([dx,dy])=>{c.beginPath();c.ellipse(8+dx/1.4,5+dy/1.6,5,2,Math.atan2(dy,dx),0,7);c.fill()});px(c,7,5,2,2,'#7a4a1a');break;
   case'bush':base();c.fillStyle='#2f8a3a';c.beginPath();c.arc(8,10,6,0,7);c.fill();px(c,5,7,2,2,'#5ccf5c');px(c,10,9,2,2,'#e04a5a');break;
   case'flower':base();[[4,5,'#ff5a7a'],[11,4,'#ffd24a'],[7,11,'#7a8aff'],[12,12,'#ff8ad8']].forEach(([x,y,col])=>{px(c,x,y,3,3,col);px(c,x+1,y+1,1,1,'#fff6a0')});break;
   case'rock':base();c.fillStyle='#8a8a92';c.beginPath();c.ellipse(8,10,6,4.5,0,0,7);c.fill();px(c,5,7,4,2,'#b4b4bc');break;
   case'shell':base();c.fillStyle='#ffb0a0';c.beginPath();c.arc(8,10,4,Math.PI,0);c.fill();px(c,4,10,9,2,'#f08a7a');break;
   case'water':{px(c,0,0,16,16,'#2d7fd0');const r=rng(seed);for(let i=0;i<4;i++){const y=(r()*14)|0,x=(r()*10)|0;px(c,x,y,5,1,'#7cc0ff')}break}
   case'fence':base();px(c,0,6,16,2,'#a06a32');px(c,0,11,16,2,'#a06a32');[1,7,13].forEach(x=>px(c,x,3,2,12,'#c88a48'));break;
   case'brick':px(c,0,0,16,16,'#6a6478');for(let y=0;y<16;y+=4){const o=(y/4)%2?4:0;for(let x=-4;x<16;x+=8)px(c,x+o,y,7,3,'#8a8498')}break;
   case'cavewall':px(c,0,0,16,16,'#3a2c22');speckle(c,['#4a3a2e','#2a1e16','#5a463a'],seed,60);break;
   case'metal':px(c,0,0,16,16,'#5a6a8a');px(c,0,0,16,1,'#8a9aba');px(c,0,15,16,1,'#3a4a6a');px(c,2,2,2,2,'#9aaaca');px(c,12,12,2,2,'#9aaaca');break;
   case'cliff':px(c,0,0,16,16,'#b0743a');speckle(c,['#9a6430','#c88a4a'],seed,50);px(c,0,12,16,4,'#8a5428');break;
   case'ice':px(c,0,0,16,16,'#a8d4f4');px(c,2,2,5,1,'#fff');px(c,9,8,4,1,'#fff');px(c,0,15,16,1,'#7aaad4');break;
   case'building':px(c,0,0,16,16,'#7a8494');for(let y=2;y<16;y+=5)for(let x=2;x<16;x+=5)px(c,x,y,3,3,'#ffe28a');break;
   case'fort':px(c,0,0,16,16,'#b8483a');for(let y=0;y<16;y+=4){const o=(y/4)%2?4:0;for(let x=-4;x<16;x+=8)px(c,x+o,y,7,3,'#d0604a')}px(c,0,0,16,2,'#e8e0d0');break;
   case'coral':px(c,0,0,16,16,'#1f5f94');c.fillStyle='#ff7a8a';[[3,15,2,9],[8,15,3,12],[13,15,2,8]].forEach(([x,y,w,h])=>c.fillRect(x,y-h,w,h));px(c,2,6,4,2,'#ff7a8a');px(c,7,3,5,2,'#ff9aaa');break;
   case'schoolwall':px(c,0,0,16,16,'#d9b46a');px(c,0,12,16,4,'#8a6a3a');px(c,3,3,10,6,'#a8d4f4');px(c,8,3,1,6,'#fff');break;
   case'house':base();px(c,2,7,12,9,'#e8d8b8');c.fillStyle='#c0402a';c.beginPath();c.moveTo(0,8);c.lineTo(8,1);c.lineTo(16,8);c.fill();px(c,7,11,3,5,'#7a4a22');px(c,3,9,3,3,'#8ac8f0');break;
   case'well':base();c.fillStyle='#9a9aa2';c.beginPath();c.arc(8,10,6,0,7);c.fill();c.fillStyle='#2d6fb0';c.beginPath();c.arc(8,10,4,0,7);c.fill();px(c,2,2,12,2,'#8b5a2b');px(c,2,2,2,8,'#8b5a2b');px(c,12,2,2,8,'#8b5a2b');break;
   case'pillar':base();px(c,4,1,8,15,'#d8d4cc');px(c,4,1,2,15,'#f0ece4');px(c,3,0,10,2,'#bcb8b0');px(c,3,14,10,2,'#bcb8b0');break;
   case'torch':base();px(c,7,7,2,8,'#6b4423');px(c,6,3,4,4,'#ff9a2a');px(c,7,2,2,2,'#ffe04a');break;
   case'banner':base();px(c,4,1,8,12,'#c03a4a');px(c,4,1,8,2,'#ffd24a');px(c,6,6,4,4,'#ffd24a');break;
   case'crystal':base();c.fillStyle='#7ae0ff';c.beginPath();c.moveTo(8,1);c.lineTo(12,9);c.lineTo(8,15);c.lineTo(4,9);c.fill();px(c,7,4,1,6,'#fff');break;
   case'mushroom':base();px(c,7,9,3,6,'#f0e8d8');c.fillStyle='#e04a4a';c.beginPath();c.arc(8,9,6,Math.PI,0);c.fill();px(c,5,5,2,2,'#fff');px(c,10,6,2,2,'#fff');break;
   case'console':base();px(c,2,4,12,10,'#2a3450');px(c,3,5,10,5,'#3ae0a0');px(c,4,11,2,2,'#ff5a5a');px(c,8,11,2,2,'#ffd24a');break;
   case'light':base();c.fillStyle='rgba(120,200,255,.5)';c.beginPath();c.arc(8,8,6,0,7);c.fill();px(c,6,6,4,4,'#bfe8ff');break;
   case'crate':base();px(c,2,3,12,12,'#a0703a');px(c,2,3,12,2,'#c08a4a');px(c,7,3,2,12,'#7a5028');break;
   case'plant':base();px(c,5,11,6,5,'#b0603a');c.fillStyle='#3aa04a';c.beginPath();c.arc(8,8,5,0,7);c.fill();break;
   case'cactus':base();px(c,6,3,4,13,'#3a9a4a');px(c,2,6,3,2,'#3a9a4a');px(c,2,4,2,4,'#3a9a4a');px(c,11,8,3,2,'#3a9a4a');px(c,12,5,2,4,'#3a9a4a');break;
   case'skull':base();c.fillStyle='#f4f0e4';c.beginPath();c.arc(8,9,4,0,7);c.fill();px(c,6,8,1,2,'#333');px(c,9,8,1,2,'#333');break;
   case'pot':base();c.fillStyle='#c0703a';c.beginPath();c.arc(8,10,5,0,7);c.fill();px(c,6,3,4,3,'#a05a2a');break;
   case'snowman':base();c.fillStyle='#fff';c.beginPath();c.arc(8,11,5,0,7);c.fill();c.beginPath();c.arc(8,5,3.5,0,7);c.fill();px(c,7,4,1,1,'#222');px(c,9,4,1,1,'#222');px(c,8,6,2,1,'#ff8a2a');break;
   case'lamp':base();px(c,7,3,2,13,'#3a3a44');px(c,5,1,6,3,'#ffe28a');break;
   case'bench':base();px(c,1,8,14,3,'#a0703a');px(c,2,11,2,4,'#555');px(c,12,11,2,4,'#555');break;
   case'car':base();px(c,1,7,14,6,'#e04a4a');px(c,4,4,8,4,'#e04a4a');px(c,5,5,6,2,'#a8d4f4');px(c,3,13,3,2,'#222');px(c,10,13,3,2,'#222');break;
   case'cannon':base();px(c,3,8,10,4,'#3a3a3a');px(c,11,7,4,6,'#2a2a2a');c.fillStyle='#6b4423';c.beginPath();c.arc(6,13,3,0,7);c.fill();break;
   case'desk':base();px(c,1,6,14,4,'#b07a3a');px(c,2,10,2,6,'#8a5a28');px(c,12,10,2,6,'#8a5a28');px(c,4,4,4,2,'#fff');break;
   case'board':base();px(c,0,2,16,10,'#2a5a3a');px(c,0,2,16,1,'#a0703a');px(c,3,5,6,1,'#fff');px(c,3,8,8,1,'#fff');break;
   case'book':base();px(c,3,6,10,8,'#3a6ad0');px(c,3,6,2,8,'#2a4aa0');px(c,6,8,5,1,'#fff');break;
   case'seaweed':base();px(c,5,4,2,12,'#2aa060');px(c,9,7,2,9,'#2aa060');px(c,4,6,1,2,'#2aa060');px(c,11,9,1,2,'#2aa060');break;
   default:base();
  }
  return cv;
}

/* ---------- sprite watak 16x16 (rentetan piksel + palet) ---------- */
const SPR={
 kid:["................","......aaaa......",".....aaaaaa.....","....aabbbbaa....","....bbcbbcbb....","....bbbbbbbb....",".....bbddbb.....","......bbbb......","....eeeeeeee....","...beeeeeeeeb...","...b.eeeeee.b...",".....eeeeee.....",".....ff..ff.....",".....ff..ff.....",".....gg..gg.....","................"],
 elder:["................","......hhhh......",".....hhhhhh.....",".....bbbbbb.....","....bbcbbcbb....","....bbbbbbbb....","....hbbddbbh....",".....hhhhhh.....","....eeeeeeee....","...beeeeeeeeb...","...beeeeeeeeb...","....eeeeeeee....","....eeeeeeee....",".....ee..ee.....",".....gg..gg.....","................"],
 teacher:["................",".....aaaaaa.....","....aaaaaaaa....","...aabbbbbbaa...","...abcbbbbcba...","...abbbbbbbba...","...aabbddbbaa...","....aabbbbaa....","....eeeeeeee....","...beeeeeeeeb...","...b.eeeeee.b...","....eeeeeeee....","....eeeeeeee....","....eeeeeeee....",".....gg..gg.....","................"],
 knight:["................","......hhhh......",".....hhhhhh.....",".....hcbbch.....",".....hbbbbh.....","......hhhh......","....hhhhhhhh....","...hheeeeeehh...","...h.eeeeee.h...","...h.eeeeee.h...",".....hhhhhh.....",".....hh..hh.....",".....hh..hh.....",".....hh..hh.....",".....gg..gg.....","................"],
 robot:["................","........h.......",".....hhhhhh.....","....hhhhhhhh....","....hcchhcch....","....hhhhhhhh....","....hheeeehh....",".....hhhhhh.....","...hheeeeeehh...","...h.eeeeee.h...","...h.eddddde.h..",".....eeeeee.....",".....hh..hh.....",".....hh..hh.....","....ggg..ggg....","................"],
 rabbit:["................","....hh....hh....","....hb....bh....","....hb....bh....","....hhhhhhhh....","...hhhhhhhhhh...","...hhchhhhchh...","...hhhhddhhhh...","....hhhhhhhh....","...hhhhhhhhhh...","...hhhbbbbhhh...","...hhhbbbbhhh...","....hhhhhhhh....","....hh....hh....","................","................"],
 cat:["................","...h........h...","...hh......hh...","...hhhhhhhhhh...","...hhchhhhchh...","...hhhhddhhhh...","....hhhhhhhh....",".....hhhhhh.....","....hhhhhhhh....","...hhhhhhhhhh..h","...hhhhhhhhhh.h.","...hhhhhhhhhhh..","....hh....hh....","....hh....hh....","................","................"],
 owl:["................","...h........h...","...hhhhhhhhhh...","..hhhhhhhhhhhh..","..hbbchhhhbbch..","..hbbbhhhhbbbh..","..hhhhhddhhhhh..","..hhhhhddhhhhh..","..hheeeeeeeehh..","..hheeeeeeeehh..","..hheeeeeeeehh..","...hhhhhhhhhh...","....dd....dd....","................","................","................"],
 monkey:["................",".....hhhhhh.....","....hhhhhhhh....","..bbhbbbbbbhbb..","..bbhbcbbcbhbb..","....hbbbbbbh....","....hhbddbhh....",".....hhhhhh.....","....hhhhhhhh....","...hhhhbbhhhh...","...h.hhbbhh.h...",".....hhhhhh..h..",".....hh..hh.h...",".....hh..hh.....",".....bb..bb.....","................"],
 astronaut:["................",".....hhhhhh.....","....hhhhhhhh....","...hhaaaaaahh...","...hhacbbcahh...","...hhabbbbahh...","...hhhaaaahhh...","....hhhhhhhh....","...hheeeeeehh...","..hh.eeeeee.hh..","..h..eeeeee..h..",".....hhhhhh.....",".....hh..hh.....",".....hh..hh.....","....ggg..ggg....","................"]
};
function makeSprite(name,pal,frame){
  const rows=SPR[name]||SPR.kid,cv=document.createElement('canvas');cv.width=cv.height=T;const c=cv.getContext('2d');
  rows.forEach((r,y)=>{for(let x=0;x<16;x++){const ch=r[x];if(ch==='.')continue;let yy=y;
    if(frame&&y>=12){ /* langkah: anjak kaki */ const left=x<8;if((frame===1&&left)||(frame===2&&!left))yy=y-1}
    c.fillStyle=pal[ch]||'#f0f';c.fillRect(x,yy,1,1)}});
  return cv;
}
const SKIN=['#f3c9a0','#e0ac80','#c98d62','#9a6440'];
function pal(o){return Object.assign({a:'#3a2a1a',b:SKIN[0],c:'#222',d:'#c0504a',e:'#3a7ad8',f:'#2a3a6a',g:'#3a2a1a',h:'#e8e8e8'},o||{})}

/* ---------- bunyi ---------- */
let AC=null,muted=false;try{muted=localStorage.getItem('pk_kb_mute')==='1'}catch(e){}
function beep(f,d,t,v){if(muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=t||'square';o.frequency.value=f;g.gain.value=v||.05;o.connect(g);g.connect(AC.destination);const n=AC.currentTime;g.gain.setValueAtTime(v||.05,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.start(n);o.stop(n+d)}catch(e){}}
const SFX={step:()=>beep(180,.03,'triangle',.02),talk:()=>beep(660,.03,'square',.02),ok:()=>{beep(660,.1);setTimeout(()=>beep(880,.1),90);setTimeout(()=>beep(1320,.18),180)},bad:()=>{beep(220,.18,'sawtooth',.05);setTimeout(()=>beep(160,.25,'sawtooth',.05),150)},open:()=>{beep(440,.08);setTimeout(()=>beep(554,.08),70);setTimeout(()=>beep(659,.14),140)},star:()=>{[988,1319,1568].forEach((f,i)=>setTimeout(()=>beep(f,.08,'square',.04),i*70))},sel:()=>beep(520,.03,'square',.02)};

/* ---------- penjanaan dunia ---------- */
function buildWorld(G){
  const th=THEMES[G.theme]||THEMES.forest,R=rng(G.seed||G.k.length*977);
  const nR=G.rooms||6,MW=nR*ROOM_W+1,MH=ROOM_H+1;
  const m=[],solid=[];for(let y=0;y<MH;y++){m.push([]);solid.push([]);for(let x=0;x<MW;x++){m[y].push('ground');solid[y].push(0)}}
  const set=(x,y,k,s)=>{m[y][x]=k;solid[y][x]=s?1:0};
  for(let x=0;x<MW;x++){set(x,0,th.wall,1);set(x,MH-1,th.wall,1)}
  for(let r=0;r<=nR;r++){const x=r*ROOM_W;for(let y=0;y<MH;y++)set(x,y,th.wall,1)}
  const mid=(MH/2)|0;
  for(let x=1;x<MW-1;x++){set(x,mid,'path',0);if(R()<.5)set(x,mid+1,'path',0)}
  const gates=[];
  for(let r=1;r<nR;r++){const x=r*ROOM_W;set(x,mid,'path',0);set(x,mid-1,th.wall,1);set(x,mid+1,th.wall,1);gates.push({x,y:mid,open:false})}
  /* hiasan, elak koridor tengah */
  for(let r=0;r<nR;r++){const x0=r*ROOM_W+1;for(let i=0;i<14;i++){const x=x0+((R()*(ROOM_W-2))|0)+0,y=1+((R()*(MH-2))|0);if(Math.abs(y-mid)<=1||x<=x0||x>=x0+ROOM_W-2)continue;if(m[y][x]!=='ground')continue;const d=th.deco[(R()*th.deco.length)|0];set(x,y,d,d!=='flower'&&d!=='shell')}}
  const tiles={};
  const tileFor=(k,x,y)=>{const key=k+((x*7+y*13)%4);if(!tiles[key])tiles[key]=makeTile(k,th,(x*7+y*13)%4+k.length*31);return tiles[key]};
  return {th,m,solid,MW,MH,mid,gates,nR,tileFor};
}

/* ---------- permainan ---------- */
window.KembaraStart=function(G,opt){
  const cv=$('scr'),cx=cv.getContext('2d');cx.imageSmoothingEnabled=false;
  const Wd=buildWorld(G),th=Wd.th;
  const heroPal=pal(Object.assign({e:G.heroColor||'#e04a4a'},G.heroPal||{}));
  const heroF=[0,1,2].map(f=>makeSprite(G.hero||'kid',heroPal,f));
  const NPCS=[];
  const guards=(G.guards||[]);
  /* penjaga di hadapan setiap pintu + penjaga akhir */
  for(let i=0;i<Wd.nR;i++){
    const gd=guards[i%guards.length]||{n:'Penjaga',s:'elder'};
    const x=i<Wd.nR-1?(i+1)*ROOM_W-1:Wd.MW-3, y=Wd.mid;
    NPCS.push({kind:'guard',idx:i,x,y,n:gd.n,spr:makeSprite(gd.s,pal(gd.p),0),done:false,final:i===Wd.nR-1});
  }
  /* mentor di bilik pertama */
  const mt=G.mentor||{n:'Cikgu',s:'teacher'};
  NPCS.push({kind:'mentor',x:4,y:Wd.mid-2,n:mt.n,spr:makeSprite(mt.s,pal(mt.p),0)});
  NPCS.forEach(n=>{[n.y,n.y-1].forEach(y=>{Wd.m[y][n.x]=n.kind==='guard'&&y===n.y?'path':'ground';Wd.solid[y][n.x]=0})});
  /* peti harta di setiap bilik (fakta menarik) */
  const facts=G.facts||[];const chests=[];
  for(let r=0;r<Wd.nR;r++){const x=r*ROOM_W+7,y=Wd.mid+3;if(Wd.solid[y][x])Wd.solid[y][x]=0;Wd.m[y][x]='ground';chests.push({x,y,open:false,fact:facts[r%Math.max(1,facts.length)]||''})}
  /* objek akhir */
  const goal={x:Wd.MW-2,y:Wd.mid};
  const P={x:2,y:Wd.mid,px:2*T,py:Wd.mid*T,dir:0,moving:false,step:0,anim:0};
  let state='intro',dlg=null,quiz=null,stars=0,firstTry=0,answered=0,cam=0,flash=0;
  const used=new Set();
  const QS=(G.q||[]).map((q,i)=>({i,q:q[0],c:q[1],a:q[2],x:q[3]||''}));
  const need=G.perGuard||2;

  /* ---- dialog ---- */
  function say(lines,who,then){dlg={lines:[].concat(lines),i:0,shown:0,who:who||'',then};state='dialog'}
  function nextQ(){const pool=QS.filter(q=>!used.has(q.i));const list=pool.length?pool:QS;const q=list[(Math.random()*list.length)|0];used.add(q.i);
    /* kocok pilihan */ const ord=q.c.map((_,i)=>i).sort(()=>Math.random()-.5);return {text:q.q,choices:ord.map(i=>q.c[i]),ans:ord.indexOf(q.a),x:q.x}}
  function startQuiz(npc){quiz={npc,n:0,q:nextQ(),sel:0,wrong:0,anyWrong:false,fb:null};state='quiz';renderQuiz()}
  function answer(i){
    if(!quiz||quiz.fb)return;const ok=i===quiz.q.ans;
    if(ok){SFX.ok();quiz.n++;answered++;quiz.fb={ok:true,t:tr('Betul! 🎉','Correct! 🎉')+(quiz.q.x?' '+quiz.q.x:'')}}
    else{SFX.bad();quiz.anyWrong=true;quiz.fb={ok:false,t:tr('Belum tepat. Jawapan: ','Not quite. Answer: ')+quiz.q.choices[quiz.q.ans]+(quiz.q.x?'. '+quiz.q.x:'')}}
    renderQuiz();
  }
  function quizNext(){
    if(!quiz||!quiz.fb)return;
    if(quiz.n>=need){const npc=quiz.npc;npc.done=true;if(!npc.final)npc.y=Wd.mid-1;if(!quiz.anyWrong){stars++;firstTry++;SFX.star()}
      closeQuiz();
      if(npc.final){say(G.end||[tr('Tahniah! Anda berjaya!','Congratulations! You did it!')],npc.n,finish)}
      else{const gt=Wd.gates[npc.idx];gt.open=true;SFX.open();flash=20;say([npc.ok||tr('Hebat! Pintu sudah terbuka. Teruskan perjalanan!','Great! The gate is open. Keep going!')],npc.n)}
      return}
    quiz.q=nextQ();quiz.sel=0;quiz.fb=null;renderQuiz();
  }
  function closeQuiz(){quiz=null;$('quiz').classList.remove('on');state='play';lastTalk=tick}
  function renderQuiz(){
    const el=$('quiz');el.classList.add('on');const q=quiz.q;
    el.innerHTML=`<div class="qh"><span>${esc(quiz.npc.n)}</span><b>${quiz.n+1>need?need:quiz.n+(quiz.fb&&quiz.fb.ok?0:1)} / ${need}</b></div><div class="qt">${esc(q.text)}</div>
      <div class="qc">${q.choices.map((c,i)=>`<button class="${i===quiz.sel&&!quiz.fb?'sel':''} ${quiz.fb&&i===q.ans?'ok':''} ${quiz.fb&&!quiz.fb.ok&&i===quiz.sel?'no':''}" data-c="${i}">${'ABCD'[i]}. ${esc(c)}</button>`).join('')}</div>
      ${quiz.fb?`<div class="qf ${quiz.fb.ok?'ok':'no'}">${esc(quiz.fb.t)}</div><button class="qn" data-n="1">${tr('Teruskan ▶','Continue ▶')}</button>`:''}`;
  }
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  $('quiz').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.n)return quizNext();if(b.dataset.c!=null){quiz.sel=+b.dataset.c;answer(quiz.sel)}});

  function finish(){
    state='end';
    const key='pk_kb_'+G.k;let best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
    const total=Wd.nR+chests.length,score=stars;
    if(score>best)try{localStorage.setItem(key,String(score))}catch(e){}
    try{const d=JSON.parse(localStorage.getItem('pk_kb_done')||'{}');d[G.k]=Math.max(score,d[G.k]||0);localStorage.setItem('pk_kb_done',JSON.stringify(d))}catch(e){}
    const st='⭐'.repeat(Math.min(score,total))+'☆'.repeat(Math.max(0,total-score));
    $('endT').textContent=tr('Misi selesai!','Mission complete!');
    $('endB').innerHTML=`<div class="big">${st}</div><p>${tr('Bintang','Stars')}: <b>${score}</b> / ${total} · ${tr('Jawapan betul','Correct answers')}: <b>${answered}</b></p><p class="mut">${tr('Dapat bintang dengan menjawab betul pada cubaan pertama dan membuka peti harta.','Earn stars by answering right first time and opening treasure chests.')}</p>`;
    $('end').classList.add('on');
  }

  /* ---- input ---- */
  const keys={up:0,down:0,left:0,right:0};
  opt.onDir=(u,d,l,r)=>{keys.up=u;keys.down=d;keys.left=l;keys.right=r};
  opt.onA=()=>{
    if(state==='dialog'){advance();return}
    if(state==='quiz'){if(quiz.fb)quizNext();else answer(quiz.sel);return}
    if(state==='play')interact();
  };
  opt.onB=()=>{if(state==='dialog'){advance();return}};
  opt.onNav=(dy)=>{if(state==='quiz'&&!quiz.fb){quiz.sel=(quiz.sel+dy+quiz.q.choices.length)%quiz.q.choices.length;SFX.sel();renderQuiz()}};
  function advance(){if(!dlg)return;const ln=dlg.lines[dlg.i];if(dlg.shown<ln.length){dlg.shown=ln.length;return}dlg.i++;dlg.shown=0;if(dlg.i>=dlg.lines.length){const t=dlg.then;dlg=null;state='play';lastTalk=tick;if(t)t()}}
  function facing(){const d=[[0,1],[0,-1],[-1,0],[1,0]][P.dir];return {x:P.x+d[0],y:P.y+d[1]}}
  function npcAt(x,y){return NPCS.find(n=>n.x===x&&n.y===y)}
  function interact(){
    const f=facing();const n=npcAt(f.x,f.y)||NPCS.find(n=>Math.max(Math.abs(n.x-P.x),Math.abs(n.y-P.y))===1);
    if(n){SFX.talk();
      if(n.kind==='mentor')return say(G.hint||[tr('Jumpa setiap penjaga dan jawab soalan mereka untuk buka pintu.','Meet each guardian and answer their questions to open the gates.')],n.n);
      if(n.done)return say([tr('Teruskan! Anda boleh!','Keep going! You can do it!')],n.n);
      const line=(guards[n.idx%guards.length]||{}).say||tr('Jawab soalan saya untuk lalu!','Answer my questions to pass!');
      return say([line],n.n,()=>startQuiz(n));
    }
    const c=chests.find(c=>Math.max(Math.abs(c.x-P.x),Math.abs(c.y-P.y))===1);
    if(c&&!c.open){c.open=true;stars++;SFX.star();say([tr('Anda jumpa peti harta! ⭐','You found a treasure chest! ⭐')].concat(c.fact?['💡 '+c.fact]:[]),tr('Peti','Chest'))}
  }
  function blocked(x,y){
    if(x<0||y<0||x>=Wd.MW||y>=Wd.MH)return true;if(Wd.solid[y][x])return true;
    const g=Wd.gates.find(g=>g.x===x&&g.y===y);if(g&&!g.open)return true;
    if(NPCS.some(n=>n.x===x&&n.y===y))return true;if(chests.some(c=>c.x===x&&c.y===y))return true;return false;
  }

  /* ---- gelung ---- */
  const SPEED=2;let tick=0,lastTalk=-99;
  function update(){
    tick++;
    if(state!=='play'){if(state==='dialog'&&dlg){const ln=dlg.lines[dlg.i];if(dlg.shown<ln.length){dlg.shown+=1;if(dlg.shown%3===0)SFX.talk()}}return}
    if(P.moving){
      const tx=P.x*T,ty=P.y*T;P.px+=Math.sign(tx-P.px)*SPEED;P.py+=Math.sign(ty-P.py)*SPEED;
      if(P.px===tx&&P.py===ty){P.moving=false;
        if(P.x===goal.x&&P.y===goal.y){const fin=NPCS.find(n=>n.final);if(fin&&fin.done&&state==='play')finish()}}
      P.anim++;return}
    let dx=0,dy=0;if(keys.left)dx=-1;else if(keys.right)dx=1;if(keys.up)dy=-1;else if(keys.down)dy=1;
    if(dx&&dy){if(P.dir>=2)dy=0;else dx=0} /* serong: kekalkan arah semasa */
    if(dx||dy){P.dir=dy>0?0:dy<0?1:dx<0?2:3;const nx=P.x+dx,ny=P.y+dy;if(!blocked(nx,ny)){P.x=nx;P.y=ny;P.moving=true;P.step++;if(P.step%2)SFX.step()}else{const n=npcAt(nx,ny);if(n&&n.kind==='guard'&&!n.done&&tick-lastTalk>45){lastTalk=tick;interact()}}}
  }
  function draw(){
    const camT=Math.max(0,Math.min(Wd.MW*T-W,P.px+8-W/2));cam+= (camT-cam)*.25;const ox=Math.round(cam),oy=Math.max(0,((Wd.MH*T)-H)/2|0);
    cx.fillStyle=th.sky;cx.fillRect(0,0,W,H);
    const x0=(ox/T)|0;
    for(let y=0;y<Wd.MH;y++)for(let x=x0;x<=x0+VW&&x<Wd.MW;x++){
      let k=Wd.m[y][x];const g=Wd.gates.find(g=>g.x===x&&g.y===y);
      cx.drawImage(Wd.tileFor(k==='ground'||Wd.solid[y][x]?k:k,x,y),x*T-ox,y*T-oy);
      if(g&&!g.open){cx.fillStyle=th.gate;cx.fillRect(x*T-ox+1,y*T-oy,14,16);cx.fillStyle='#ffd24a';[3,7,11].forEach(b=>cx.fillRect(x*T-ox+b,y*T-oy,2,16));cx.fillStyle='#222';cx.fillRect(x*T-ox+6,y*T-oy+7,4,3)}
    }
    /* peti */
    chests.forEach(c=>{const X=c.x*T-ox,Y=c.y*T-oy;cx.fillStyle=c.open?'#7a5028':'#a0703a';cx.fillRect(X+2,Y+5,12,10);cx.fillStyle='#ffd24a';cx.fillRect(X+2,Y+8,12,2);cx.fillRect(X+7,Y+7,2,4);if(c.open){cx.fillStyle='#5a3a18';cx.fillRect(X+2,Y+3,12,3)}});
    /* matlamat */
    const fin=NPCS.find(n=>n.final);{const X=goal.x*T-ox,Y=goal.y*T-oy,t=tick/8;cx.fillStyle=fin&&fin.done?'#ffe04a':'#7a5cff';cx.globalAlpha=.6+.3*Math.sin(t);cx.beginPath();cx.arc(X+8,Y+8,7,0,7);cx.fill();cx.globalAlpha=1;cx.fillStyle='#fff';cx.fillRect(X+7,Y+3,2,10);cx.fillRect(X+3,Y+7,10,2)}
    /* watak (susun ikut y) */
    const ents=NPCS.map(n=>({y:n.y*T,d:()=>{const X=n.x*T-ox,Y=n.y*T-oy+(Math.sin(tick/20+n.x)>.6?-1:0);cx.drawImage(n.spr,X,Y);if(n.kind==='guard'&&!n.done){cx.fillStyle='#ffd24a';cx.font='bold 10px monospace';cx.fillText('?',X+5,Y-2+Math.sin(tick/8)*2)}if(n.kind==='mentor'){cx.fillStyle='#7ae0ff';cx.font='bold 10px monospace';cx.fillText('!',X+6,Y-2+Math.sin(tick/8)*2)}}}));
    ents.push({y:P.py,d:()=>{const fr=P.moving?1+((P.anim>>3)&1):0;const s=heroF[fr];cx.save();if(P.dir===2){cx.translate(P.px-ox+16,0);cx.scale(-1,1);cx.drawImage(s,0,P.py-oy)}else cx.drawImage(s,P.px-ox,P.py-oy);cx.restore()}});
    ents.sort((a,b)=>a.y-b.y).forEach(e=>e.d());
    if(flash>0){cx.fillStyle=`rgba(255,255,255,${flash/40})`;cx.fillRect(0,0,W,H);flash--}
    /* HUD */
    cx.fillStyle='rgba(0,0,0,.55)';cx.fillRect(0,0,W,14);cx.fillStyle='#fff';cx.font='bold 9px monospace';
    const doneG=NPCS.filter(n=>n.kind==='guard'&&n.done).length;
    cx.fillText(`⭐${stars}  🚪${doneG}/${Wd.nR}`,4,10);
    const tt=G.t[L==='en'?1:0];cx.fillText(tt.length>22?tt.slice(0,21)+'…':tt,W-4-cx.measureText(tt.length>22?tt.slice(0,21)+'…':tt).width,10);
    /* dialog */
    if(state==='dialog'&&dlg){const ln=dlg.lines[dlg.i].slice(0,dlg.shown);
      cx.fillStyle='rgba(8,24,30,.92)';cx.fillRect(4,H-58,W-8,54);cx.strokeStyle='#3ef2c9';cx.lineWidth=1;cx.strokeRect(4.5,H-57.5,W-9,53);
      if(dlg.who){cx.fillStyle='#3ef2c9';cx.font='bold 9px monospace';cx.fillText(dlg.who,10,H-47)}
      cx.fillStyle='#fff';cx.font='9px monospace';wrap(ln,10,H-35,W-20,10);
      if(dlg.shown>=dlg.lines[dlg.i].length&&(tick>>4)%2){cx.fillStyle='#3ef2c9';cx.fillText('▼',W-16,H-9)}}
  }
  function wrap(t,x,y,w,lh){const words=t.split(' ');let line='';for(const wd of words){const test=line?line+' '+wd:wd;if(cx.measureText(test).width>w&&line){cx.fillText(line,x,y);y+=lh;line=wd}else line=test}if(line)cx.fillText(line,x,y)}
  function loop(){update();draw();raf=requestAnimationFrame(loop)}let raf=requestAnimationFrame(loop);
  /* mula: cerita pengenalan */
  say(G.intro||[tr('Selamat datang!','Welcome!')],(G.mentor||{}).n||'');
  window.__kb={get state(){return state},get stars(){return stars},solveAll(){NPCS.forEach(n=>{if(n.kind==='guard'){n.done=true;if(!n.final)Wd.gates[n.idx].open=true}})},P,NPCS};
  return {setMuted(v){muted=v;try{localStorage.setItem('pk_kb_mute',v?'1':'0')}catch(e){}},get muted(){return muted}};
};
})();
