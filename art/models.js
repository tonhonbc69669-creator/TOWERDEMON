/* Shared 2D articulated models. Local origin of each weapon is the grip.
   SVG symbols are used in the bag, on the rig, and in the codex. */
const Forge=(()=>{
 if(typeof TIER_WEAPONS==='undefined'||typeof GODLY_WEAPONS==='undefined'){
   return {hero:()=>'',monster:()=>'',icon:()=>'',avatar:()=>({}),portrait:()=>'',move:()=>{},open:()=>{},items:[],weapons:[]};
 }
 const items='potion_small potion_medium potion_full clover_luck coin_gamble charm_dropboost potion_goldboost bag_gold crystal_shield crystal_power potion_temp_atk potion_temp_luck dice_luck card_fate amulet_guard_once potion_revive charm_first charm_endure charm_luck charm_power'.split(' ');
 const weapons=[...Object.values(TIER_WEAPONS).flat(),...GODLY_WEAPONS.map(w=>({...w,tier:'godly'}))];
 const kinds=[
 'trident fang staff sword fist spear whip thorn hammer sunblade staff bow dagger orb sword greatsword axe crossbow',
 'spear ice staff greatsword claw hammer scythe fang bow spear sunblade prism scythe thorn orb hammer spear axe',
 'wave ice trident thorn glaive cannon tree bow hammer sunblade spear cannon scythe greatsword staff hammer greatsword cannon',
 'bolt trident greatsword bow scythe axe spear hammer chain clock'
 ].join(' ').split(' ');
 const colors={water:['#66eaff','#1863e3'],fire:['#ffbc40','#df2620'],wood:['#99ff8b','#0a9564'],light:['#fff8ad','#e4a334'],dark:['#f594ff','#7d28bf'],physical:['#e9f5ff','#5c709b']};
 const ink='#100f22',gold='url(#dtGold)',metal='url(#dtSteel)',red='url(#dtRed)',black='#24233a';
 const path=(d,f=gold,s=ink,w=2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const line=(d,c,w=2)=>path(d,'none',c,w);
 const oval=(x,y,r,h,f,s=ink,w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const group=(t,body,attrs='')=>'<g transform="'+t+'" '+attrs+'>'+body+'</g>';
 const mirror=a=>a+group('scale(-1 1)',a);
 const joint=(name,x,y,body)=>'<g class="bone '+name+'" style="transform-origin:'+x+'px '+y+'px">'+body+'</g>';
 const use=(id,t='')=>'<use href="#dt-'+id+'" transform="'+t+'"/>';
 const svg=(content,box='0 0 160 160',cls='')=>'<svg class="rig '+cls+'" xmlns="http://www.w3.org/2000/svg" viewBox="'+box+'" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+content+'</svg>';
 const grad=(id,...cs)=>'<linearGradient id="dt'+id+'" x2="84%" y2="38%">'+cs.map((c,i)=>'<stop offset="'+i/(cs.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
 const gem=(x,y,r,c)=>group('translate('+x+' '+y+') scale('+r/10+')',path('M0 -12L9 0 0 12 -9 0Z',c,'#ffdc85',2.6)+path('M0 -9L-5 0 0 0Z','#fff','none'));
 const star=(x,y,s,c)=>group('translate('+x+' '+y+') scale('+s+')',path('M0 -9L2 -2 8 0 2 2 0 9 -2 2 -8 0 -2 -2Z',c,'none'));
 const ring=(x,y,r,c)=>oval(x,y,r,r,'none',c,2);
 const weaponMap=new Map(weapons.map((w,i)=>[w.id,{...w,kind:kinds[i],index:i}]));
 function forge(w){
   const {element:e,index:i}=w,k=w.kind||'sword',[hi,lo]=colors[e]||colors.physical,en='url(#dt'+(colors[e]?e:'physical')+')',tier=['common','rare','epic','godly'].indexOf(w.tier);
   const trim=tier===0?metal:gold,blade=tier>=2?en:metal;
   const handle=path('M-4 17V-58L0 -64 4 -58V17Z',black)+line('M-2 13V-55',trim,2)+line('M-4 -9L4 -12M-4 -3L4 -6M-4 3L4 0M-4 9L4 6',lo,2)+gem(0,16,5,hi);
   const guard=mirror(path('M0 -19L13 -21 20 -29 17 -15 0 -10Z',trim));
   const sword=(shape)=>handle+path(shape,blade)+path('M0 -79L5 -61 0 -24 -3 -43Z',lo,'none')+line('M0 -73V-26',hi,1.8)+guard+gem(0,-17,6,en);
   const head=mirror(path('M2 -48L15 -61 17 -78 24 -57 6 -40Z',trim));
   let a='';
   switch(k){
    case 'sword':a=sword('M-7 -18L-7 -69 0 -86 7 -69 7 -18Z');break;
    case 'greatsword':a=sword('M-10 -16L-15 -42 -11 -40 -11 -67 0 -87 12 -65 12 -29 16 -35 10 -16Z');break;
    case 'clock':case 'sunblade':a=sword('M-8 -18L-12 -56 0 -88 12 -56 8 -18Z')+ring(0,-39,14,trim)+ring(0,-39,10,hi)+(k==='clock'?line('M-3 -47L0 -39 7 -42',ink,3):star(0,-39,1,hi));break;
    case 'ice':case 'thorn':a=sword('M-7 -18L-16 -53 -7 -46 -12 -71 0 -87 9 -61 7 -49 16 -58 9 -18Z')+mirror(path('M3 -29L18 -45 11 -24Z',en));break;
    case 'dagger':case 'fang':a=group('scale(.95 .83)',handle+path('M-9 -15Q-19 -57 16 -83Q3 -60 9 -15Z',en)+line('M-5 -25Q-9 -53 10 -73',hi,3)+guard+gem(0,-16,5,en));break;
    case 'bolt':a=handle+path('M-6 -19L1 -47 -14 -41 4 -87 15 -84 1 -55 17 -60Z',hi,'#c57818',3)+line('M4 -77L-4 -49 8 -52 0 -36','#fff',2);break;
    case 'spear':case 'glaive':case 'trident':case 'wave':a=handle+(k==='trident'?head:k==='wave'?mirror(path('M0 -45Q-40 -60 -10 -84Q-25 -56 0 -59Z',en)):k==='glaive'?path('M-4 -40Q-21 -60 14 -86Q7 -70 9 -58Z',en):'')+path('M0 -89L9 -60 0 -45 -9 -60Z',blade)+line('M0 -82V-52',hi,3)+gem(0,-48,6,en);break;
    case 'axe':a=handle+mirror(path('M0 -66Q17 -60 22 -81Q39 -54 20 -36Q17 -52 0 -51Z',blade)+line('M22 -72Q29 -58 21 -45',hi,3))+gem(0,-59,9,en);break;
    case 'hammer':a=handle+path('M-29 -42V-76L-18 -72H18L29 -76V-42L18 -46H-18Z',blade)+mirror(path('M12 -74H20V-44H12Z',trim))+gem(0,-59,10,en);break;
    case 'scythe':a=handle+path('M-16 -56Q7 -87 45 -38Q20 -56 0 -55Z',blade)+line('M-10 -59Q10 -75 37 -45',hi,2)+gem(0,-60,7,en);break;
    case 'bow':case 'crossbow':{
     const limb=path('M-2 0Q15 -12 -1 -32L-14 -47 -12 -31Q2 -15 -8 0Z',en)+line('M-12 -41Q9 -17 0 -7',trim,3);
     const bow=limb+group('scale(1 -1)',limb)+line('M-13 -43L-20 0 -13 43','#ffeabc',1.5)+line('M-19 0H28',trim,3)+path('M32 0L20 -6V6Z',en)+gem(0,0,5,hi);
     a=k==='bow'?bow:handle+group('translate(0 -48) rotate(-90) scale(.7)',bow);break;
    }
    case 'whip':a=handle+line('M0 -44C-52 -88 42 -102 23 -44S-22 -27 -11 -50',lo,7)+line('M0 -46C-52 -90 42 -104 23 -46S-22 -29 -11 -52',hi,2)+path('M-12 -46Q-28 -54 -9 -63Z',en);break;
    case 'chain':a=Array.from({length:10},(_,j)=>group('translate('+Math.round(8*Math.sin(j*.75))+' '+(-j*7)+') rotate('+(j%2?40:-40)+')',oval(0,0,4,7,'none',trim,3))).join('')+path('M0 -88L7 -75 19 -70 7 -66 0 -53 -9 -67 -18 -70 -6 -77Z',metal)+gem(0,-71,7,en);break;
    case 'claw':case 'fist':a=path('M-16 6L-21 -23 0 -40 21 -23 16 6Z',trim)+[-1,0,1].map(j=>group('translate('+j*12+' -18) rotate('+j*13+') scale(1 '+(k==='claw'?1:.43)+')',path('M-5 0Q-8 -31 3 -51L6 0Z',blade))).join('')+gem(0,-14,10,en);break;
    case 'cannon':a=handle+path('M-14 -9L-19 -76H19L14 -9Z',metal)+[-76,-63,-32,-17].map(y=>path('M-21 '+y+'h42v7h-42Z',trim)).join('')+gem(0,-45,11,en);break;
    case 'staff':case 'orb':case 'prism':a=(k==='orb'?group('translate(0 13) scale(1 .6)',handle):handle)+group('translate(0 '+(k==='orb'?28:0)+')',head+(k==='prism'?gem(0,-65,17,en):oval(0,-64,16,16,en,trim,3))+star(-4,-68,1,'white')+ring(0,-64,20,hi));break;
    case 'tree':a=handle+mirror(path('M0 -38Q-32 -55 -21 -74L-11 -56 -13 -84 0 -63Z',en))+gem(0,-56,9,hi);break;
    default:throw Error(w.id);
   }
   const y=k==='bow'?0:k==='orb'?-35:k==='fist'||k==='claw'?-18:-55;
   const halo=tier>=2?group('translate(0 '+y+')',ring(0,0,23,lo)+Array.from({length:tier===3?8:4},(_,j)=>group('rotate('+j*(tier===3?45:90)+')',star(0,-26,.78,hi))).join('')):'';
   return '<g id="dt-'+w.id+'" data-shape="'+k+'">'+halo+a+(tier?star(10,y-10,.72,'#fff'):'')+'</g>';
 }
 const defs=grad('Gold','#fff6b9','#f5bf57','#86401f','#ffdf83')+grad('Steel','#f2fff9','#9db4d6','#364469','#808eb2')+grad('Red','#ff8552','#c82b35','#58122c')+Object.entries(colors).map(([e,[a,b]])=>grad(e,'#fff',a,b,'#291f49')).join('')+weapons.map(w=>forge(weaponMap.get(w.id))).join('');
 document.body.insertAdjacentHTML('afterbegin','<svg style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"><defs>'+defs+'</defs></svg>');
 function icon(value,size=''){
   if(value==null)return '';
   const id=typeof value==='string'?value:value?.weaponId||value?.id||value?.tplId||(typeof value==='object'?items.find(k=>ITEM_TEMPLATES[k]===value):undefined);
   const w=weaponMap.get(id);
   if(w)return svg(use(id,'rotate('+(w.kind==='bow'?0:32)+')'),w.kind==='bow'?'-55 -55 110 110':'-37 -86 116 116','gear '+size);
   const n=items.indexOf(id);
   if(n<0)return id==='card'?'✧':'';
   return '<i class="item-art '+size+'" data-item="'+id+'" aria-hidden="true" style="background-position:'+n%5*25+'% '+Math.floor(n/5)*100/3+'%"></i>';
 }
 const capes={mage:'#4739ad',warrior:'#a51f37',assassin:'#522672',archer:'#137055',summoner:'#147398',priest:'#d7bf84'};
 const skin={human:'#d9956a',elf:'#ffcf9e',dwarf:'#d38150',orc:'#86b449',nephilim:'#d7b3f2',lizardfolk:'#68b7a1'};
 function hero(p,trial){
   p=p||{};
   const id=trial?.weaponId||p.weaponSlot?.weaponId,w=weaponMap.get(id),race=p.raceId,job=p.classId,c=capes[job]||'#a51f37',f=skin[race]||'#df965c';
   const eq=(p.equipment||[]).map(e=>e?.tplId);
   if(trial?.tplId){const n=eq.findIndex(x=>!x);eq[n<0?0:n]=trial.tplId}
   const cloth=joint('cape',60,79,path('M63 73Q34 81 12 128L4 139 33 135 28 143 75 133 80 77Z',c)+line('M56 86L27 128 55 107 43 130','#100b2555',5)+line('M13 135L30 130 50 106',gold,2));
   const legs=mirror(group('translate(13 0)',path('M-8 110H9L13 134 23 142V149H-7Z',black)+path('M-10 116L0 111 12 117 9 136 -5 138Z',metal)+line('M-5 132L10 130M-5 144H18',gold,3)));
   const robe=path('M-22 80L-10 72H15L24 81 16 103 27 124 8 121 0 132 -24 122 -17 99Z',c)+path('M-17 82L3 87 20 80 14 102 0 109 -14 101Z',metal)+path('M-18 103H18V112H-18Z',black)+gem(0,108,6,gold)+line('M-19 116L-2 124 18 114',gold,2);
   const ears=race==='elf'||race==='orc'?mirror(path('M-14 51L-37 41Q-31 62 -17 63Z',f)):'';
   const faces={
     dwarf:path('M-18 56L-7 64 3 59 20 56 14 75 0 89 -16 75Z','#9b4628')+line('M-11 65L-4 75M6 67L2 80','#e79543',3),
     orc:mirror(path('M7 69L14 57 15 70Z','#fff4c5')),
     lizardfolk:path('M-10 60L25 55 29 65 16 73 -6 69Z',f)+line('M23 60H25M4 66H26',ink,2)+mirror(path('M-10 37L-24 15 -22 48Z',gold)),
     nephilim:ring(0,24,19,'#fff5a2')+mirror(path('M17 48L38 21 32 47 25 53Z',metal))
   };
   const hats={
     warrior:path('M-25 52Q-29 24 -3 24Q24 22 26 49L4 42Z',metal)+path('M-9 27Q-35 28 -33 11Q-15 16 -2 12L10 30Z',red)+path('M-24 50L3 40 28 49 24 54 2 47 -25 56Z',gold),
     mage:path('M-34 49L-22 37 -11 9 20 18 4 21 23 39 36 48Z',c)+line('M-23 39L17 35',gold,5),
     priest:path('M-23 46V26L0 6 23 26V46Z','#fff0c2')+path('M0 13L6 37 0 49 -6 37Z',gold),
     archer:path('M-24 63Q-37 27 -10 22L17 27 27 46 3 40 -16 49Z',c)+path('M-18 41Q-39 40 -34 9Z',metal),
     assassin:path('M-23 65Q-31 26 0 17Q22 20 28 49L1 42 -18 50Z',black)+path('M-20 60L6 55 23 58 11 75 -15 75Z',c),
     summoner:mirror(path('M-23 47Q-41 22 -27 14L-19 29 0 37 0 44Z',gold))+gem(0,40,7,'#56e8ff')
   };
   const face=joint('head',0,71,ears+oval(0,51,23,24,f)+path('M-21 44L19 44 21 55 -18 58Z',ink)+line('M-10 49L-3 51M10 51L16 48','#fff1a5',3)+(hats[job]||hats.warrior)+(faces[race]||'')+gem(0,37,4,c));
   const jewels=eq.map((k,i)=>{
     if(!items.includes(k))return '';
     const armor=k==='charm_endure',sz=armor?58:24,x=armor?-29:i?0:-24,y=armor?64:77;
     return '<g data-worn="'+k+'"><svg x="'+x+'" y="'+y+'" width="'+sz+'" height="'+sz+'" viewBox="'+items.indexOf(k)%5*128+' '+Math.floor(items.indexOf(k)/5)*128+' 128 128"><image href="art/items.webp" width="640" height="512"/></svg></g>';
   });
   const shoulder=path('M-34 91Q-34 66 -11 78L-7 93 -21 99Z',metal)+line('M-31 90L-20 94 -10 90',gold,3);
   const glove=path('M-5 -10L8 -9 11 3 4 9 -7 7 -10 0Z',metal)+line('M-5 -2L7 -3M-5 3L6 2',gold,2);
   const arm=joint('swing',18,84,path('M16 79Q34 75 34 91L40 98 33 109 18 99Z',metal)+group('translate(39 99)',(w?use(id,'rotate('+(w.kind==='bow'?0:w.kind==='cannon'?52:14)+') scale(.91)'):'')+glove));
   const core=group('translate(64 0)',legs+joint('body',0,112,robe+jewels.filter((a,i)=>eq[i]==='charm_endure').join('')+face+path('M-29 87L-17 83 -10 106 -21 114 -31 106Z',metal)+shoulder+group('translate(-16 109)',glove)+jewels.filter((a,i)=>eq[i]!=='charm_endure').join('')+arm));
   return svg(oval(74,148,56,7,'#02030b80','none')+group(race==='dwarf'?'translate(0 18) scale(1 .88)':'',cloth+core,'data-weapon="'+(w?.id||'')+'"'),'0 0 160 160','hero-model');
 }
 const flames=(x,y,c)=>group('translate('+x+' '+y+')',joint('fire',0,0,path('M0 0Q-25 -10 -10 -34L-7 -19Q7 -33 2 -50Q26 -25 15 -8Z',c)+path('M-1 0Q-10 -8 3 -26Q12 -3 -1 0','#fff29b','none')));
 function monster(name){
   const n=[...MONSTER_NAMES,...BOSS_NAMES].indexOf(String(name||'').replace(/\s*\d+$/,''));
   const [body,lit]=[['#533787','#ec81ff'],['#ad342d','#ffcf55'],['#576284','#49eafc'],['#41358c','#56ffcf'],['#327379','#ffae48'],['#811c31','#ff7615'],['#237451','#beff33'],['#502c69','#fd6646'],['#354069','#f85aa8'],['#734d8d','#fff3c2'],['#14498b','#87e9ff'],['#882231','#ff9d38'],['#bd8841','#68fff9']][n]||['#513164','#ffa252'];
   const glow='url(#dt'+(['dark','fire','water','dark','wood','fire','wood','dark','physical','light','water','fire','light'][n]||'dark')+')';
   const horn=mirror(path('M-15 -8Q-39 -14 -36 -39Q-30 -23 -9 -22Z',gold)+line('M-26 -14L-22 -23M-30 -19L-27 -24',ink,1));
   const eye=mirror(path('M-17 -6L-3 -1 -6 5 -14 3Z',lit,ink,2));
   const maw=joint('jaw',0,8,path('M-18 7L0 11 18 7 10 20 0 24 -12 19Z',ink)+mirror(path('M-14 8L-9 21 -6 9Z','#ffefd2','none')));
   const wing=joint('wing',-10,79,path('M-12 86Q-38 9 -75 24Q-55 34 -71 59L-61 54 -74 96Q-52 69 -44 99Q-30 82 -19 105Z',body)+line('M-14 83L-49 39 -66 33M-49 39L-45 82M-48 41L-63 74',glow,4));
   const plate=path('M-28 74L-17 58H17L30 74 21 108 0 126 -21 108Z',body)+mirror(path('M0 81L26 68 18 90 0 104Z',glow))+gem(0,87,9,lit);
   const claw=mirror(path('M-4 0L-11 17 -12 -2Z',metal));
   const foot=path('M-7 106L-29 104 -23 128 -39 141 -35 148H-7L-11 131Z',body)+line('M-26 118L-12 122M-30 142H-11',glow,4);
   const hand=joint('claw',-25,77,path('M-19 76Q-39 60 -43 89L-52 111 -31 118 -22 97Z',body)+group('translate(-43 112)',oval(0,0,13,11,glow)+claw));
   const head=(dec='',mask='')=>group('translate(0 51)',joint('head',0,17,dec+path('M-26 -9L-16 -24 9 -26 24 -14 22 8 11 19 -10 19 -23 8Z',body)+mask+eye+maw));
   const crown=path('M-23 -13L-32 -41 -12 -30 0 -48 13 -30 31 -41 22 -13Z',gold)+gem(0,-27,9,lit);
   const helm=path('M-25 -5L-20 -23 0 -30 22 -22 26 -5 0 -12Z',metal)+gem(0,-14,6,lit);
   let back='',torso='',front='',base=mirror(foot);
   switch(n){
    case 0:
      base='';back=Array.from({length:7},(_,j)=>joint('coil',0,126,group('translate('+(43-j*7)+' '+(133-j*j*1.6)+')',oval(0,0,14+j*2,13+j,body)+path('M-9 -8L1 -24 10 -9Z',glow)+line('M-12 5L0 10 14 5',lit,2)))).join('');
      torso=group('translate(-10 18) scale(1.22)',head('',mirror(path('M-6 -16L-20 -36 -17 -7Z',metal))));break;
    case 1:back=mirror(wing);torso=plate+head(horn);front=mirror(hand);break;
    case 2:
      torso=plate+head('',helm);front=mirror(joint('claw',-26,76,path('M-19 83L-27 54 -55 58 -66 82 -50 97 -26 95Z',metal)+path('M-63 89L-35 94 -30 115 -40 134 -68 128 -74 108Z',body)+line('M-56 62L-43 70 -50 77 -35 90M-66 107L-47 111 -50 126',lit,3)));break;
    case 3:base='';back=mirror(flames(-40,107,lit));torso=path('M-25 61Q-21 105 -49 129L-10 121 -22 146 17 128 39 135 22 62Z',glow)+head('',path('M-27 13Q-40 -19 0 -40Q30 -28 27 13L0 -12Z',black));front=mirror(hand);break;
    case 4:back=mirror(wing)+joint('coil',0,115,path('M0 128Q76 164 60 94Q48 130 6 105Z',body));torso=plate+head(horn,path('M-17 3L-33 8 -27 19 6 16Z',glow));front=hand+flames(-51,77,'#ff5722');break;
    case 5:back=mirror(flames(-35,80,lit))+flames(0,55,lit);torso=plate+head(horn,helm);front=mirror(hand+flames(-49,116,'#ff5023'));break;
    case 6:
      base=joint('coil',0,130,oval(0,128,64,22,body)+oval(8,122,43,14,glow)+line('M-50 128Q0 115 35 133',lit,3));
      torso=path('M-17 123Q28 91 -18 65L10 46Q64 100 7 135Z',body)+line('M-12 119Q34 89 0 67',glow,10)+mirror(path('M0 42Q-62 8 -43 75L-11 98Z',glow)+oval(-31,58,8,15,body))+head('',gem(0,-13,6,lit));front=joint('jaw',0,74,line('M0 72V88L-7 97M0 88L7 97','#ff394b',3));break;
    case 7:back=mirror(wing);torso=plate+head(horn,mirror(path('M-20 1L-12 33 -8 6Z',gold)));front=mirror(hand);break;
    case 8:back=path('M-15 60L-59 141 61 140 23 63Z',red);torso=plate+head(horn,helm);front=hand+joint('claw',28,77,group('translate(40 122) rotate(14)',use('rare_dark_2'))+group('scale(-1 1)',hand));break;
    case 9:case 12:
      base=n===9?'':base;
      back=ring(0,54,42,lit)+mirror(joint('wing',-14,82,Array.from({length:5},(_,i)=>group('rotate('+(-i*12)+' -13 84)',path('M-13 84Q-69 77 -57 7L-13 65Z',n===9?metal:gold)+line('M-25 70L-53 23',lit,2))).join('')));
      torso=path('M-19 83L-38 132 0 147 34 133 20 83Z',body)+plate+head(crown,helm);front=mirror(hand)+joint('claw',-42,109,group('translate(-44 106) rotate(-12)',use(n===9?'apollo_bow':'athena_spear','scale(.87)')));break;
    case 10:back=ring(0,65,53,lit)+path('M-21 60L-60 141H64L16 49Z',black);torso=plate+head(crown,helm);front=mirror(hand)+joint('claw',-42,108,group('translate(-46 110) rotate(-10)',use('poseidon_trident')));break;
    case 11:back=mirror(wing+flames(-40,85,lit));torso=plate+head(horn+crown);front=mirror(hand)+joint('claw',-42,108,group('translate(-45 114)',use('ares_axe')));break;
    default:torso=plate+head();front=hand;
   }
   const scale=n===1?.79:n===4?.88:n>=10?1:.93;
   return svg(oval(80,148,59,8,'#0006','none')+group('translate(80 '+(149-149*scale)+') scale('+scale+')',base+joint('body',0,119,back+torso+front),'data-species="'+n+'"'),'0 0 160 160','monster-model');
 }
 function avatar(p){
   return {raceId:p.raceId,classId:p.classId,weaponSlot:p.weaponSlot?{weaponId:p.weaponSlot.weaponId}:null,equipment:(p.equipment||[]).map(k=>k?{tplId:k.tplId}:null)};
 }
 function portrait(p,trial){
   const id=trial?.weaponId||p.weaponSlot?.weaponId;
   return '<div class="fitting">'+hero(p,trial)+'<div><div class="eyebrow">'+(trial?'ลองสวม':'สวมใส่อยู่')+'</div><b>'+(weaponMap.get(id)?.name||'มือเปล่า')+'</b><div class="worn">'+(p.equipment||[]).map(e=>e?icon(e):'').join('')+'</div></div></div>';
 }
 function move(el,enemy=false){
   if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   for(const b of el.querySelectorAll('.swing,.claw,.jaw,.wing,.coil')){
     const a=b.classList.contains('swing')?67:b.classList.contains('jaw')?22:b.classList.contains('coil')?8:32;
     b.animate([{transform:'rotate(0deg)'},{transform:'rotate('+(-a*.55)+'deg)',offset:.28},{transform:'rotate('+a+'deg)',offset:.52},{transform:'rotate(0deg)'}],{duration:470,easing:'ease-in-out'});
   }
 }
 const book=document.createElement('dialog');book.className='codex';
 book.innerHTML='<header><strong>บันทึกหอคอย</strong><button aria-label="ปิด" autofocus>✕</button></header><div id="folio"></div><nav></nav><div id="shelves"></div>';
 document.body.append(book);
 book.querySelector('header button').onclick=()=>book.close();
 function open(tab=0){
   const names=[...MONSTER_NAMES,...BOSS_NAMES],p=(typeof Game!=='undefined'&&Game.state&&Game.state.player)?Game.state.player:{};
   const entries=[weapons.map(w=>w.id),items,names][tab];
   const list=book.querySelector('#shelves'),display=book.querySelector('#folio');
   const nav=book.querySelector('nav');
   nav.innerHTML=['อาวุธ','ไอเท็ม','ศัตรู'].map((t,i)=>'<button aria-pressed="'+(tab===i)+'">'+t+' '+[weapons.length,items.length,names.length][i]+'</button>').join('');
   Array.from(nav.children).forEach((b,i)=>b.onclick=()=>open(i));
   function pick(i){
     const id=entries[i],w=weaponMap.get(id),tpl=ITEM_TEMPLATES[id];
     const shape=tab===2?monster(id):w?hero(p,{weaponId:id}):(tpl&&tpl.type==='equip')?hero(p,{tplId:id}):icon(id,'big');
     const desc=w?((WEAPON_TIERS[w.tier]?.label||w.tier||'')+' · '+(ELEM_NAME[w.element]||'')+' · '+(w.ultimate?w.ultimate.name:'PWR '+w.power)):tpl?tpl.desc:(i>=10?'บอสประจำชั้น':'มอนสเตอร์');
     display.innerHTML='<div class="sample">'+shape+'</div><div><b>'+(w?.name||tpl?.name||id)+'</b><p>'+desc+'</p>'+(tab!==1||(tpl&&tpl.type==='equip')?'<button class="test-motion">ดูท่าโจมตี</button>':'')+'</div>';
     display.querySelector('button')?.addEventListener('click',()=>move(display));
     for(const [j,b] of Array.from(list.children).entries())b.setAttribute('aria-pressed',i===j);
   }
   list.innerHTML=entries.map((id,i)=>'<button>'+(tab===2?monster(id):icon(id))+'<span>'+(weaponMap.get(id)?.name||ITEM_TEMPLATES[id]?.name||id)+'</span></button>').join('');
   Array.from(list.children).forEach((b,i)=>b.onclick=()=>pick(i));
   pick(0);if(!book.open)book.showModal();list.scrollTop=0;
 }
 book.addEventListener('close',()=>{book.querySelector('#shelves').replaceChildren();book.querySelector('#folio').replaceChildren()});
 return {hero,monster,icon,avatar,portrait,move,open,items,weapons};
})();
window.Forge = Forge;

