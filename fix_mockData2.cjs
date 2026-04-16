const fs = require('fs');
let content = fs.readFileSync('src/app/data/mockData.ts', 'utf-8');

// Replace lines that consist of spaces + "," with spaces + "},"
content = content.replace(/^(\s+),$/gm, "$1},");

fs.writeFileSync('src/app/data/mockData.ts', content, 'utf-8');
console.log('fixed');
