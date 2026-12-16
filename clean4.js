const fs = require('fs');
let lines = fs.readFileSync('index.html', 'utf8').split('\n');
const toDelete = [];

const p1 = lines.findIndex(l => l.includes('<div class="screen" id="screen-server-pvp-screen">'));
const p1b = lines.findIndex(l => l.includes('<!-- ============ ONLINE PVP LOBBY'));
const p2 = lines.findIndex(l => l.includes('<!-- ============ HUB / TOWN ============ -->'));

if (p1 !== -1 && p2 !== -1) {
    let start = p1b !== -1 && p1b < p1 ? p1b : p1;
    toDelete.push([start, p2 - 1]);
}

let remaining = [];
for (let i = 0; i < lines.length; i++) {
    let del = false;
    for (let j = 0; j < toDelete.length; j++) {
        if (i >= toDelete[j][0] && i <= toDelete[j][1]) {
            del = true;
            break;
        }
    }
    if (!del) remaining.push(lines[i]);
}

fs.writeFileSync('index.html', remaining.join('\n'));
console.log('Deleted PVP UI blocks');
