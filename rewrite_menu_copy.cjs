const fs = require('fs');

let code = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

// 1. Add state for selectedIds
code = code.replace(
  `const [selectedSchemeId, setSelectedSchemeId] = useState<string | null>(null);`,
  `const [selectedSchemeId, setSelectedSchemeId] = useState<string | null>(null);\n  const [selectedIds, setSelectedIds] = useState<string[]>([]);`
);

// 2. Add header checkbox logic
code = code.replace(
  /<TableHead className="w-12 text-center rounded-l-md"><Checkbox className="border-gray-300 data-\[state=checked\]:bg-\[#52b992\] data-\[state=checked\]:border-\[#52b992\]" \/><\/TableHead>/,
  `<TableHead className="w-12 text-center rounded-l-md">
                  <Checkbox 
                    className="border-gray-300 data-[state=checked]:bg-[#52b992] data-[state=checked]:border-[#52b992]" 
                    checked={schemes.length > 0 && selectedIds.length === schemes.length}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedIds(schemes.map(s => s.scheme_id));
                      } else {
                        setSelectedIds([]);
                      }
                    }}
                  />
                </TableHead>`
);

// 3. Add row checkbox logic
code = code.replace(
  /<TableCell className="text-center py-5"><Checkbox className="border-gray-300 data-\[state=checked\]:bg-\[#52b992\] data-\[state=checked\]:border-\[#52b992\]" \/><\/TableCell>/g,
  `<TableCell className="text-center py-5">
                    <Checkbox 
                      className="border-gray-300 data-[state=checked]:bg-[#52b992] data-[state=checked]:border-[#52b992]" 
                      checked={selectedIds.includes(scheme.scheme_id)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedIds([...selectedIds, scheme.scheme_id]);
                        } else {
                          setSelectedIds(selectedIds.filter(id => id !== scheme.scheme_id));
                        }
                      }}
                    />
                  </TableCell>`
);

// 4. Remove Upload/Download, add Copy button
const oldButtons = `<Button 
            className="bg-[#52b992] hover:bg-[#43a17e] text-white h-9 px-5 rounded-md shadow-none font-normal" 
            onClick={handleCreateClick}
          >
            <Plus className="w-4 h-4 mr-1.5" />
            新增
          </Button>
          <Button 
            className="bg-[#52b992] hover:bg-[#43a17e] text-white h-9 px-5 rounded-md shadow-none font-normal"
          >
            <Upload className="w-4 h-4 mr-1.5" />
            导入
          </Button>
          <Button 
            className="bg-[#52b992] hover:bg-[#43a17e] text-white h-9 px-5 rounded-md shadow-none font-normal"
          >
            <Download className="w-4 h-4 mr-1.5" />
            导出
          </Button>`;

const newButtons = `<Button 
            className="bg-[#52b992] hover:bg-[#43a17e] text-white h-9 px-5 rounded-md shadow-none font-normal" 
            onClick={handleCreateClick}
          >
            <Plus className="w-4 h-4 mr-1.5" />
            新增
          </Button>
          <Button 
            className="bg-[#52b992] hover:bg-[#43a17e] text-white h-9 px-5 rounded-md shadow-none font-normal disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => handleCopyClick(selectedIds[0])}
            disabled={selectedIds.length !== 1}
            title={selectedIds.length !== 1 ? "请勾选一条要复制的方案" : "复制方案"}
          >
            <Copy className="w-4 h-4 mr-1.5" />
            复制
          </Button>`;

code = code.replace(oldButtons, newButtons);

// 5. Remove the copy icon from the table actions
const oldCopyIcon = `<Copy 
                        className="w-[18px] h-[18px] text-gray-400 cursor-pointer hover:opacity-80 transition-opacity" 
                        onClick={() => handleCopyClick(scheme.scheme_id)} 
                      />`;
const newCopyIcon = ``;
code = code.replace(oldCopyIcon, newCopyIcon);

// also remove Upload, Download from the top imports if they are unused
code = code.replace('Upload, Download', '');

fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', code);
