const XLSX = require('xlsx');

const wb = XLSX.utils.book_new();

const callCenterRows = [['Name', 'Shift', 'Date', 'Calls', 'Orders', 'Conversion Rate (%)', 'total sales']];
for (let day = 1; day <= 31; day++) {
    callCenterRows.push(['', '', `2026-02-${day.toString().padStart(2, '0')}`, '', '', '', '']);
}

const modRows = [['Name', 'Shift', 'Date', 'total Chats', 'total Orders', 'Conversion Rate [%]', 'total sales', 'Instagram Chats', 'Instagram Orders', 'Facebook Chats', 'Facebook Orders', 'WhatsApp Chats', 'WhatsApp Orders']];
for (let day = 1; day <= 31; day++) {
    modRows.push(['', '', `2026-02-${day.toString().padStart(2, '0')}`, '', '', '', '', '', '', '', '', '', '']);
}

const ws1 = XLSX.utils.aoa_to_sheet(callCenterRows);
const ws2 = XLSX.utils.aoa_to_sheet(modRows);

XLSX.utils.book_append_sheet(wb, ws1, 'CALL CENTER');
XLSX.utils.book_append_sheet(wb, ws2, 'MOD');

XLSX.writeFile(wb, 'Performance_Template_with_Dates.xlsx');

console.log('Done!');
