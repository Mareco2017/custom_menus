const fs = require('fs');

let content = fs.readFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', 'utf8');

const emptyPlaceholder = `<div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-8 text-center my-2">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm">
                  <Layers3 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-slate-800">建立导航骨架</h3>
                <p className="mt-1.5 text-xs text-slate-500">
                  新建菜单，或直接从左侧功能拖入此处。
                </p>
              </div>`;

const newEmptyPlaceholder = `<div 
                className={\`rounded-xl border border-dashed px-6 py-8 text-center my-2 transition-all \${activeDropTarget === dropTargetKey({position: 'root-end'}) ? 'border-sky-400 bg-sky-50' : 'border-slate-200 bg-slate-50/60'}\`}
                onDragOver={(e) => {
                  if (dragPayload && canDropAt({position: 'root-end'})) {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = dragPayload.type === 'pool' ? 'copy' : 'move';
                    onDropTargetChange(dropTargetKey({position: 'root-end'}));
                  }
                }}
                onDrop={(e) => {
                  if (dragPayload && canDropAt({position: 'root-end'})) {
                    e.preventDefault();
                    onDropToTree({position: 'root-end'});
                    onDropTargetChange(null);
                  }
                }}
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm">
                  <Layers3 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-slate-800">建立导航骨架</h3>
                <p className="mt-1.5 text-xs text-slate-500">
                  新建菜单，或直接从左侧功能拖入此处。
                </p>
              </div>`;

content = content.replace(emptyPlaceholder, newEmptyPlaceholder);

fs.writeFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', content);
