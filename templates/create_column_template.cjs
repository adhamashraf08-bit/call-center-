const XLSX = require('xlsx');

const wb = XLSX.utils.book_new();

// Call Center agents
const agents = ['rawdaa', 'yassmin', 'sama', 'sharook', 'nada', 'fatin', 'sami', 'ezz'];

// Build Call Center header
const ccHeader = ['Date'];
agents.forEach(agent => {
    ccHeader.push(`${agent} Orders`);
    ccHeader.push(`${agent} Sales`);
});
ccHeader.push('Total Orders');
ccHeader.push('Total Sales');

// Build Call Center data rows (31 days)
const ccRows = [ccHeader];
for (let day = 1; day <= 31; day++) {
    const date = `${day}-Jan-26`;
    const row = [date];
    // Add empty cells for each agent's orders and sales
    for (let i = 0; i < agents.length; i++) {
        row.push(''); // Orders
        row.push(''); // Sales
    }
    row.push(''); // Total Orders
    row.push(''); // Total Sales
    ccRows.push(row);
}

// Moderators
const moderators = ['samira', 'doaa'];

// Build MOD header
const modHeader = ['Date'];
moderators.forEach(mod => {
    modHeader.push(`${mod} Chats`);
    modHeader.push(`${mod} Orders`);
    modHeader.push(`${mod} Sales`);
});
modHeader.push('Total Chats');
modHeader.push('Total Orders');
modHeader.push('Total Sales');

// Build MOD data rows (31 days)
const modRows = [modHeader];
for (let day = 1; day <= 31; day++) {
    const date = `${day}-Jan-26`;
    const row = [date];
    // Add empty cells for each moderator's data
    for (let i = 0; i < moderators.length; i++) {
        row.push(''); // Chats
        row.push(''); // Orders
        row.push(''); // Sales
    }
    row.push(''); // Total Chats
    row.push(''); // Total Orders
    row.push(''); // Total Sales
    modRows.push(row);
}

// Create sheets
const ws1 = XLSX.utils.aoa_to_sheet(ccRows);
const ws2 = XLSX.utils.aoa_to_sheet(modRows);

// Add sheets to workbook
XLSX.utils.book_append_sheet(wb, ws1, 'CALL CENTER');
XLSX.utils.book_append_sheet(wb, ws2, 'MOD');

// Write file
XLSX.writeFile(wb, 'Template_ByColumns.xlsx');

console.log('✅ Template with column structure created!');
