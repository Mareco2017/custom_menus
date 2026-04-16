const fs = require('fs');
let content = fs.readFileSync('src/app/data/mockData.ts', 'utf-8');

// The sequence `  }\n  },` should be `  }\n  ,`
content = content.replace(/  }\n  },/g, "  }\n  ,");

fs.writeFileSync('src/app/data/mockData.ts', content, 'utf-8');
console.log('fixed');
