const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Match method blocks WITH their leading annotations
const METHOD_BLOCK_REGEX = /^( *)((?:@[\w()"', =\n]+\s*)*)(public|protected|private)(\s+\S+\s+\w+\s*\([^)]*\)\s*(?:throws\s+[\w,\s]+)?)\s*\{/gm;

function hasJavaDoc(content, matchIndex) {
  const before = content.substring(0, matchIndex).trimEnd();
  return before.endsWith('*/');
}

function buildJavaDoc(methodSignature, indent) {
  const paramRegex = /\(([^)]*)\)/;
  const paramMatch = methodSignature.match(paramRegex);
  const params = paramMatch && paramMatch[1].trim()
    ? paramMatch[1].split(',').map(p => p.trim().split(/\s+/).pop())
    : [];

  const lines = [`${indent}/**`, `${indent} * TODO: Add description.`];

  params.forEach(param => {
    if (param) lines.push(`${indent} * @param ${param} TODO`);
  });

  // Add @return if not void
  if (!methodSignature.includes(' void ')) {
    lines.push(`${indent} * @return TODO`);
  }

  lines.push(`${indent} */`);
  return lines.join('\n');
}

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  const matches = [];

  // Collect all matches first (avoid index shifting during replace)
  let match;
  METHOD_BLOCK_REGEX.lastIndex = 0;
  while ((match = METHOD_BLOCK_REGEX.exec(content)) !== null) {
    matches.push({
      index: match.index,
      full: match[0],
      indent: match[1],
      annotations: match[2],
      signature: match[3] + match[4]
    });
  }

  // Process in reverse to preserve indices
  for (let i = matches.length - 1; i >= 0; i--) {
    const m = matches[i];
    if (!hasJavaDoc(content, m.index)) {
      const javadoc = buildJavaDoc(m.signature, m.indent);
      content = content.substring(0, m.index) + javadoc + '\n' + content.substring(m.index);
      modified = true;
    }
  }

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ Updated: ${filePath}`);
  }
}

function run(rootDir) {
  const files = glob.sync(`${rootDir}/**/*.java`, { ignore: '**/test/**' });
  console.log(`Found ${files.length} Java files...`);
  files.forEach(processFile);
  console.log('Done!');
}

run(process.argv[2] || './src');
