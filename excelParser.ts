import { Agent, Moderator } from './types';

/**
 * Universal ROW-based parser - works with ANY column names
 */
export function parseRowBasedAgents(data: any[]): Agent[] {
    console.log('✅ Using ROW-based parser for agents');
    console.log(`📊 Found ${data.length} rows`);

    return data.map((row, index) => {
        // Find columns by checking common variations
        const getName = () => {
            if (row.Name) return row.Name;
            if (row.name) return row.name;
            if (row.NAME) return row.NAME;
            return `Agent ${index + 1}`;
        };

        const getCalls = () => {
            if (row.Calls) return Number(row.Calls);
            if (row.calls) return Number(row.calls);
            if (row.CALLS) return Number(row.CALLS);
            return 0;
        };

        const getOrders = () => {
            if (row.Orders) return Number(row.Orders);
            if (row.orders) return Number(row.orders);
            if (row.ORDERS) return Number(row.ORDERS);
            return 0;
        };

        const getSales = () => {
            const keys = ['total sales', 'Sales', 'sales', 'SALES', 'Revenue', 'revenue'];
            for (const key of keys) {
                if (row[key]) return Number(row[key]);
            }
            return 0;
        };

        const getShift = () => {
            if (row.Shift) return row.Shift;
            if (row.shift) return row.shift;
            if (row.SHIFT) return row.SHIFT;
            return undefined;
        };

        const getDate = () => {
            if (row.Date) return row.Date;
            if (row.date) return row.date;
            if (row.DATE) return row.DATE;
            return undefined;
        };

        const calls = getCalls();
        const orders = getOrders();
        const conversionRate = row['Conversion Rate (%)'] || row['Conversion Rate'] ||
            (calls > 0 ? (orders / calls) * 100 : 0);

        const agent = {
            id: `agent-${index + 1}`,
            name: getName(),
            calls: calls,
            orders: orders,
            conversionRate: Number(conversionRate) / 100,
            totalSales: getSales(),
            shift: getShift(),
            date: getDate()
        };

        console.log(`  Agent: ${agent.name}, Calls=${agent.calls}, Orders=${agent.orders}, Sales=${agent.totalSales}`);
        return agent;
    });
}

/**
 * Universal COLUMN-based parser - auto-detects agent columns
 */
export function parseColumnBasedAgents(data: any[]): Agent[] {
    console.log('✅ Using COLUMN-based parser for agents');
    console.log('Rows to process:', data.length);

    if (data.length === 0) return [];

    const firstRow = data[0];
    const allColumns = Object.keys(firstRow);
    console.log('📋 Total columns:', allColumns.length);
    console.log('📋 First 20 columns:', allColumns.slice(0, 20).join(', '));

    // Find all unique agent names - VERY FLEXIBLE REGEX
    const agentNames = new Set<string>();
    const keywords = ['shift', 'order', 'sale', 'chat', 'call'];

    for (const col of allColumns) {
        const lowerCol = col.toLowerCase();

        // Try to find keyword in column name
        for (const keyword of keywords) {
            if (lowerCol.includes(keyword)) {
                // Extract everything before the keyword
                const parts = col.split(new RegExp(`(${keyword})`, 'i'));
                if (parts[0] && parts[0].trim()) {
                    const name = parts[0].trim();
                    // Exclude "Total" or similar summary columns
                    if (name.toLowerCase() === 'total' || name.toLowerCase().includes('total')) {
                        continue;
                    }
                    console.log(`  ✓ Found: "${col}" → "${name}"`);
                    agentNames.add(name);
                    break; // Found match, move to next column
                }
            }
        }
    }

    const agents = Array.from(agentNames);
    console.log('🔍 Total unique agents detected:', agents.length);
    console.log('🔍 Agent names:', agents.join(', '));

    if (agents.length === 0) {
        console.error('❌ NO AGENTS DETECTED! Check your column names!');
        console.log('Sample columns for debugging:', allColumns.slice(0, 10));
        return [];
    }

    return agents.map(agentName => {
        let totalOrders = 0;
        let totalSales = 0;
        let lastShift = '';
        let lastDate = '';

        data.forEach(row => {
            if (row.Date && row.Date !== 'TOTAL') {
                // Find columns for this agent (case-insensitive)
                let orders = 0;
                let sales = 0;
                let shift = '';

                for (const col of allColumns) {
                    const lowerCol = col.toLowerCase();
                    const lowerAgent = agentName.toLowerCase();

                    if (lowerCol.includes(lowerAgent)) {
                        if (lowerCol.includes('order')) {
                            orders = Number(row[col] || 0);
                        } else if (lowerCol.includes('sale')) {
                            sales = Number(row[col] || 0);
                        } else if (lowerCol.includes('shift')) {
                            shift = row[col] || '';
                        }
                    }
                }

                totalOrders += orders;
                totalSales += sales;
                if (shift) lastShift = shift;
                if (row.Date) lastDate = row.Date;
            }
        });

        const totalCalls = Math.round(totalOrders / 0.4);

        console.log(`  ${agentName}: Orders=${totalOrders}, Sales=${totalSales}, Calls=${totalCalls}`);

        return {
            id: `agent-${agentName}`,
            name: agentName,
            calls: totalCalls,
            orders: totalOrders,
            conversionRate: totalCalls > 0 ? totalOrders / totalCalls : 0,
            totalSales: totalSales,
            shift: lastShift,
            date: lastDate
        };
    }).filter(agent => agent.orders > 0 || agent.totalSales > 0);
}

