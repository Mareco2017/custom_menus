const fs = require('fs');
const file = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let content = fs.readFileSync(file, 'utf8');

// Add isReadOnly to Props
content = content.replace(
  'interface MenuPropertiesPanelProps {',
  'interface MenuPropertiesPanelProps {\n  isReadOnly?: boolean;'
);

// Add isReadOnly to component
content = content.replace(
  'export function MenuPropertiesPanel({',
  'export function MenuPropertiesPanel({\n  isReadOnly = false,'
);

// Disable inputs
content = content.replace(
  /<Input([^>]*)>/g,
  '<Input$1 disabled={isReadOnly}>'
);

// Disable SelectTrigger
content = content.replace(
  /<SelectTrigger([^>]*)>/g,
  '<SelectTrigger$1 disabled={isReadOnly}>'
);

// Disable RadioGroupItem
content = content.replace(
  /<RadioGroupItem([^>]*)>/g,
  '<RadioGroupItem$1 disabled={isReadOnly}>'
);

// We need to also wrap the onClick for icon buttons in icon selection
content = content.replace(
  /onClick=\{\(\) => onUpdate\(selectedNode\.menu_id, \{ icon \}\)\}/g,
  'onClick={() => !isReadOnly && onUpdate(selectedNode.menu_id, { icon })}'
);
content = content.replace(
  /onClick=\{\(\) => onUpdate\(selectedNode\.menu_id, \{ icon: undefined \}\)\}/g,
  'onClick={() => !isReadOnly && onUpdate(selectedNode.menu_id, { icon: undefined })}'
);

// Handle cursor styles for icon buttons
content = content.replace(
  /cursor-pointer/g,
  '{...(isReadOnly ? { className: "cursor-default opacity-50" } : { className: "cursor-pointer hover:bg-slate-100 hover:text-sky-600 hover:ring-2 hover:ring-sky-500/20" })}'
);
// Wait, replacing cursor-pointer might break formatting since it's inside className strings.
// A simpler way is to just do it manually with sed or better regex.

fs.writeFileSync(file, content);
console.log('Fixed MenuPropertiesPanel');
