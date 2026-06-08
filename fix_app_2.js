import fs from 'fs';
let content = fs.readFileSync('app/page.tsx', 'utf8');
content = content.replace(/useState\(true\);\\n/g, 'useState(true);\n');
content = content.replace(/useState\(true\);\\\\n/g, 'useState(true);\n');
// Also ensure handleTargetDigitsClick is valid inside App component
// wait, the regex to replace links was: '<Link href="/target-digits" className="block group focus:outline-none" onClick={handleTargetDigitsClick}>'
// wait, where was handleTargetDigitsClick defined? In the previous script it parsed fine but later compilation failed.
// Let's remove the literal \n
fs.writeFileSync('app/page.tsx', content);
