const fs = require('fs');
const readline = require('readline');
const path = require('path');

const filePath = path.join(__dirname, 'app', 'page.tsx');
const tempPath = path.join(__dirname, 'app', 'page.tsx.tmp');

async function processLineByLine() {
    const fileStream = fs.createReadStream(filePath);

    const rl = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity
    });

    const output = fs.createWriteStream(tempPath);

    let state = 'NORMAL'; // NORMAL, HEAD, THEIRS

    for await (const line of rl) {
        if (line.startsWith('<<<<<<< HEAD')) {
            state = 'HEAD';
            continue; // Skip marker
        }
        if (line.startsWith('=======')) {
            state = 'THEIRS';
            continue; // Skip marker
        }
        if (line.startsWith('>>>>>>>')) {
            state = 'NORMAL';
            continue; // Skip marker
        }

        if (state === 'NORMAL' || state === 'HEAD') {
            output.write(line + '\n');
        }
    }

    output.end();

    output.on('finish', () => {
        fs.copyFileSync(tempPath, filePath);
        fs.unlinkSync(tempPath);
        console.log('Resolved conflicts line-by-line.');
    });
}

processLineByLine();