/**
 * Universal ROW-based moderators parser
 */
export function parseRowBasedModerators(data: any[]): Moderator[] {
    console.log('✅ Using ROW-based parser for moderators');

    return data.map((row, index) => ({
        id: `mod-${index + 1}`,
        name: row.Name || row.name || `Moderator ${index + 1}`,
        chats: Number(row['total Chats'] || row.Chats || row.chats || 0),
        orders: Number(row['total Orders'] || row.Orders || row.orders || 0),
        conversionRate: Number(row['Conversion Rate [%]'] || row['Conversion Rate (%)'] || row['Conversion Rate'] || 0) / 100,
        totalSales: Number(row['total sales'] || row.Sales || row.sales || 0),
        shift: row.Shift || row.shift,
        date: row.Date || row.date,
        platforms: {
            instagram: {
                chats: Number(row['Instagram Chats'] || 0),
                orders: Number(row['Instagram Orders'] || 0)
            },
            facebook: {
                chats: Number(row['Facebook Chats'] || 0),
                orders: Number(row['Facebook Orders'] || 0)
            },
            whatsapp: {
                chats: Number(row['WhatsApp Chats'] || row['WhatsApp Chats'] || 0),
                orders: Number(row['WhatsApp Orders'] || 0)
            }
        }
    }));
}

/**
 * Universal COLUMN-based moderators parser
 */
