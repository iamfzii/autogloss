const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'app', 'page.tsx');

try {
    let content = fs.readFileSync(filePath, 'utf8'); // Use utf8 explicitly
    // Replace markers simpler
    let index = 0;
    while (true) {
        const startMarker = content.indexOf('<<<<<<< HEAD', index);
        if (startMarker === -1) break;

        const midMarker = content.indexOf('=======', startMarker);
        if (midMarker === -1) break; // Should not happen if file is valid conflict

        const endMarker = content.indexOf('>>>>>>>', midMarker);
        if (endMarker === -1) break;

        // Find the end of the line for endMarker (hash)
        const endLine = content.indexOf('\n', endMarker);
        const endPos = endLine !== -1 ? endLine + 1 : content.length;

        console.log(`Found conflict at ${startMarker}`);

        // HEAD content is between startMarker + len and midMarker
        // But we need to handle the marker lines themselves.
        // StartMarker line: <<<<<<< HEAD\n
        // MidMarker line: =======\n
        // We want to keep content between StartMarker line end and MidMarker start.

        const startContent = content.indexOf('\n', startMarker) + 1;
        const midContentStart = midMarker;

        // Extracted HEAD content
        const headChunk = content.substring(startContent, midContentStart);

        // Construct new content:
        // Prefix (0 to startMarker) + headChunk + Suffix (endPos to end)

        const prefix = content.substring(0, startMarker);
        const suffix = content.substring(endPos);

        content = prefix + headChunk + suffix;

        // Update index to continue searching from where we left off (startMarker + headChunk length)
        index = startMarker + headChunk.length;
        console.log('Resolved one conflict.');
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Finished resolving conflicts.');

} catch (e) {
    console.error(e);
}
