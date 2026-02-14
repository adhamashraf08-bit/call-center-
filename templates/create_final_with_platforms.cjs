const XLSX = require('xlsx');

const wb = XLSX.utils.book_new();

const agents = ['rawdaa', 'yassmin', 'sama', 'sharook', 'nada', 'fatin', 'sami', 'ezz'];
const moderators = ['samira', 'doaa'];

const months = [
    { name: 'January', days: 31, short: 'Jan' },
    { name: 'February', days: 28, short: 'Feb' },
    { name: 'March', days: 31, short: 'Mar' },
    { name: 'April', days: 30, short: 'Apr' },
    { name: 'May', days: 31, short: 'May' },
    { name: 'June', days: 30, short: 'Jun' },
    { name: 'July', days: 31, short: 'Jul' },
    { name: 'August', days: 31, short: 'Aug' },
    { name: 'September', days: 30, short: 'Sep' },
    { name: 'October', days: 31, short: 'Oct' },
    { name: 'November', days: 30, short: 'Nov' },
    { name: 'December', days: 31, short: 'Dec' }
];

// Create Call Center sheets
months.forEach(month => {
    const header = ['Date'];
    agents.forEach(agent => {
        header.push(`${agent} Shift`);
        header.push(`${agent} Orders`);
        header.push(`${agent} Sales`);
    });
    header.push('Total Orders');
    header.push('Total Sales');

    const rows = [header];
    for (let day = 1; day <= month.days; day++) {
        const date = `${day}-${month.short}-26`;
        const row = [date];
        for (let i = 0; i < agents.length; i++) {
            row.push(''); // Shift
            row.push(''); // Orders
            row.push(''); // Sales
        }
        row.push(''); // Total Orders
        row.push(''); // Total Sales
        rows.push(row);
    }

    const totalRow = ['TOTAL'];
    for (let i = 0; i < agents.length; i++) {
        totalRow.push(''); // Shift
        totalRow.push(''); // Total Orders
        totalRow.push(''); // Total Sales
    }
    totalRow.push(''); // Grand Total Orders
    totalRow.push(''); // Grand Total Sales
    rows.push(totalRow);

    const ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, `CC ${month.short}`);
});

// Create Moderators sheets - WITH PLATFORM CHATS!
months.forEach(month => {
    const header = ['Date'];
    moderators.forEach(mod => {
        header.push(`${mod} Shift`);
        header.push(`${mod} Total Chats`);
        header.push(`${mod} Instagram Chats`);
        header.push(`${mod} Facebook Chats`);
        header.push(`${mod} WhatsApp Chats`);
        header.push(`${mod} Orders`);
        header.push(`${mod} Sales`);
    });
    header.push('Total Chats');
    header.push('Total Orders');
    header.push('Total Sales');

    const rows = [header];
    for (let day = 1; day <= month.days; day++) {
        const date = `${day}-${month.short}-26`;
        const row = [date];
        for (let i = 0; i < moderators.length; i++) {
            row.push(''); // Shift
            row.push(''); // Total Chats
            row.push(''); // Instagram Chats
            row.push(''); // Facebook Chats
            row.push(''); // WhatsApp Chats
            row.push(''); // Orders
            row.push(''); // Sales
        }
        row.push(''); // Total Chats
        row.push(''); // Total Orders
        row.push(''); // Total Sales
        rows.push(row);
    }

    const totalRow = ['TOTAL'];
    for (let i = 0; i < moderators.length; i++) {
        totalRow.push(''); // Shift
        totalRow.push(''); // Total Chats
        totalRow.push(''); // Instagram Chats
        totalRow.push(''); // Facebook Chats
        totalRow.push(''); // WhatsApp Chats
        totalRow.push(''); // Total Orders
        totalRow.push(''); // Total Sales
    }
    totalRow.push(''); // Grand Total Chats
    totalRow.push(''); // Grand Total Orders
    totalRow.push(''); // Grand Total Sales
    rows.push(totalRow);

    const ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, `MOD ${month.short}`);
});

XLSX.writeFile(wb, '../Final_Template_With_Platforms.xlsx');

console.log('✅ Created Final_Template_With_Platforms.xlsx');
console.log('📋 24 sheets (12 CC + 12 MOD)');
console.log('✨ Moderators now have Instagram/Facebook/WhatsApp Chats columns!');
