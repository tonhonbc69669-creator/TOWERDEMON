const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const gainExpRegex = /while\(p\.exp >= p\.maxExp\) \{[\s\S]*?levelsGained\+\+;\r?\n    \}/;

const gainExpReplacement = `while(p.exp >= p.maxExp) {
      p.exp -= p.maxExp;
      p.level = (p.level||1) + 1;
      p.maxExp = p.level * 100; // EXP requirement scales up with level
      p.gold += 100; // Give 100 gold instead of stats
      p.hp = p.maxHp; // Still heal to full
      leveledUp = true;
      levelsGained++;
    }`;

html = html.replace(gainExpRegex, gainExpReplacement);

const popupRegex = /msg:`สเตตัสพุ่งทะยาน: HP สูงสุด \+\$\{levelsGained\*5\}, ATK \+\$\{levelsGained\}, MAG \+\$\{levelsGained\}, LUK \+\$\{levelsGained\} และฟื้นฟู HP เต็มหลอด!`/;
const popupReplacement = `msg:\`คุณได้รับทองคำ +\${levelsGained*100}🪙 และฟื้นฟู HP จนเต็มหลอด!\``;

html = html.replace(popupRegex, popupReplacement);

fs.writeFileSync('index.html', html);
console.log('Level up logic updated!');
