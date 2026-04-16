const fs = require('fs');
let content = fs.readFileSync('src/app/data/mockData.ts', 'utf-8');

// The places are specifically:
// 'en-US': '...' ,
// pool_item: true ,
// 'zh-CN': '...' ,
content = content.replace(/' ,/g, "' },");
content = content.replace(/true ,/g, "true },");

// Fix line 114: `  }  ,` -> `  },`
content = content.replace(/  }  ,/g, "  },");

// Fix role config where it was `    } ,` or something
content = content.replace(/    } ,/g, "    },");

fs.writeFileSync('src/app/data/mockData.ts', content, 'utf-8');
console.log('fixed');
