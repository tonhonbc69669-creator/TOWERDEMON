const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Replace grantWeapon logic
const grantWeaponRegex = /if\s*\(isGodly\)\{\s*const existing[\s\S]*?return true;\s*\}\s*\}/;
const grantWeaponReplacement = `if(isGodly){
    const equipped = p.weaponSlot && p.weaponSlot.tier==='godly' && p.weaponSlot.weaponId===weaponId;
    if(equipped && p.weaponSlot.awaken>=GODLY_AWAKEN_MAX){
        p.gold += 50;
        Game.save();
        LootPopup.push({icHtml:weaponIconHtml(w.ic, weaponId, 'big'), tag:'🌟 อาวุธเทพ Tier สูงสุด!', name:\`\${w.name} (\${w.nameEn})\`, msg:\`สุ่มได้อาวุธที่ปลุกพลังตันแล้ว — ได้รับทองคำชดเชย 50🪙 แทน\`});
        return true;
    }
  }`;

if (html.match(grantWeaponRegex)) {
  html = html.replace(grantWeaponRegex, grantWeaponReplacement);
  console.log('Modified grantWeapon successfully');
} else {
  console.log('Failed to match grantWeaponRegex');
}

// 2. Add upgrade UI to openWeaponSlotDetail
const detailUIRegex = /\$\{isGodly && awaken<GODLY_AWAKEN_MAX \? `<p class="small-text" style="color:var\(--gold\);">💡 สุ่มอาวุธนี้ซ้ำจากกาชาเพื่อปลุกพลังต่อได้อีก!<\/p>` : ''\}/g;
const detailUIReplacement = `\${isGodly && awaken<GODLY_AWAKEN_MAX ? (()=>{
          const dupes = Game.state.player.inventory.filter(it=>it&&it.isWeapon&&it.tier==='godly'&&it.weaponId===w.id).length;
          const canUpgrade = dupes >= 1 && Game.state.player.gold >= 5000;
          return \`<div class="divider"></div><p class="small-text"><b>✨ ตีบวกอาวุธเทพ:</b> ใช้อาวุธเทพชิ้นเดียวกันในกระเป๋า 1 ชิ้น และทอง 5,000🪙<br>(มีวัตถุดิบ \${dupes} ชิ้น, มีทอง \${Game.state.player.gold}🪙)</p>
          <button class="btn primary" \${!canUpgrade?'disabled':''} onclick="Inventory.upgradeWeaponSlot()">✨ ตีบวกอาวุธ (+1 Tier)</button>\`;
        })() : ''}`;

if (html.match(detailUIRegex)) {
  html = html.replace(detailUIRegex, detailUIReplacement);
  console.log('Modified openWeaponSlotDetail UI successfully');
} else {
  console.log('Failed to match detailUIRegex');
}

// 3. Add upgradeWeaponSlot() to Inventory
const upgradeFn = `  upgradeWeaponSlot(){
    const p = Game.state.player; if(!p.weaponSlot || p.weaponSlot.tier!=='godly') return;
    const w = getWeaponData(p.weaponSlot.tier, p.weaponSlot.weaponId); if(!w) return;
    if(p.weaponSlot.awaken >= GODLY_AWAKEN_MAX){ Toast.show('ถึงระดับสูงสุดแล้ว!'); return; }
    
    if(p.gold < 5000){ Toast.show('ทองไม่พอตีบวก (ต้องใช้ 5,000)'); return; }
    const dupeIdx = p.inventory.findIndex(it=>it&&it.isWeapon&&it.tier==='godly'&&it.weaponId===p.weaponSlot.weaponId);
    if(dupeIdx < 0){ Toast.show('ไม่มีวัตถุดิบ (อาวุธเทพชิ้นเดียวกัน) ในกระเป๋า'); return; }
    
    // Deduct
    p.gold -= 5000;
    p.inventory.splice(dupeIdx, 1);
    
    // Unwind old stat boost
    if(w.statBoost){
      const oldBoost = weaponStatBoostFor(p.weaponSlot, w);
      Object.keys(oldBoost).forEach(k=>{ if(k==='hp'){ p.maxHp-=oldBoost.hp; p.hp=Math.min(p.hp,p.maxHp); } else p[k]-=oldBoost[k]; });
    }
    
    // Awaken +1
    p.weaponSlot.awaken = (p.weaponSlot.awaken||1) + 1;
    
    // Apply new stat boost
    if(w.statBoost){
      const newBoost = weaponStatBoostFor(p.weaponSlot, w);
      Object.keys(newBoost).forEach(k=>{ if(k==='hp'){ p.maxHp+=newBoost.hp; p.hp+=newBoost.hp; } else p[k]+=newBoost[k]; });
    }
    
    Game.save();
    Toast.show(\`✨ ตีบวกสำเร็จ! \${w.name} ขึ้นเป็น Tier \${p.weaponSlot.awaken}\`);
    this.openWeaponSlotDetail();
  },
`;

const inventoryRegex = /unequipWeapon\(\)\{/;
if (html.match(inventoryRegex)) {
  html = html.replace(inventoryRegex, upgradeFn + '\n  unequipWeapon(){');
  console.log('Added upgradeWeaponSlot successfully');
} else {
  console.log('Failed to match inventoryRegex');
}

fs.writeFileSync('index.html', html);
console.log('Update complete!');
