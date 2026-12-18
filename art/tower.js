(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const safeGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
 const safeSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
 const toggle=document.querySelector('#tower-sfx');
 let ctx,master;
 if(toggle)toggle.checked=safeGet('towerSfx')!=='off';
 function volume(){
   if(!master)return;
   const muted=typeof Music!=='undefined'&&Music.muted;
   const vol=typeof Music!=='undefined'?Music.volume:55;
   const on=!toggle||toggle.checked;
   master.gain.setTargetAtTime(on&&!muted?vol/100:0,ctx.currentTime,.01);
 }
 if(toggle)toggle.onchange=()=>{safeSet('towerSfx',toggle.checked?'on':'off');volume();sound('tap')};
 function unlock(){
   const AC=window.AudioContext||window.webkitAudioContext;
   if(!AC)return;
   if(ctx&&ctx.state==='closed')ctx=null;
   if(!ctx){
     ctx=new AC();master=ctx.createGain();master.connect(ctx.destination);master.gain.value=0;volume();
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 }
 function sound(kind){
   const muted=typeof Music!=='undefined'&&Music.muted;
   const on=!toggle||toggle.checked;
   if(!ctx||!on||muted||document.hidden)return;
   function tone(f,end,dur,level,delay=0,type='sine'){
     const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();
     o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+dur);
     g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
     o.connect(g).connect(master);o.start(t);o.stop(t+dur+.01);
   }
   switch(kind){
    case 'tap':tone(790,480,.09,.12,0,'triangle');tone(1180,1160,.14,.04);break;
    case 'dice':[0,.07,.16,.27,.38].forEach((t,i)=>tone(520+i*85,120,.066,.2,t,'triangle'));break;
    case 'hit':tone(240,42,.29,.5,0,'triangle');tone(1500,210,.1,.085,0,'sawtooth');tone(2300,1700,.24,.055);break;
    case 'heal':case 'win':(kind==='win'?[392,494,587,784]:[659,988]).forEach((f,i)=>tone(f,f,.56,.17,.1+i*.105));break;
    case 'down':tone(220,55,.82,.32,0,'triangle');break;
   }
 }
 document.addEventListener('click',e=>{
   unlock();
   if(e.target&&e.target.closest&&e.target.closest('.btn:enabled,.card:not(.disabled),.back,.start-orb'))sound('tap');
 },true);
 const title=document.querySelector('.vista');
 for(const stage of [...(title?[title]:[]),...document.querySelectorAll('.arena')]){
   stage.innerHTML='<i class="tile tree"></i><i class="tile arch"></i>'+
   (stage===title?'':'<i class="tile wall"></i>')+
   Array.from({length:13},(_,i)=>'<i class="walk" style="left:'+i*64+'px"></i>').join('')+
   '<i class="actor sprite hero"></i><i class="actor sprite foe"></i><i class="spark sprite"></i>';
 }
 document.addEventListener('pointermove',e=>{
   if(!title||reduced.matches||!title.offsetWidth)return;
   const x=e.clientX/innerWidth-.5;
   for(const [layer,d] of [['far',-6],['mid',-19],['near',-36]])title.parentNode.style.setProperty('--'+layer,x*d+'px');
 },{passive:true});
 function attack(stage,enemy,amount){
   if(!stage)return;
   const target=stage.querySelector(enemy?'.hero':'.foe'),actor=stage.querySelector(enemy?'.foe':'.hero');
   const spark=stage.querySelector('.spark'),dir=enemy?-1:1;
   if(!target||!actor||!spark)return;
   const pos=enemy?'26%':'74%';
   const heal=amount>0;
   if(stage!==title)sound(heal?'heal':'hit');
   if(!reduced.matches){
     if(!heal){
       if(typeof Forge!=='undefined')Forge.move(actor);
       const frames=[0,1,2,3,0].map((n,i)=>({backgroundPositionX:n*100/3+'%',transform:'translateX('+[0,-5,29,11,0][i]*dir+'%)'}));
       actor.animate(frames,{duration:370,easing:'steps(4,end)'});
       spark.style.left=pos;spark.style.scale=dir+' 1';
       spark.animate([0,1,2,3,3].map(n=>({opacity:1,backgroundPositionX:n*100/3+'%'})),{duration:250,delay:110,easing:'steps(4,end)'});
     }
     target.animate([{filter:heal?'drop-shadow(0 0 8px #59ffd8)':'brightness(3)',transform:'translateX('+dir*6+'px)'},{transform:'none',filter:'brightness(1)'}],{delay:150,duration:220});
   }
   if(amount){
     const f=document.createElement('b');f.className='float';f.style.left=pos;f.textContent=(heal?'+':'')+amount;
     if(heal)f.style.color='#8effd6';
     stage.append(f);f.animate([{opacity:1},{opacity:1,offset:.68},{opacity:0,transform:reduced.matches?'none':'translateY(-18px)'}],{duration:850}).onfinish=()=>f.remove();
   }
 }
 let side=false;
 setInterval(()=>{if(title&&!document.hidden&&!reduced.matches&&title.offsetWidth)attack(title,side=!side,0)},3300);
 function sync(id,fight,m,hp){
   const stage=document.getElementById(id);
   if(!stage||!m)return;
   const foe=stage.querySelector('.foe'),hero=stage.querySelector('.hero'),last=stage.previousFight;
   if(!foe||!hero)return;
   const key=fight;
   const safeHp=Number.isFinite(hp)?hp:(last?last.player:0);
   if(!last||last.key!==key||last.name!==m.name){
     hero.classList.remove('sprite');foe.classList.remove('sprite');
     if(typeof Forge!=='undefined'){
       const p=(typeof Game!=='undefined'&&Game.state&&Game.state.player)?Game.state.player:{};
       hero.innerHTML=Forge.hero(p);
       foe.innerHTML=m.avatar?Forge.hero(m.avatar):Forge.monster(m.name);
     }
     stage.querySelectorAll('.float').forEach(n=>n.remove());
   }else{
     const dm=Math.max(0,m.hp)-last.hp,dp=safeHp-last.player;
     if(dm)attack(stage,false,dm);
     if(dp)attack(stage,true,dp);
   }
   foe.classList.toggle('dead',m.hp<=0);
   stage.previousFight={key,name:m.name,hp:Math.max(0,m.hp),player:safeHp};
 }
 window.TowerArt={sync,sound,volume};
})();
