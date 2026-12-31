// Writes targets.json (equipment codes and photo counts) from the game's data.js.
// Runs before every deploy. The code must match equipmentCode() in app.js.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function equipmentCode(name) {
    let hash = 2166136261; // FNV-1a
    for (const char of name) {
        hash ^= char.codePointAt(0);
        hash = Math.imul(hash, 16777619) >>> 0;
    }
    return (hash % 36 ** 6).toString(36).padStart(6, '0');
}

const source = fs.readFileSync(path.join(__dirname, '..', 'data.js'), 'utf8');
const game = { window: {} };
vm.runInNewContext(source, game);
const equipment = game.window.equipmentData;
const targets = equipment.map(eq => ({ code: equipmentCode(eq.name), photos: Math.min(eq.images?.length || 1, 10) }));

if (targets.length < 100 || targets.some(t => !t.photos)) throw new Error('data.js looks incomplete');
if (new Set(targets.map(t => t.code)).size !== targets.length) throw new Error('Two items share a code');
fs.writeFileSync(path.join(__dirname, 'targets.json'), JSON.stringify(targets));
console.log(`targets.json: ${targets.length} items`);
