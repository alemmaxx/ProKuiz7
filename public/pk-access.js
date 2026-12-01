/* ProKuiz: semakan akses (langganan) untuk halaman game.
   Senarai item percuma dan tarikh tamat langganan disimpan oleh portal (localStorage 'pk_acc').
   Item berkunci -> kembali ke portal dan tunjuk pop up langganan. */
(function(){
  var A=null;try{A=JSON.parse(localStorage.getItem('pk_acc')||'null')}catch(e){}
  function norm(p){try{var u=new URL(p,location.origin);return u.pathname.replace(/index\.html$/,'').replace(/\/+$/,'')+u.search}catch(e){return p}}
  window.pkCan=function(p){if(!A)return false;if((A.sub||0)>Date.now())return true;return (A.free||[]).indexOf(norm(p))>=0};
  window.pkLocked=function(){try{location.replace('/?lock=1')}catch(e){location.href='/?lock=1'}};
  if(window.PK_NOAUTOGUARD)return;
  if(!window.pkCan(location.pathname+location.search)){document.documentElement.style.visibility='hidden';window.pkLocked()}
})();
