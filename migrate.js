const fs = require('fs');
const path = require('path');

const dir = path.join(process.cwd(), 'src/components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (content.includes("import locales from '../locales/uk.json';")) {
    content = content.replace("import locales from '../locales/uk.json';", "import { getContent } from '../lib/content';");
    content = content.replace(/export default function\s+(\w+)\s*\(\)\s*\{/, "export default async function $1() {\n  const locales = await getContent();");
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${file}`);
  }
}
