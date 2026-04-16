const fs = require('fs');
let file = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let content = fs.readFileSync(file, 'utf8');

// Fix the corrupted tag closings
content = content.replace(/onChange=\{\(event\) = disabled=\{isReadOnly\}>/g, 'onChange={(event) =>');
// Oh wait, one was `onChange={(event) = disabled={isReadOnly}> {` => `onChange={(event) => {`
content = content.replace(/onChange=\{\(event\) = disabled=\{isReadOnly\}> \{/g, 'onChange={(event) => {');

// Now let's just do a string replace for all <Input
// First, find all <Input and replace with <Input disabled={isReadOnly}
// Since we might have already tried this and failed, let's just carefully find <Input occurrences
content = content.replace(/<Input\s+id="menu-name"/g, '<Input disabled={isReadOnly} id="menu-name"');
content = content.replace(/<Input\s+id="menu-path"/g, '<Input disabled={isReadOnly} id="menu-path"');
content = content.replace(/<Input\s+id="external-link"/g, '<Input disabled={isReadOnly} id="external-link"');

fs.writeFileSync(file, content);
console.log('Fixed Inputs');
