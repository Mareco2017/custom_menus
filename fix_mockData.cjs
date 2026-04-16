const fs = require('fs');
let content = fs.readFileSync('src/app/data/mockData.ts', 'utf8');

content = content.replace(
  `MenuConfigHistory \n} from '../types/menu';`,
  `MenuConfigHistory, MenuScheme \n} from '../types/menu';`
);

fs.writeFileSync('src/app/data/mockData.ts', content);
