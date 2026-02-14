// Quick test to verify Excel parsing works
const XLSX = require('xlsx');

// Create a simple test file
const wb = XLSX.utils.book_new();

// Test Call Center sheet (Feb)
const ccData = [
    { Date: '1-Feb-26', 'rawdaa Shift': 'Morning', 'rawdaa Orders': 10, 'rawdaa Sales': 5000 },
    { Date: '2-Feb-26', 'rawdaa Shift': 'Morning', 'rawdaa Orders': 15, 'rawdaa Sales': 7500 }
];

const ws = XLSX.utils.json_to_sheet(ccData);
XLSX.utils.book_append_sheet(wb, ws, 'CC Feb');

// Write test file
XLSX.writeFile(wb, 'Test_Feb.xlsx');
console.log('✅ Created Test_Feb.xlsx');

// Now read it back
const testWb = XLSX.readFile('Test_Feb.xlsx');
console.log('\n📋 Sheet names:', Object.keys(testWb.Sheets));

// Find CC sheet
const ccSheetName = Object.keys(testWb.Sheets).find(name => name.startsWith('CC '));
console.log('🔍 Found CC sheet:', ccSheetName);

if (ccSheetName) {
    const data = XLSX.utils.sheet_to_json(testWb.Sheets[ccSheetName]);
    console.log('\n📊 Data:', JSON.stringify(data, null, 2));

    // Test parsing logic
    const firstRow = data[0];
    if (firstRow.Date) {
        console.log('✅ Detected COLUMN-based format (has Date column)');
        console.log('   Will aggregate data by agent...');
    } else if (firstRow.Name || firstRow.name) {
        console.log('✅ Detected ROW-based format (has Name column)');
    }
}
