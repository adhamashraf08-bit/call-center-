# Excel Template Guide

## Required Structure

Your Excel file **must** contain two sheets with these exact names:

### Sheet 1: "CALL CENTER"

| Name | Calls | Orders | Conversion Rate (%) | total sales |
|------|-------|--------|---------------------|-------------|
| Ahmed | 100 | 45 | 45.00 | 15000 |
| Sara | 85 | 30 | 35.29 | 12000 |
| Mohamed | 120 | 50 | 41.67 | 18000 |

**Required Columns:**
- `Name` - Agent name (text)
- `Calls` - Number of calls (number)
- `Orders` - Number of orders (number)
- `Conversion Rate (%)` - Percentage as number (e.g., 45.00 for 45%)
- `total sales` - Revenue/Sales (number)

---

### Sheet 2: "MOD"

| Name | total Chats | total Orders | Conversion Rate [%] | total sales | Instagram Chats | Instagram Orders | Facebook Chats | Facebook Orders | WhatsApp Chats | WhatsApp Orders |
|------|-------------|--------------|---------------------|-------------|-----------------|------------------|----------------|-----------------|----------------|-----------------|
| Layla | 250 | 75 | 30.00 | 25000 | 100 | 30 | 80 | 25 | 70 | 20 |
| Nour | 300 | 90 | 30.00 | 30000 | 120 | 40 | 100 | 30 | 80 | 20 |

**Required Columns:**
- `Name` - Moderator name (text)
- `total Chats` - Total chats across all platforms (number)
- `total Orders` - Total orders (number)
- `Conversion Rate [%]` - Percentage as number (e.g., 30.00 for 30%)
- `total sales` - Revenue/Sales (number)
- `Instagram Chats` - Instagram chats (number)
- `Instagram Orders` - Instagram orders (number)
- `Facebook Chats` - Facebook chats (number)
- `Facebook Orders` - Facebook orders (number)
- `WhatsApp Chats` - WhatsApp chats (number)
- `WhatsApp Orders` - WhatsApp orders (number)

---

## Important Notes

⚠️ **Sheet Names Must Match Exactly:**
- First sheet: `CALL CENTER` (with space, all caps)
- Second sheet: `MOD` (all caps)

⚠️ **Column Headers Must Match Exactly:**
- Case-sensitive
- Include spaces and special characters exactly as shown

⚠️ **Data Types:**
- All numeric columns must contain numbers only
- Names can be any text
- Conversion rates are percentages (e.g., 45% = 45.00)

⚠️ **File Format:**
- Save as `.xlsx` or `.xls`
- Remove any empty rows at the top

---

## How to Create Your Excel File

1. **Open Excel** (Microsoft Excel or Google Sheets)
2. **Create first sheet** named "CALL CENTER"
3. **Add columns** with exact headers shown above
4. **Fill in your agent data**
5. **Create second sheet** named "MOD"
6. **Add columns** with exact headers shown above
7. **Fill in your moderator data**
8. **Save as** `.xlsx` format
9. **Upload** in Admin Panel with correct month/year selected

---

## Example Values

### Call Center Agent:
```
Name: Ahmed Hassan
Calls: 150
Orders: 68
Conversion Rate (%): 45.33
total sales: 22500
```

### Moderator:
```
Name: Fatima Ali
total Chats: 400
total Orders: 120
Conversion Rate [%]: 30.00
total sales: 40000
Instagram Chats: 150
Instagram Orders: 50
Facebook Chats: 150
Facebook Orders: 45
WhatsApp Chats: 100
WhatsApp Orders: 25
```
