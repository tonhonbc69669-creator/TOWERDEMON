const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const target = "if(id==='trade-screen') Render.tradeList();\n    Music.playForScreen(id);";
const replacement = `if(id==='trade-screen') Render.tradeList();
    if(id==='title'){
      const hasSave = !!Game.state.player;
      const newBtns = document.getElementById('title-buttons-new');
      const orb = document.getElementById('title-orb-returning');
      if(newBtns) newBtns.style.display = hasSave ? 'none' : 'block';
      if(orb) orb.style.display = hasSave ? 'block' : 'none';
    }
    Music.playForScreen(id);`;

html = html.replace(target, replacement);

fs.writeFileSync('index.html', html);
console.log('Fix applied successfully!');
