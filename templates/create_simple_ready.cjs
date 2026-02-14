const XLSX = require('xlsx');

const wb = XLSX.utils.book_new();

// Call Center - ROW format (simple)
const callCenterData = [
    {
        Name: 'rawdaa',
        Calls: 100,
        Orders: 40,
        'Conversion Rate (%)': 40,
        'total sales': 12000,
        Shift: 'morning',
        Date: '1-Feb-26'
    },
    {
        Name: 'yassmin',
        Calls: 120,
        Orders: 48,
        'Conversion Rate (%)': 40,
        'total sales': 14400,
        Shift: 'morning',
        Date: '1-Feb-26'
    },
    {
        Name: 'sama',
        Calls: 90,
        Orders: 36,
        'Conversion Rate (%)': 40,
        'total sales': 10800,
        Shift: 'between',
        Date: '2-Feb-26'
    },
    {
        Name: 'sharook',
        Calls: 110,
        Orders: 44,
        'Conversion Rate (%)': 40,
        'total sales': 13200,
        Shift: 'between',
        Date: '2-Feb-26'
    },
    {
        Name: 'nada',
        Calls: 85,
        Orders: 34,
        'Conversion Rate (%)': 40,
        'total sales': 10200,
        Shift: 'night',
        Date: '3-Feb-26'
    }
];

// Moderators - ROW format
const moderatorsData = [
    {
        Name: 'samira',
        'total Chats': 150,
        'total Orders': 60,
        'Conversion Rate (%)': 40,
        'total sales': 18000,
        Shift: 'morning',
        Date: '1-Feb-26',
        'Instagram Chats': 80,
        'Instagram Orders': 35,
        'Facebook Chats': 40,
        'Facebook Orders': 15,
        'WhatsApp Chats': 30,
        'WhatsApp Orders': 10
    },
    {
        Name: 'doaa',
        'total Chats': 180,
        'total Orders': 72,
        'Conversion Rate (%)': 40,
        'total sales': 21600,
        Shift: 'between',
        Date: '2-Feb-26',
        'Instagram Chats': 100,
        'Instagram Orders': 42,
        'Facebook Chats': 50,
        'Facebook Orders': 20,
        'WhatsApp Chats': 30,
        'WhatsApp Orders': 10
    }
];

// Create sheets
const wsCC = XLSX.utils.json_to_sheet(callCenterData);
const wsMod = XLSX.utils.json_to_sheet(moderatorsData);

XLSX.utils.book_append_sheet(wb, wsCC, 'CALL CENTER');
XLSX.utils.book_append_sheet(wb, wsMod, 'MOD');

// Save to Desktop
XLSX.writeFile(wb, '../Simple_Upload_Ready.xlsx');

console.log('✅ Created Simple_Upload_Ready.xlsx on Desktop!');
console.log('📋 Format: ROW-based (simple format)');
console.log('📊 Call Center: 5 agents with sample data');
console.log('📊 Moderators: 2 moderators with platform breakdowns');
console.log('✨ Ready to upload to February 2026!');
