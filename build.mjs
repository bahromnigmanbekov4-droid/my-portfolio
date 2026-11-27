import { mkdir, copyFile, readFile } from 'node:fs/promises';
const files = ['index.html', 'style.css', 'script.js', 'feedback.js', 'assets/brand.png', 'assets/bahrom.jpg', 'assets/openai.svg', 'assets/claude.svg', 'assets/canva.svg', 'assets/figma.svg', 'assets/uzer7.png', 'assets/uzcinma.jpg', 'assets/granit.jpg', 'assets/devroom.jpg'];
await mkdir('dist/assets', { recursive: true });
for (const file of files) {
 const content = await readFile(file);
 if (!content.length) throw new Error(`${file} is empty`);
 await copyFile(file, `dist/${file}`);
}
console.log('Build successful: dist/ is ready for Vercel.');
