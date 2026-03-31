const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Match method blocks WITH their leading annotations
const METHOD_BLOCK_REGEX = /^( *)((?:@\w+(?:\([^)]*\))?\s*)*)(public|protected|private)(\s+\S+\s+\w+\s*\([^)]*\)\s*(?:throws\s+[\w,\s]+)?)\s*\{/gm;

function getExistingJavaDoc(content, matchIndex) {
  const before = content.substring(0, matchIndex).trimEnd();
  if (!before.endsWith('*/')) return null;

  const closeIdx = before.lastIndexOf('*/');
  const openIdx = before.lastIndexOf('/**');
  if (openIdx === -1) return null;

  return {
    text: before.substring(openIdx, closeIdx + 2),
    start: openIdx,
    end: closeIdx + 2
  };
}

function patchJavaDoc(existingDoc, methodSignature, indent) {
  const paramRegex = /\(([^)]*)\)/;
  const paramMatch = methodSignature.match(paramRegex);
  const params = paramMatch && paramMatch[1].trim()
    ? paramMatch[1].split(',').map(p => p.trim().split(/\s+/).pop())
    : [];

  const insertions = [];

  params.forEach(param => {
    if (param && !existingDoc.text.includes(`@param ${param}`)) {
      insertions.push(`${indent} * @param ${param} TODO`);
    }
  });

  if (!methodSignature.includes(' void ') && !existingDoc.text.includes('@return')) {
    insertions.push(`${indent} * @return TODO`);
  }

  if (insertions.length === 0) return null;

  const lastStarSlash = existingDoc.text.lastIndexOf('*/');
  const beforeClose = existingDoc.text.substring(0, lastStarSlash).replace(/\s+$/, '');
  return beforeClose + '\n' + insertions.join('\n') + '\n' + indent + ' */';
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
  let content = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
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
    const existingDoc = getExistingJavaDoc(content, m.index);

    if (!existingDoc) {
      // No javadoc — generate a full one
      const javadoc = buildJavaDoc(m.signature, m.indent);
      content = content.substring(0, m.index) + javadoc + '\n' + content.substring(m.index);
      modified = true;
    } else {
      // Existing javadoc — patch any missing @param / @return tags
      const patched = patchJavaDoc(existingDoc, m.signature, m.indent);
      if (patched) {
        content = content.substring(0, existingDoc.start) + patched + content.substring(existingDoc.end);
        modified = true;
      }
    }
  }

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ Updated: ${filePath}`);
  }
}

function run(rootDir) {
  const normalizedRoot = rootDir.replace(/\\/g, '/');
  const files = glob.sync(`${normalizedRoot}/**/*.java`, { ignore: '**/test/**' });
  console.log(`Found ${files.length} Java files...`);
  files.forEach(processFile);
  console.log('Done!');
}

run(process.argv[2] || './src');
