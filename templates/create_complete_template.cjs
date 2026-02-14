const XLSX = require('xlsx');

const wb = XLSX.utils.book_new();

// Call Center agents names
const agents = ['rawdaa', 'yassmin', 'sama', 'sharook', 'nada', 'fatin', 'sami', 'ezz'];

// Moderators names
const moderators = ['samira', 'doaa'];

// Create Call Center sheet with names and dates
const callCenterRows = [['Name', 'Shift', 'Date', 'Calls', 'Orders', 'Conversion Rate (%)', 'total sales']];

for (let day = 1; day <= 31; day++) {
    const date = `2026-02-${day.toString().padStart(2, '0')}`;
    const agentIndex = (day - 1) % agents.length;
    const agentName = agents[agentIndex];
    callCenterRows.push([agentName, '', date, '', '', '', '']);
}

// Create MOD sheet with moderator names and dates
const modRows = [['Name', 'Shift', 'Date', 'total Chats', 'total Orders', 'Conversion Rate [%]', 'total sales', 'Instagram Chats', 'Instagram Orders', 'Facebook Chats', 'Facebook Orders', 'WhatsApp Chats', 'WhatsApp Orders']];

for (let day = 1; day <= 31; day++) {
    const date = `2026-02-${day.toString().padStart(2, '0')}`;
    const modIndex = (day - 1) % moderators.length;
    const modName = moderators[modIndex];
    modRows.push([modName, '', date, '', '', '', '', '', '', '', '', '', '']);
}

const ws1 = XLSX.utils.aoa_to_sheet(callCenterRows);
const ws2 = XLSX.utils.aoa_to_sheet(modRows);

XLSX.utils.book_append_sheet(wb, ws1, 'CALL CENTER');
XLSX.utils.book_append_sheet(wb, ws2, 'MOD');

XLSX.writeFile(wb, 'Complete_Template_Ready.xlsx');

console.log('✅ Complete template with all names ready!');
