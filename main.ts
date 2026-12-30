import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inputDirectory)[0];
const bytes = readFileSync(inputDirectory + '/' + name);
const counts = [];
let fields = 1;
let insideQuotes = false;
for (let index = 0; index < bytes.length; index += 1) {
  const byte = bytes[index];
  if (byte === 34) {
    if (insideQuotes && bytes[index + 1] === 34) {
      index += 1;
    } else {
      insideQuotes = !insideQuotes;
    }
  } else if (byte === 44 && !insideQuotes) {
    fields += 1;
  } else if (byte === 10) {
    counts.push(fields);
    fields = 1;
    insideQuotes = false;
  }
}
writeFileSync(outputDirectory + '/' + name.replace(/\.in$/, '.out'), counts.join('\n') + '\n');
