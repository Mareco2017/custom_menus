const fs = require('fs');
let file = 'src/app/components/MenuConfig/ConfigHistory.tsx';
let content = fs.readFileSync(file, 'utf8');

// Add props
content = content.replace(
  'export function ConfigHistory() {',
  'interface ConfigHistoryProps {\n  onRestore?: (historyId: string) => void;\n}\n\nexport function ConfigHistory({ onRestore }: ConfigHistoryProps) {'
);

// Call onRestore
content = content.replace(
  /<Button variant="outline" size="sm" className="gap-2">/g,
  '<Button variant="outline" size="sm" className="gap-2" onClick={() => onRestore && onRestore(history.history_id)}>'
);

fs.writeFileSync(file, content);
console.log('Fixed ConfigHistory');
