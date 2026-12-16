const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

const str1 = "if(!ServerAuth.token){ Toast.show('ต้องเข้าสู่ระบบกลางก่อนถึงจะสร้างตัวละครได้'); this.goto('server-login'); return; }";
const str2 = "if(id==='char-create' && !ServerAuth.token){ Toast.show('ต้องเข้าสู่ระบบกลางก่อนถึงจะสร้างตัวละครได้'); id='server-login'; }";
const str3 = "onclick=\"ServerAuth.logoutFromHub()\"";

content = content.split('\n').filter(line => {
    if(line.includes(str1)) return false;
    if(line.includes(str2)) return false;
    if(line.includes(str3)) return false;
    return true;
}).join('\n');

fs.writeFileSync('index.html', content);
