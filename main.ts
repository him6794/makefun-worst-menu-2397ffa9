import { writeFileSync, mkdirSync } from 'node:fs';

// One English menu description: an otherwise appealing dish made comically unappetizing.
// Gate: at most 140 characters.
const LINE =
  'Grilled salmon over charred leek with lemon beurre blanc — caught by a man named Gerald, who has since stopped answering his phone.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
