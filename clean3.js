const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

content = content.replace(/if\(!ServerAuth\.token\)\{.*?return; \}/g, '');
content = content.replace(/if\(id==='char-create' && !ServerAuth\.token\)\{.*?id='server-login'; \}/g, '');

content = content.split('\n').filter(line => {
    if(line.includes("UI.goto('server-login')")) return false;
    if(line.includes("ServerAuth.setDemoDeck()")) return false;
    return true;
}).join('\n');

fs.writeFileSync('index.html', content);
