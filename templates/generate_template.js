const XLSX = require('xlsx');

// Create workbook
const wb = XLSX.utils.book_new();

// Generate dates for Call Center sheet (31 days)
const callCenterData = [['Name', 'Shift', 'Date', 'Calls', 'Orders', 'Conversion Rate (%)', 'total sales']];
for (let i = 1; i <= 31; i++) {
    const date = `2026-02-${String(i).padStart(2, '0')}`;
    callCenterData.push(['', '', date, '', '', '', '']);
}

// Generate dates for MOD sheet (31 days)
const modData = [['Name', 'Shift', 'Date', 'total Chats', 'total Orders', 'Conversion Rate [%]', 'total sales', 'Instagram Chats', 'Instagram Orders', 'Facebook Chats', 'Facebook Orders', 'WhatsApp Chats', 'WhatsApp Orders']];
for (let i = 1; i <= 31; i++) {
    const date = `2026-02-${String(i).padStart(2, '0')}`;
    modData.push(['', '', date, '', '', '', '', '', '', '', '', '', '']);
}

// Create sheets
const ws1 = XLSX.utils.aoa_to_sheet(callCenterData);
const ws2 = XLSX.utils.aoa_to_sheet(modData);

// Add sheets to workbook
XLSX.utils.book_append_sheet(wb, ws1, 'CALL CENTER');
XLSX.utils.book_append_sheet(wb, ws2, 'MOD');

// Write file
XLSX.writeFile(wb, 'Performance_Template_with_Dates.xlsx');

console.log('✅ Template with sequential dates created!');
