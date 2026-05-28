const fs = require('fs');
const path = require('path');

const files = [
    'stage1-lessons.js', 'stage2-lessons.js', 'stage3-lessons.js',
    'stage4-lessons.js', 'stage5-lessons.js', 'stage6-lessons.js',
    'stage7-lessons.js', 'stage8-lessons.js', 'stage9-lessons.js',
    'stage10-lessons.js'
];

files.forEach(file => {
    const fullPath = path.join('js/data', file);
    if (!fs.existsSync(fullPath)) return;
    const content = fs.readFileSync(fullPath, 'utf8');
    
    const parts = content.split("id: 's");
    parts.shift(); // Remove the part before the first ID
    
    parts.forEach(part => {
        const idMatch = part.match(/^(\d+_l\d+)'/);
        const id = idMatch ? "s" + idMatch[1] : 'unknown';
        
        // Count 'explain' types until the next lesson or end of string
        // We can just count in the whole part since each part is one lesson
        const explainCount = (part.match(/type: 'explain'/g) || []).length;
        
        if (explainCount < 4) {
            console.log(`File: ${file}, Lesson: ${id}, Explain Slides: ${explainCount}`);
        }
    });
});
