const fs = require('fs');
const path = require('path');
// Monday crashes the review with meetings and no instructions.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), '★☆☆☆☆ Monday: arrived uninvited, brought meetings, left no instructions.\n', 'utf8');
