const fs = require('fs');
const lines = fs.readFileSync('index.html', 'utf8').split('\n');
const toDelete = [];

function findLine(str, start = 0) {
    for (let i = start; i < lines.length; i++) {
        if (lines[i].includes(str)) return i;
    }
    return -1;
}

const p1 = findLine('<script src="https://accounts.google.com/gsi/client"');
if (p1 !== -1) toDelete.push([p1, p1]);

const p2 = findLine('id="title-login-gate"');
if (p2 !== -1) toDelete.push([p2, p2 + 3]);

const p3 = findLine('<!-- ============ SERVER LOGIN');
const p4 = findLine('<!-- ============ ONLINE PVP LOBBY', p3);
if (p3 !== -1 && p4 !== -1) {
    // Actually wait, screen-server-pvp is inside ONLINE PVP LOBBY. Let's delete until <!-- ============ SETTINGS ============ --> or similar.
    // Let's just use lines numbers I got earlier if it's easier, or delete by exact tags.
}
