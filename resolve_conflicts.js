const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'app', 'page.tsx');

try {
    let content = fs.readFileSync(filePath, 'utf8');
    console.log(`Read ${content.length} bytes from ${filePath}`);

    // Regex to find merge conflicts and keep HEAD
    // format: <<<<<<< HEAD ... ======= ... >>>>>>> hash
    // We use [\s\S]*? for multi-line non-greedy match
    const conflictRegex = /<<<<<<< HEAD([\s\S]*?)=======([\s\S]*?)>>>>>>> [a-f0-9]+/g;

    let matchCount = 0;
    const newContent = content.replace(conflictRegex, (match, headContent, theirContent) => {
        matchCount++;
        console.log(`Resolving conflict #${matchCount}`);
        return headContent.trim() ? headContent : ''; // Keep HEAD, handle empty if needed. 
        // Actually, usually we want to keep exactly what's in HEAD, preserving newlines?
        // headContent includes the newline after HEAD? No, strict matching depends.
        // Let's adjust regex.
    });

    // Better regex to preserve formatting
    // <<<<<<< HEAD\n content \n=======\n

    const betterContent = content.replace(/<<<<<<< HEAD\r?\n([\s\S]*?)\r?\n=======\r?\n([\s\S]*?)>>>>>>> [a-f0-9]+/g, '$1');

    // Also handle case where it might be end of file or different spacing
    // Let's stick to the first regex but be careful with groups.
    // The first regex capture group 1 is the content of HEAD.

    const finalContent = content.replace(/<<<<<<< HEAD\r?\n([\s\S]*?)\r?\n=======\r?\n([\s\S]*?)\r?\n>>>>>>> [a-f0-9]+/g, (match, p1) => {
        matchCount++;
        return p1;
    });

    if (matchCount > 0) {
        fs.writeFileSync(filePath, finalContent, 'utf8');
        console.log(`Successfully resolved ${matchCount} conflicts in ${filePath}`);
    } else {
        console.log('No conflicts found (or regex mismatch).');
        // regex might fail if line endings are weird.
        // Let's try a simpler line-by-line approach if regex fails?
        // Regex is risky with large files.
    }

} catch (err) {
    console.error('Error:', err);
}
