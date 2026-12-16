const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const pwaGainExpRegex = /    gainExp\([\s\S]*?    this\.save\(\);\r?\n  \},\r?\n/;
html = html.replace(pwaGainExpRegex, '');

const gameDefaultStateRegex = /  defaultState\(\)\{\r?\n    return \{ player:null, globalWish: JSON\.parse\(localStorage\.getItem\('demonTowerWish'\)\|\|'null'\), party:\{\}, pendingBoss:null \};\r?\n  \},/;

const gameGainExpCode = `  gainExp(amount) {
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
  },`;

if(html.match(gameDefaultStateRegex)) {
    html = html.replace(gameDefaultStateRegex, gameGainExpCode + '\n$&');
    fs.writeFileSync('index.html', html);
    console.log('Fixed gainExp location!');
} else {
    console.log('Failed to find Game object');
}
