const fs = require('fs');
let content = fs.readFileSync('src/app/data/mockData.ts', 'utf-8');

// Replace `  ,` with `  },` in the roles object
content = content.replace(/    }\n  ,/g, "    }\n  },");

// Also there was `  ,` around lines 1971-1974 for `mockMenuDesignerConfig`
content = content.replace(/      }\n    ]\n  ,/g, "      }\n    ]\n  },");

fs.writeFileSync('src/app/data/mockData.ts', content, 'utf-8');
console.log('fixed');