export function parseColumnBasedModerators(data: any[]): Moderator[] {
    console.log('✅ Using COLUMN-based parser for moderators');

    if (data.length === 0) return [];

    const firstRow = data[0];
    const allColumns = Object.keys(firstRow);

    // Auto-detect moderator names - FLEXIBLE SEARCH
    const modNames = new Set<string>();
    const keywords = ['shift', 'order', 'sale', 'chat', 'call'];

    for (const col of allColumns) {
        const lowerCol = col.toLowerCase();
        for (const keyword of keywords) {
            if (lowerCol.includes(keyword)) {
                const parts = col.split(new RegExp(`(${keyword})`, 'i'));
                if (parts[0] && parts[0].trim()) {
                    const name = parts[0].trim();
                    // Exclude "Total" or similar summary columns
                    if (name.toLowerCase() === 'total' || name.toLowerCase().includes('total')) {
                        continue;
                    }
                    modNames.add(name);
                    break;
                }
            }
        }
    }

    const moderators = Array.from(modNames);
    console.log('🔍 Detected moderators:', moderators.join(', '));

    return moderators.map(modName => {
        let totalChats = 0;
        let totalOrders = 0;
        let totalSales = 0;
        let lastShift = '';
        let lastDate = '';
        let instagramChats = 0;
        let facebookChats = 0;
        let whatsappChats = 0;

        data.forEach(row => {
            if (row.Date && row.Date !== 'TOTAL') {
                for (const col of allColumns) {
                    const lowerCol = col.toLowerCase();
                    const lowerMod = modName.toLowerCase();

                    if (lowerCol.includes(lowerMod)) {
                        if (lowerCol.includes('total') && lowerCol.includes('chat')) {
                            totalChats += Number(row[col] || 0);
                        } else if (lowerCol.includes('chat')) {
                            const val = Number(row[col] || 0);
                            if (lowerCol.includes('insta')) instagramChats += val;
                            else if (lowerCol.includes('face')) facebookChats += val;
                            else if (lowerCol.includes('whats')) whatsappChats += val;
                        } else if (lowerCol.includes('order')) {
                            totalOrders += Number(row[col] || 0);
                        } else if (lowerCol.includes('sale')) {
                            totalSales += Number(row[col] || 0);
                        } else if (lowerCol.includes('shift')) {
                            lastShift = row[col] || lastShift;
                        }
                    }
                }
                if (row.Date) lastDate = row.Date;
            }
        });

        // If no explicit total chats, sum platforms
        if (totalChats === 0) {
            totalChats = instagramChats + facebookChats + whatsappChats;
        }

        return {
            id: `mod-${modName}`,
            name: modName,
            chats: totalChats,
            orders: totalOrders,
            conversionRate: totalChats > 0 ? totalOrders / totalChats : 0,
            totalSales: totalSales,
            shift: lastShift,
            date: lastDate,
            platforms: {
                instagram: {
                    chats: instagramChats,
                    orders: Math.round(instagramChats * (totalOrders / totalChats || 0))
                },
                facebook: {
                    chats: facebookChats,
                    orders: Math.round(facebookChats * (totalOrders / totalChats || 0))
                },
                whatsapp: {
                    chats: whatsappChats,
                    orders: Math.round(whatsappChats * (totalOrders / totalChats || 0))
                }
            }
        };
    }).filter(mod => mod.orders > 0 || mod.totalSales > 0 || mod.chats > 0);
}

/**
 * Smart auto-detect and parse
 */
export function parseAgents(data: any[]): Agent[] {
    if (!data || data.length === 0) {
        console.warn('⚠️ No data provided');
        return [];
    }

    const firstRow = data[0];
    console.log('🔍 Auto-detecting format for agents...');

    const hasNameColumn = firstRow.Name || firstRow.name;
    const hasCallsColumn = firstRow.Calls || firstRow.calls;
    const hasDateColumn = firstRow.Date || firstRow.date;

    if (hasNameColumn && hasCallsColumn) {
        console.log('→ ROW-based format');
        return parseRowBasedAgents(data);
    }

    if (hasDateColumn) {
        console.log('→ COLUMN-based format');
        return parseColumnBasedAgents(data);
    }

    console.warn('⚠️ Unknown format, trying ROW-based');
    return parseRowBasedAgents(data);
}

export function parseModerators(data: any[]): Moderator[] {
    if (!data || data.length === 0) {
        console.warn('⚠️ No data provided');
        return [];
    }

    const firstRow = data[0];
    console.log('🔍 Auto-detecting format for moderators...');

    const hasNameColumn = firstRow.Name || firstRow.name;
    const hasChatsColumn = firstRow.Chats || firstRow.chats || firstRow['total Chats'];
    const hasDateColumn = firstRow.Date || firstRow.date;

    if (hasNameColumn && hasChatsColumn) {
        console.log('→ ROW-based format');
        return parseRowBasedModerators(data);
    }

    if (hasDateColumn) {
        console.log('→ COLUMN-based format');
        return parseColumnBasedModerators(data);
    }

    console.warn('⚠️ Unknown format, trying ROW-based');
    return parseRowBasedModerators(data);
}
