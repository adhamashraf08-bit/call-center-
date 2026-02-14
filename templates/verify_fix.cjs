const XLSX = require('xlsx');
const path = require('path');

// Mocking the improved parsing logic from excelParser.ts
function detectAgents(allColumns) {
    const agentNames = new Set();
    const keywords = ['shift', 'order', 'sale', 'chat', 'call'];

    for (const col of allColumns) {
        const lowerCol = col.toLowerCase();
        for (const keyword of keywords) {
            if (lowerCol.includes(keyword)) {
                const parts = col.split(new RegExp(`(${keyword})`, 'i'));
                if (parts[0] && parts[0].trim()) {
                    const name = parts[0].trim();
                    // NEW LOGIC: Exclude "Total"
                    if (name.toLowerCase() === 'total' || name.toLowerCase().includes('total')) {
                        continue;
                    }
                    agentNames.add(name);
                    break;
                }
            }
        }
    }
    return Array.from(agentNames);
}

function detectSheets(allSheetNames, uploadMonth) {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const monthLong = monthNames[uploadMonth - 1].toLowerCase();
    const monthShort = monthLong.substring(0, 3);

    let agentsSheet = null;
    let moderatorsSheet = null;

    console.log(`Searching for month: ${monthLong} / ${monthShort}`);

    for (const sheetName of allSheetNames) {
        const lowerName = sheetName.toLowerCase();
        const isCallCenter = lowerName.includes('call') || lowerName.includes('cc') || lowerName.includes('agent');
        const isModerator = lowerName.includes('mod') || lowerName.includes('moderator');
        const isTargetMonth = lowerName.includes(monthLong) || lowerName.includes(monthShort);

        if (isCallCenter && isTargetMonth) {
            agentsSheet = sheetName;
            console.log(`✅ Found month-specific agents sheet: "${sheetName}"`);
        }
        if (isModerator && isTargetMonth) {
            moderatorsSheet = sheetName;
            console.log(`✅ Found month-specific moderators sheet: "${sheetName}"`);
        }
    }
    return { agentsSheet, moderatorsSheet };
}

// Test with Yearly_Template_2026_WithShifts.xlsx for February
const testFile = 'Yearly_Template_2026_WithShifts.xlsx';
const wb = XLSX.readFile(testFile);
const sheetNames = Object.keys(wb.Sheets);

console.log('--- Testing Sheet Detection (February) ---');
const detected = detectSheets(sheetNames, 2);
if (detected.agentsSheet === 'CC Feb' && detected.moderatorsSheet === 'MOD Feb') {
    console.log('✅ Sheet detection PASSED');
} else {
    console.log('❌ Sheet detection FAILED');
    console.log('Detected:', detected);
}

console.log('\n--- Testing Agent Detection (Excluding Total) ---');
const febCCData = XLSX.utils.sheet_to_json(wb.Sheets['CC Feb']);
if (febCCData.length > 0) {
    const cols = Object.keys(febCCData[0]);
    const agents = detectAgents(cols);
    console.log('Detected Agents:', agents);
    if (agents.includes('Total') || agents.some(a => a.toLowerCase().includes('total'))) {
        console.log('❌ Agent detection FAILED (Total not excluded)');
    } else {
        console.log('✅ Agent detection PASSED');
    }
}
