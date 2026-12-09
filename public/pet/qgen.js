/* ProKuiz Pet: penjana soalan. Setiap fungsi pulangkan {q, c:[pilihan], a:indeks betul, x:penerangan}.
   Soalan Matematik dijana secara rawak (jawapan dikira, sentiasa tepat). Bank BM/English/Sains/Sejarah diambil daripada /kembara/games.js. */
(function(){
'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
/* bina pilihan: jawapan betul + pengganggu unik */
function opts(ans,wrongs,n){n=n||3;const s=[String(ans)];for(const w of wrongs){const v=String(w);if(s.length>=n)break;if(!s.includes(v))s.push(v)}
  let k=1;while(s.length<n){const v=typeof ans==='number'?String(ans+k*(k%2?1:-1)*(1+Math.floor(k/2))):String(ans)+'?'.repeat(k);if(!s.includes(v))s.push(v);k++}
  return s}
const near=(v,sp)=>[v+1,v-1,v+2,v-2,v+10,v-10,v+sp,v-sp].filter(x=>x>=0);
const mk=(q,ans,wr,x,n)=>({q,c:opts(ans,wr,n),a:0,x:x||''});
const EMO=['🍎','⭐','🐟','🍌','🌸','🎈','🍓','🐥','🍪','⚽'];
const BMW=[['ayam','🐔'],['bola','⚽'],['buku','📖'],['cawan','☕'],['epal','🍎'],['gajah','🐘'],['ikan','🐟'],['kucing','🐱'],['lampu','💡'],['nanas','🍍'],['pintu','🚪'],['rumah','🏠'],['tikus','🐭'],['ular','🐍'],['bunga','🌸'],['pokok','🌳'],['kereta','🚗'],['basikal','🚲'],['sekolah','🏫'],['kerusi','🪑'],['pensel','✏️'],['kasut','👟'],['jam','⏰'],['topi','🧢'],['payung','☂️'],['katak','🐸'],['burung','🐦'],['lembu','🐄'],['bulan','🌙'],['pisang','🍌']];
const ENW=[['apple','🍎'],['ball','⚽'],['cat','🐱'],['door','🚪'],['egg','🥚'],['fish','🐟'],['goat','🐐'],['hat','🎩'],['kite','🪁'],['lion','🦁'],['moon','🌙'],['pen','🖊️'],['sun','☀️'],['tree','🌳'],['bird','🐦'],['book','📖'],['cake','🎂'],['duck','🦆'],['frog','🐸'],['milk','🥛'],['rain','🌧️'],['star','⭐'],['ship','🚢'],['house','🏠'],['water','💧'],['chair','🪑'],['train','🚆'],['tiger','🐯'],['bus','🚌'],['cow','🐄']];
function missing(W){const w=W[0];const i=R(0,w.length-1),ch=w[i],abc='abcdefghijklmnoprstuwy'.split('').filter(c=>c!==ch);const shown=w.slice(0,i)+'_'+w.slice(i+1);
  return {shown:W[1]+'  '+shown,ch,wr:[pick(abc),pick(abc),pick(abc)],w}}
const G={
 count(){const n=R(1,10),e=pick(EMO);return mk('Kira: '+e.repeat(n)+'\nBerapa semuanya?',n,near(n,3).filter(x=>x>0&&x<=12))},
 cmp(){let a=R(1,20),b=R(1,20);while(b===a)b=R(1,20);const big=Math.random()<.5;return mk(`Nombor manakah lebih ${big?'besar':'kecil'}: ${a} atau ${b}?`,big?Math.max(a,b):Math.min(a,b),[big?Math.min(a,b):Math.max(a,b)],'',2)},
 add10(){const a=R(0,9),b=R(1,10-a);return mk(`${a} + ${b} = ?`,a+b,near(a+b,3))},
 sub10(){const a=R(2,10),b=R(1,a);return mk(`${a} − ${b} = ?`,a-b,near(a-b,3))},
 add100(){const a=R(10,79),b=R(5,99-a);return mk(`${a} + ${b} = ?`,a+b,near(a+b,10),'')},
 sub100(){const a=R(20,99),b=R(5,a-1);return mk(`${a} − ${b} = ?`,a-b,near(a-b,10))},
 mul(){const a=R(2,10),b=R(2,10);return mk(`${a} × ${b} = ?`,a*b,[a*(b+1),a*(b-1),(a+1)*b,a*b+2].filter(x=>x>0),`${a} × ${b} = ${a*b}`)},
 div(){const b=R(2,10),q=R(2,10),a=b*q;return mk(`${a} ÷ ${b} = ?`,q,near(q,2).filter(x=>x>0),`${b} × ${q} = ${a}`)},
 frac(){const t=R(0,1);
   if(t===0){const n=R(1,4),d=n+R(1,5),m=R(2,4);return mk(`Pecahan manakah setara dengan ${n}/${d}?`,`${n*m}/${d*m}`,[`${n*m}/${d*m+1}`,`${n+m}/${d+m}`,`${n*m+1}/${d*m}`],`${n}/${d} = ${n*m}/${d*m} (darab ${m} atas dan bawah)`)}
   const d=pick([2,3,4,5,10]),k=R(2,10),N=d*k,n=R(1,d-1);return mk(`${n}/${d} daripada ${N} ialah…`,n*k,[k,(n+1)*k,n*k+1].filter(x=>x>0),`${N} ÷ ${d} × ${n} = ${n*k}`)},
 dec(){const t=R(0,2),a=R(10,99)/10,b=R(10,99)/10,f=v=>(Math.round(v*10)/10).toFixed(1);
   if(t===0)return mk(`${f(a)} + ${f(b)} = ?`,f(a+b),[f(a+b+1),f(a+b-0.1),f(a+b+0.2)]);
   if(t===1){const x=Math.max(a,b),y=Math.min(a,b);return mk(`${f(x)} − ${f(y)} = ?`,f(x-y),[f(x-y+1),f(x-y+0.1),f(Math.abs(x-y-0.2))])}
   const v=[R(1,9)/10,R(1,99)/100,R(10,99)/100].map(x=>+x.toFixed(2));if(new Set(v).size<3)return G.dec();const mx=Math.max(...v);return mk('Nombor manakah paling besar?',String(mx),v.filter(x=>x!==mx).map(String))},
 pct(){const t=R(0,1);if(t===0){const p=pick([10,20,25,50,75]),N=pick([20,40,60,80,100,200]);const v=p*N/100;return mk(`${p}% daripada ${N} ialah…`,v,[v+5,v*2,v/2].filter(x=>Number.isInteger(x)&&x!==v),`${N} × ${p}/100 = ${v}`)}
   const pr=pick([[1,2,50],[1,4,25],[3,4,75],[1,5,20],[2,5,40],[1,10,10]]);return mk(`${pr[0]}/${pr[1]} dalam bentuk peratus ialah…`,pr[2]+'%',[(pr[2]+10)+'%',(pr[2]/2)+'%',(100-pr[2]===pr[2]?pr[2]+5:100-pr[2])+'%'])},
 money(){const t=R(0,1),rm=v=>'RM'+(v/100).toFixed(2);
   if(t===0){const a=R(1,20)*50,b=R(1,20)*25;return mk(`${rm(a)} + ${rm(b)} = ?`,rm(a+b),[rm(a+b+50),rm(a+b-25),rm(a+b+100)])}
   const p=R(2,9)*50,paid=Math.ceil(p/1000+.01)*1000;return mk(`Harga barang ${rm(p)}. Ali bayar ${rm(paid)}. Berapakah bakinya?`,rm(paid-p),[rm(paid-p+50),rm(paid-p-50>0?paid-p-50:paid-p+100),rm(p)])},
 time(){const t=R(0,2);
   if(t===0){const h=R(2,5);return mk(`${h} jam = ___ minit`,h*60,[h*100,h*30,h*60+10])}
   if(t===1){const pm=Math.random()<.5,h=pm?R(1,11):R(6,11),m=pick([0,15,30,45]);const H=pm?h+12:h,s=String(H).padStart(2,'0')+String(m).padStart(2,'0');return mk(`Pukul ${h}:${String(m).padStart(2,'0')} ${pm?(h>=7?'malam':'petang'):'pagi'} dalam sistem 24 jam ialah…`,s,[String(pm?h:h+12).padStart(2,'0')+String(m).padStart(2,'0'),String(H).padStart(2,'0')+String((m+30)%60).padStart(2,'0')])}
   const a=R(7,10),d=R(1,4),dm=pick([0,30]),f=m=>String(Math.floor(m/60)%24).padStart(2,'0')+String(m%60).padStart(2,'0'),st=a*60,en=st+d*60+dm;
   return mk(`Kelas bermula pukul ${f(st)} dan berlangsung ${d} jam${dm?' '+dm+' minit':''}. Pukul berapakah kelas tamat? (sistem 24 jam)`,f(en),[f(en+60),f(en-30),f(en+30)])},
 unit(){const u=pick([['km','m',1000],['m','cm',100],['kg','g',1000],['l','ml',1000]]),n=R(2,9);return mk(`${n} ${u[0]} = ___ ${u[1]}`,n*u[2],[n*u[2]/10,n*u[2]*10,n*u[2]+u[2]/10])},
 neg(){const t=R(0,3),a=R(-12,12)||5,b=R(-9,9)||-3,s=v=>v<0?'('+v+')':String(v);
   if(t===0)return mk(`${s(a)} + ${s(b)} = ?`,a+b,[a-b,-(a+b)||1,a+b+2]);
   if(t===1)return mk(`${s(a)} − ${s(b)} = ?`,a-b,[a+b,b-a||2,a-b-2]);
   if(t===2)return mk(`${s(a)} × ${s(b)} = ?`,a*b,[-(a*b)||1,a+b,a*b+1],'Tanda sama = positif, tanda berbeza = negatif');
   const q=R(-9,9)||4,d=R(-6,6)||-2;return mk(`${s(q*d)} ÷ ${s(d)} = ?`,q,[-q||1,q+1,d])},
 alg(){const a=R(2,9),x=R(-5,12),b=R(-15,15),c=a*x+b,bs=b<0?`− ${-b}`:`+ ${b}`;return mk(`Selesaikan: ${a}x ${bs} = ${c}\nx = ?`,x,[x+1,x-1,-x||2,c-b],`${a}x = ${c} ${b<0?'+ '+(-b):'− '+b} = ${c-b}, maka x = ${x}`)},
 pow(){const t=R(0,3);
   if(t===0){const n=R(2,15);return mk(`${n}² = ?`,n*n,[n*2,n*n+n,(n+1)*(n+1)])}
   if(t===1){const n=R(2,6);return mk(`${n}³ = ?`,n*n*n,[n*3,n*n,n*n*n+n])}
   if(t===2){const n=R(2,15);return mk(`√${n*n} = ?`,n,[n*2,n+1,n*n/2|0].filter(x=>x>0))}
   const b=pick([2,3,10]),p=R(2,4),q=R(1,3);return mk(`${b}^${p} × ${b}^${q} = ${b}^?`,p+q,[p*q,p+q+1,Math.abs(p-q)||5],'Darab asas sama: tambah indeks')},
 angle(){const t=R(0,2);
   if(t===0){const a=R(30,80),b=R(30,150-a);return mk(`Dua sudut dalam sebuah segi tiga ialah ${a}° dan ${b}°. Berapakah sudut ketiga?`,(180-a-b)+'°',[(360-a-b)+'°',(90-a+b>0?Math.abs(90-a+b):a)+'°',(180-a)+'°'],'Hasil tambah sudut segi tiga = 180°')}
   if(t===1){const a=R(20,160);return mk(`Sudut pada garis lurus: ${a}° + x = 180°. x = ?`,(180-a)+'°',[(360-a)+'°',(90-a>0?90-a:a+10)+'°',a+'°'].filter(v=>v!==(180-a)+'°'))}
   const n=pick([5,6,8]);return mk(`Hasil tambah sudut pedalaman sebuah poligon ${n} sisi ialah…`,((n-2)*180)+'°',[(n*180)+'°',((n-1)*180)+'°',((n-3)*180)+'°'],'(n − 2) × 180°')},
 spellBM1(){const m=missing(pick(BMW.filter(w=>w[0].length<=5)));return mk(`Lengkapkan perkataan: ${m.shown}`,m.ch,m.wr,`Jawapan: ${m.w}`)},
 spellBM2(){const m=missing(pick(BMW.filter(w=>w[0].length>=5)));return mk(`Lengkapkan perkataan: ${m.shown}`,m.ch,m.wr,`Jawapan: ${m.w}`)},
 spellEN1(){const m=missing(pick(ENW.filter(w=>w[0].length<=4)));return mk(`Complete the word: ${m.shown}`,m.ch,m.wr,`Answer: ${m.w}`)},
 spellEN2(){const m=missing(pick(ENW.filter(w=>w[0].length>=4)));return mk(`Complete the word: ${m.shown}`,m.ch,m.wr,`Answer: ${m.w}`)},
 letterEN(){const A='ABCDEFGHIJKLMNOPQRSTUVWXY',i=R(0,A.length-2),t=R(0,1);
   if(t===0)return mk(`Which letter comes after ${A[i]}?`,A[i+1],[A[(i+2)%26]||'Z',A[i]||'A',A[(i+5)%25]]);
   const W=pick(ENW),w=W[0];return mk(`${W[1]} "${w}" starts with the letter…`,w[0].toUpperCase(),'BCDFGHKLMPRST'.split('').filter(c=>c!==w[0].toUpperCase()).sort(()=>Math.random()-.5))}
};
/* bank daripada Kembara */
function bank(key){const g=(window.PK_QUEST||[]).find(x=>x.k===key);if(!g)return null;const q=pick(g.q);return {q:q[0],c:q[1].slice(),a:q[2],x:q[3]||''}}
const recent=[];
window.PetQ=function(src){
  for(let tries=0;tries<12;tries++){
    const s=pick(src);let q=null;
    if(s.startsWith('gen:')){const f=G[s.slice(4)];if(f)q=f()}else if(s.startsWith('bank:'))q=bank(s.slice(5));
    if(!q)continue;if(recent.includes(q.q)&&tries<10)continue;recent.push(q.q);if(recent.length>8)recent.shift();
    /* kocok pilihan */
    const ord=q.c.map((_,i)=>i).sort(()=>Math.random()-.5);return {q:q.q,c:ord.map(i=>q.c[i]),a:ord.indexOf(q.a),x:q.x}
  }
  return {q:'1 + 1 = ?',c:['2','3','1'],a:0,x:''};
};
window.PetQ._G=G;
})();
