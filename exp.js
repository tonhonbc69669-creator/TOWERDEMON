const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Initial State
const charCreateRegex = /name, raceId:race\.id, classId:cls\.id, level:1, floorTraining:1, floorDemon:1,/;
const charCreateRep = "name, raceId:race.id, classId:cls.id, level:1, exp:0, maxExp:100, floorTraining:1, floorDemon:1,";
if(html.match(charCreateRegex)) {
    html = html.replace(charCreateRegex, charCreateRep);
    console.log('Init state replaced');
}

// 2. Add Game.gainExp
const gameInitRegex = /init\(\)\{/;
const gainExpCode = `  gainExp(amount) {
    if(!this.state.player) return;
    const p = this.state.player;
    if(p.exp===undefined) p.exp=0;
    if(p.maxExp===undefined) p.maxExp = (p.level||1)*100;
    p.exp += amount;
    let leveledUp = false;
    let levelsGained = 0;
    while(p.exp >= p.maxExp) {
      p.exp -= p.maxExp;
      p.level = (p.level||1) + 1;
      p.maxExp = p.level * 100;
      p.maxHp += 5;
      p.atk += 1;
      p.mag += 1;
      p.luk += 1;
      p.hp = p.maxHp; // Full heal
      leveledUp = true;
      levelsGained++;
    }
    if(leveledUp) {
      LootPopup.push({icHtml:'<div style="font-size:36px">🌟</div>', tag:'LEVEL UP!', name:\`เลเวลอัปเป็น Lv.\${p.level}!\`, msg:\`สเตตัสพุ่งทะยาน: HP สูงสุด +\${levelsGained*5}, ATK +\${levelsGained}, MAG +\${levelsGained}, LUK +\${levelsGained} และฟื้นฟู HP เต็มหลอด!\`});
    }
    this.save();
  },
`;
if(html.match(gameInitRegex)) {
    html = html.replace(gameInitRegex, gainExpCode + '  init(){');
    console.log('gainExp added');
}

// 3. Render.hub
const hubHpRegex = /<div class="hpbar-wrap"><div class="hpbar" style="width:\$\{pct\(p\.hp,p\.maxHp\)\}%"><\/div>\s*<div class="hpbar-label">\$\{p\.hp\} \/ \$\{p\.maxHp\} HP<\/div><\/div>/;
const hubHpRep = `<div class="hpbar-wrap"><div class="hpbar" style="width:\${pct(p.hp,p.maxHp)}%"></div>
        <div class="hpbar-label">\${p.hp} / \${p.maxHp} HP</div></div>
      <div class="hpbar-wrap" style="margin-top:4px;"><div class="hpbar" style="background:#3b82f6; width:\${pct(p.exp||0,p.maxExp||100)}%"></div>
        <div class="hpbar-label">\${p.exp||0} / \${p.maxExp||(p.level*100)||100} EXP</div></div>`;
if(html.match(hubHpRegex)) {
    html = html.replace(hubHpRegex, hubHpRep);
    console.log('Hub EXP bar added');
}

// 4. Combat.onMonsterDefeated
const onMonsterDefeatedRegex = /p\.gold \+= goldGain;\s*this\._log\('sys', \`🪙 ได้รับทองคำ \$\{goldGain\}\`\);/;
const onMonsterDefeatedRep = `p.gold += goldGain;
    this._log('sys', \`🪙 ได้รับทองคำ \${goldGain}\`);
    const expGain = Math.floor(floor * 5) + 10;
    Game.gainExp(expGain);
    this._log('sys', \`✨ ได้รับ EXP +\${expGain}\`);`;
if(html.match(onMonsterDefeatedRegex)) {
    html = html.replace(onMonsterDefeatedRegex, onMonsterDefeatedRep);
    console.log('Combat EXP logic added');
}

fs.writeFileSync('index.html', html);
console.log('Done!');
