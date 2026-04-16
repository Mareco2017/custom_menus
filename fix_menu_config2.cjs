const fs = require('fs');
let file = 'src/app/pages/MenuConfig.tsx';
let content = fs.readFileSync(file, 'utf8');

// Import mockConfigHistory
content = content.replace(
  "import { MenuPropertiesPanel } from '../components/MenuConfig/MenuPropertiesPanel';",
  "import { MenuPropertiesPanel } from '../components/MenuConfig/MenuPropertiesPanel';\nimport { mockConfigHistory } from '../data/mockData';"
);

// Destructure restoreHistory
content = content.replace(
  'saveConfig,\n    restoreDefault,',
  'saveConfig,\n    restoreHistory,\n    restoreDefault,'
);

// Add onRestore handler to <ConfigHistory />
const restoreHandler = `
  const handleRestore = (historyId: string) => {
    const history = mockConfigHistory.find(h => h.history_id === historyId);
    if (history) {
      // Cast the snapshot to DesignerTree as mockData has slightly different types sometimes but should be compatible
      restoreHistory(history.snapshot as any);
      setShowHistory(false);
      setIsEditMode(true); // maybe enter edit mode upon restore? or just view mode? Let's stay in view mode but it becomes "current"
    }
  };
`;
// Insert handler
content = content.replace(
  'const handleDragStart = (menuId: string) => {',
  restoreHandler + '\n  const handleDragStart = (menuId: string) => {'
);

// Update <ConfigHistory />
content = content.replace(
  '<ConfigHistory />',
  '<ConfigHistory onRestore={handleRestore} />'
);

fs.writeFileSync(file, content);
console.log('Fixed MenuConfig part 2');
