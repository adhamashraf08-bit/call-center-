const XLSX = require('xlsx');

// Create test data - COLUMN format
const ccData = [
    {
        Date: '1-Feb-26',
        'rawdaa Shift': 'Morning',
        'rawdaa Orders': 15,
        'rawdaa Sales': 4500,
        'yassmin Shift': 'Between',
        'yassmin Orders': 20,
        'yassmin Sales': 6000
    },
    {
        Date: '2-Feb-26',
        'rawdaa Shift': 'Morning',
        'rawdaa Orders': 18,
        'rawdaa Sales': 5400,
        'yassmin Shift': 'Between',
        'yassmin Orders': 22,
        'yassmin Sales': 6600
    }
];

const modData = [
    {
        Date: '1-Feb-26',
        'samira Shift': 'Morning',
        'samira Total Chats': 50,
        'samira Instagram Chats': 30,
        'samira Facebook Chats': 15,
        'samira WhatsApp Chats': 5,
        'samira Orders': 20,
        'samira Sales': 6000,
        'doaa Shift': 'Night',
        'doaa Total Chats': 40,
        'doaa Instagram Chats': 20,
        'doaa Facebook Chats': 15,
        'doaa WhatsApp Chats': 5,
        'doaa Orders': 16,
        'doaa Sales': 4800
    },
    {
        Date: '2-Feb-26',
        'samira Shift': 'Morning',
        'samira Total Chats': 55,
        'samira Instagram Chats': 35,
        'samira Facebook Chats': 15,
        'samira WhatsApp Chats': 5,
        'samira Orders': 22,
        'samira Sales': 6600,
        'doaa Shift': 'Night',
        'doaa Total Chats': 45,
        'doaa Instagram Chats': 25,
        'doaa Facebook Chats': 15,
        'doaa WhatsApp Chats': 5,
        'doaa Orders': 18,
        'doaa Sales': 5400
    }
];

// Create Excel file
const wb = XLSX.utils.book_new();
const wsCC = XLSX.utils.json_to_sheet(ccData);
const wsMod = XLSX.utils.json_to_sheet(modData);

XLSX.utils.book_append_sheet(wb, wsCC, 'CC Feb');
XLSX.utils.book_append_sheet(wb, wsMod, 'MOD Feb');

XLSX.writeFile(wb, '../Test_Upload.xlsx');

console.log('✅ Created Test_Upload.xlsx on Desktop');
console.log('📊 Call Center: 2 days of rawdaa & yassmin data');
console.log('📊 Moderators: 2 days with platform chats for samira & doaa');
console.log('🚀 Ready to upload!');
