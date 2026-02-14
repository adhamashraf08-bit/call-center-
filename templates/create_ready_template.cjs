const XLSX = require('xlsx');

const wb = XLSX.utils.book_new();

// Call Center sheet - ROW format (simple and guaranteed to work)
const callCenterData = [
    {
        Name: 'rawdaa',
        Calls: 100,
        Orders: 40,
        'Conversion Rate (%)': 40,
        'total sales': 12000,
        Shift: 'Morning',
        Date: '2026-02-13'
    },
    {
        Name: 'yassmin',
        Calls: 120,
        Orders: 48,
        'Conversion Rate (%)': 40,
        'total sales': 14400,
        Shift: 'Between',
        Date: '2026-02-13'
    },
    {
        Name: 'sama',
        Calls: 80,
        Orders: 32,
        'Conversion Rate (%)': 40,
        'total sales': 9600,
        Shift: 'Night',
        Date: '2026-02-13'
    }
];

// Moderators sheet - ROW format
const moderatorsData = [
    {
        Name: 'samira',
        'total Chats': 150,
        'total Orders': 60,
        'Conversion Rate (%)': 40,
        'total sales': 18000,
        Shift: 'Morning',
        Date: '2026-02-13',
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
        Shift: 'Between',
        Date: '2026-02-13',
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

XLSX.utils.book_append_sheet(wb, wsCC, 'Call Center');
XLSX.utils.book_append_sheet(wb, wsMod, 'Moderators');

// Save to Desktop
XLSX.writeFile(wb, '../Ready_To_Use_Template.xlsx');

console.log('✅ Created Ready_To_Use_Template.xlsx on Desktop!');
console.log('📋 Format: ROW-based (simple format)');
console.log('📊 Sheets: Call Center + Moderators');
console.log('✨ Ready to upload!');
