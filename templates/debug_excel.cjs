// Debug script to test all Excel files and see parsing results
const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

// Find all .xlsx files
const dir = __dirname;
const xlsxFiles = fs.readdirSync(dir).filter(f => f.endsWith('.xlsx'));
console.log('📁 Found Excel files:', xlsxFiles.join(', '));
console.log('='.repeat(80));

for (const file of xlsxFiles) {
    console.log(`\n${'='.repeat(80)}`);
    console.log(`📊 FILE: ${file}`);
    console.log('='.repeat(80));

    const wb = XLSX.readFile(path.join(dir, file));
    const sheetNames = Object.keys(wb.Sheets);
    console.log(`📋 Sheets: [${sheetNames.join(', ')}]`);

    for (const sheetName of sheetNames) {
        console.log(`\n  --- Sheet: "${sheetName}" ---`);
        const data = XLSX.utils.sheet_to_json(wb.Sheets[sheetName]);
        console.log(`  Rows: ${data.length}`);

        if (data.length > 0) {
            const firstRow = data[0];
            const columns = Object.keys(firstRow);
            console.log(`  Columns (${columns.length}): ${columns.join(' | ')}`);
            console.log(`  First row:`, JSON.stringify(firstRow, null, 2).substring(0, 500));

            // Check auto-detect logic
            const hasNameColumn = firstRow.Name || firstRow.name;
            const hasCallsColumn = firstRow.Calls || firstRow.calls;
            const hasChatsColumn = firstRow.Chats || firstRow.chats || firstRow['total Chats'];
            const hasDateColumn = firstRow.Date || firstRow.date;

            console.log(`  Has Name: ${!!hasNameColumn}`);
            console.log(`  Has Calls: ${!!hasCallsColumn}`);
            console.log(`  Has Chats: ${!!hasChatsColumn}`);
            console.log(`  Has Date: ${!!hasDateColumn}`);

            // Sheet name detection
            const lowerName = sheetName.toLowerCase();
            const isCallCenter = lowerName.includes('call') || lowerName.includes('cc') || lowerName.includes('agent');
            const isModerator = lowerName.includes('mod') || lowerName.includes('moderator');
            console.log(`  Detected as Call Center: ${isCallCenter}`);
            console.log(`  Detected as Moderator: ${isModerator}`);

            if (!isCallCenter && !isModerator) {
                console.log(`  ⚠️  Sheet name "${sheetName}" NOT detected as either!`);
            }

            // Would it parse as row-based or column-based?
            if (hasNameColumn && hasCallsColumn) {
                console.log(`  → Would parse as: ROW-based agents`);
            } else if (hasNameColumn && hasChatsColumn) {
                console.log(`  → Would parse as: ROW-based moderators`);
            } else if (hasDateColumn) {
                console.log(`  → Would parse as: COLUMN-based (has Date)`);
            } else {
                console.log(`  → ⚠️ UNKNOWN FORMAT - fallback to ROW-based`);
                console.log(`  → This is likely the PROBLEM! Columns don't match expected patterns.`);
            }

            // Show all rows if few
            if (data.length <= 5) {
                console.log(`  All data:`, JSON.stringify(data, null, 2));
            } else {
                console.log(`  Last row:`, JSON.stringify(data[data.length - 1], null, 2).substring(0, 500));
            }
        } else {
            console.log(`  ⚠️ EMPTY SHEET!`);
        }
    }
}
