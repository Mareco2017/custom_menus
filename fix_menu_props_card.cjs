const fs = require('fs');
const file = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let content = fs.readFileSync(file, 'utf8');

// Fix the corrupted Input fields
content = content.replace(
  /onChange=\{\(event\) = disabled=\{isReadOnly\}> \{/g,
  'onChange={(event) => {'
);
// I also added disabled={isReadOnly} at the end of the line, which means the tag was closed but wait, my regex was:
// /<Input([^>]*)>/g  which matched `<Input ... >` and added ` disabled={isReadOnly}>`.
// But `<Input ... >` doesn't match `<Input ... onChange={() => ...}>` because `>` is in `=>`.
// So it matched `<Input ... onChange={(event) =` and then added ` disabled={isReadOnly}>`.
// Let me just restore the file manually. I'll search for `disabled={isReadOnly}>` that was inserted wrongly.

// Let's do a more robust fix.
// It's probably easier to just replace all `disabled={isReadOnly}>` with `>` inside `<Input`. But wait, I want it to be disabled!
