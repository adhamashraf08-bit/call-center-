const XLSX = require('xlsx');

const wb = XLSX.utils.book_new();

// Call Center agents
const agents = ['rawdaa', 'yassmin', 'sama', 'sharook', 'nada', 'fatin', 'sami', 'ezz'];

// Moderators
const moderators = ['samira', 'doaa'];

// Month names and days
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

// Create sheets for each month - CALL CENTER
months.forEach(month => {
    // Build header - each agent has Shift, Orders, Sales
    const header = ['Date'];
    agents.forEach(agent => {
        header.push(`${agent} Shift`);
        header.push(`${agent} Orders`);
        header.push(`${agent} Sales`);
    });
    header.push('Total Orders');
    header.push('Total Sales');

    // Build data rows
    const rows = [header];
    for (let day = 1; day <= month.days; day++) {
        const date = `${day}-${month.short}-26`;
        const row = [date];
        // Empty cells for each agent (Shift, Orders, Sales)
        for (let i = 0; i < agents.length; i++) {
            row.push(''); // Shift
            row.push(''); // Orders
            row.push(''); // Sales
        }
        row.push(''); // Total Orders
        row.push(''); // Total Sales
        rows.push(row);
    }

    // Add TOTAL row at the bottom
    const totalRow = ['TOTAL'];
    for (let i = 0; i < agents.length; i++) {
        totalRow.push(''); // Shift (empty)
        totalRow.push(''); // Total Orders for this agent
        totalRow.push(''); // Total Sales for this agent
    }
    totalRow.push(''); // Grand Total Orders
    totalRow.push(''); // Grand Total Sales
    rows.push(totalRow);

    const ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, `CC ${month.short}`);
});

// Create sheets for each month - MOD
months.forEach(month => {
    // Build header - each moderator has Shift, Chats, Orders, Sales
    const header = ['Date'];
    moderators.forEach(mod => {
        header.push(`${mod} Shift`);
        header.push(`${mod} Chats`);
        header.push(`${mod} Orders`);
        header.push(`${mod} Sales`);
    });
    header.push('Total Chats');
    header.push('Total Orders');
    header.push('Total Sales');

    // Build data rows
    const rows = [header];
    for (let day = 1; day <= month.days; day++) {
        const date = `${day}-${month.short}-26`;
        const row = [date];
        // Empty cells for each moderator (Shift, Chats, Orders, Sales)
        for (let i = 0; i < moderators.length; i++) {
            row.push(''); // Shift
            row.push(''); // Chats
            row.push(''); // Orders
            row.push(''); // Sales
        }
        row.push(''); // Total Chats
        row.push(''); // Total Orders
        row.push(''); // Total Sales
        rows.push(row);
    }

    // Add TOTAL row at the bottom
    const totalRow = ['TOTAL'];
    for (let i = 0; i < moderators.length; i++) {
        totalRow.push(''); // Shift (empty)
        totalRow.push(''); // Total Chats for this mod
        totalRow.push(''); // Total Orders for this mod
        totalRow.push(''); // Total Sales for this mod
    }
    totalRow.push(''); // Grand Total Chats
    totalRow.push(''); // Grand Total Orders
    totalRow.push(''); // Grand Total Sales
    rows.push(totalRow);

    const ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, `MOD ${month.short}`);
});

// Write file
XLSX.writeFile(wb, 'Yearly_Template_IndividualShifts.xlsx');

console.log('✅ Template with individual Shift columns created!');
