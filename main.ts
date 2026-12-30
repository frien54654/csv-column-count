import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inputDirectory)[0];
const bytes = readFileSync(inputDirectory + '/' + name);
const counts = [];
const QUOTE = 34;
const COMMA = 44;
const NEWLINE = 10;
let fields = 1;
let insideQuotes = false;
for (let index = 0; index < bytes.length; index += 1) {
  const byte = bytes[index];
  if (byte === QUOTE) {
    if (insideQuotes && bytes[index + 1] === QUOTE) {
      index += 1;
    } else {
      insideQuotes = !insideQuotes;
    }
  } else if (byte === COMMA && !insideQuotes) {
    fields += 1;
  } else if (byte === NEWLINE) {
    counts.push(fields);
    fields = 1;
    insideQuotes = false;
  }
}
const outputName = name.replace(/\.in$/, '.out');
const result = counts.join('\n') + '\n';
writeFileSync(outputDirectory + '/' + outputName, result);
