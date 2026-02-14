export type Language = 'en' | 'ar';

export const translations = {
    en: {
        // Sidebar
        overview: 'Overview',
        callCenter: 'Call Center',
        moderators: 'Moderators',
        platformRanks: 'Platform Ranks',
        individualAnalysis: 'Individual Analysis',
        leaderboard: 'Leaderboard',
        shiftPerformance: 'Shift Performance',
        adminPanel: 'Admin Panel',
        aiIntelligence: 'AI Intelligence',
        weeklyReport: 'Weekly Report',
        monthlyReport: 'Monthly Report',
        generateReport: 'Generate AI Report',
        downloadPdfReport: 'Download PDF',
        selectPeriod: 'Select Period',
        last7Days: 'Last 7 Days',
        currentMonth: 'Current Month',
        generatingAnalysis: 'Generating Analysis...',
        readyToAnalyze: 'Ready to Analyze',
        analysisResults: 'Analysis Results',
        noDataForPeriod: 'No data for this period',

        // Header
        performanceDashboard: 'Performance Analysis Dashboard',
        realTimeInsights: 'Real-time performance insights',
        excel: 'Excel',
        pdf: 'PDF',
        admin: 'Admin',

        // Overview
        platformOrdersVsChats: 'Platform Orders vs Chats',
        totalChats: 'Total Chats',
        totalOrders: 'Total Orders',
        channelEfficiencyBattle: 'Channel Efficiency Battle',
        channelShare: 'Channel Share (Orders)',
        agentEfficiency: 'Agent Efficiency',
        chatCommerce: 'Chat Commerce',
        callCenterPerformanceRanks: 'Call Center Performance Ranks',
        orders: 'Orders',
        chats: 'Chats',

        // Stats
        totalRevenue: 'Total Revenue',
        chatConversion: 'Chat Conversion',
        callConversion: 'Call Conversion',

        // Tables
        rank: 'Rank',
        agent: 'Agent',
        shift: 'Shift',
        date: 'Date',
        calls: 'Calls',
        convRate: 'Conv. Rate',
        revenue: 'Revenue',
        name: 'Name',
        role: 'Role',
        workload: 'Workload',

        // Analysis
        employeeDeepDive: 'Employee Deep-Dive',
        selectEmployee: 'Select an employee to see detailed performance analytics',
        chooseEmployee: 'Select Employee...',
        callCenterAgents: 'Call Center Agents',
        moderatorSpecific: 'Platform Multiplier Breakdown',
        aiVerdict: 'AI Performance Verdict',
        selectEmployeePrompt: 'Select an employee from the dropdown above to begin analysis',

        // Leaderboard
        performanceLeaderboard: 'Performance Leaderboard',
        rankingByKPIs: 'Ranking all team members by key performance indicators',
        masterOfSales: 'Master of Sales',
        conversionKings: 'Conversion Kings',
        revenueGiants: 'Revenue Giants',
        orderVolume: 'Order Volume',

        // Shifts
        shiftIntelligence: 'Shift Intelligence',
        deepDiveShifts: 'Deep-dive into performance by work hour blocks',
        winningShift: 'Winning Shift',
        profitableShift: 'Most Profitable Shift',
        strategicInsight: 'Strategic Insight',
        morning: 'Morning',
        between: 'Between',
        night: 'Night',

        // Admin
        uploadExcelData: 'Upload Excel Data',
        importPerformanceData: 'Import Call Center and Moderator performance data',
        selectMonthForUpload: 'Select Month for Upload',
        month: 'Month',
        year: 'Year',
        clickToUpload: 'Click to upload or drag and drop',
        excelFilesOnly: 'Excel files (.xlsx, .xls) only',
        importantInstructions: 'Important Instructions',
        proTips: 'Pro Tips for Success',
        dataVault: 'Data Vault (History)',
        manageHistoricalData: 'Manage and review your historical monthly performance records.',
        records: 'Records',
        actions: 'Actions',

        // Months
        january: 'January',
        february: 'February',
        march: 'March',
        april: 'April',
        may: 'May',
        june: 'June',
        july: 'July',
        august: 'August',
        september: 'September',
        october: 'October',
        november: 'November',
        december: 'December'
    },
    ar: {
        // Sidebar
        overview: 'نظرة عامة',
        callCenter: 'مركز الاتصال',
        moderators: 'المشرفين',
        platformRanks: 'ترتيب المنصات',
        individualAnalysis: 'تحليل فردي',
        leaderboard: 'لوحة الصدارة',
        shiftPerformance: 'أداء الوردية',
        adminPanel: 'لوحة التحكم',
        aiIntelligence: 'تحليلات الذكاء الاصطناعي',
        weeklyReport: 'تقرير أسبوعي',
        monthlyReport: 'تقرير شهري',
        generateReport: 'توليد تقرير',
        downloadPdfReport: 'تحميل PDF',
        selectPeriod: 'اختر الفترة',
        last7Days: 'آخر 7 أيام',
        currentMonth: 'الشهر الحالي',
        generatingAnalysis: 'جاري التحليل...',
        readyToAnalyze: 'جاهز للتحليل',
        analysisResults: 'نتائج التحليل',
        noDataForPeriod: 'لا توجد بيانات لهذه الفترة',

        // Header
        performanceDashboard: 'لوحة تحليل الأداء',
        realTimeInsights: 'رؤى الأداء في الوقت الفعلي',
        excel: 'إكسل',
        pdf: 'بي دي إف',
        admin: 'المدير',

        // Overview
        platformOrdersVsChats: 'طلبات المنصة مقابل المحادثات',
        totalChats: 'إجمالي المحادثات',
        totalOrders: 'إجمالي الطلبات',
        channelEfficiencyBattle: 'معركة كفاءة القنوات',
        channelShare: 'حصة القناة (الطلبات)',
        agentEfficiency: 'كفاءة الوكيل',
        chatCommerce: 'تجارة المحادثة',
        callCenterPerformanceRanks: 'رتب أداء مركز الاتصال',
        orders: 'طلبات',
        chats: 'محادثات',

        // Stats
        totalRevenue: 'إجمالي الإيرادات',
        chatConversion: 'تحويل المحادثة',
        callConversion: 'تحويل المكالمة',

        // Tables
        rank: 'الرتبة',
        agent: 'الوكيل',
        shift: 'الوردية',
        date: 'التاريخ',
        calls: 'المكالمات',
        convRate: 'نسبة التحويل',
        revenue: 'الإيرادات',
        name: 'الاسم',
        role: 'الدور',
        workload: 'عبء العمل',

        // Analysis
        employeeDeepDive: 'تحليل عميق للموظف',
        selectEmployee: 'اختر موظفاً لرؤية تحليلات الأداء التفصيلية',
        chooseEmployee: 'اختر الموظف...',
        callCenterAgents: 'وكلاء مركز الاتصال',
        moderatorSpecific: 'انهيار مضاعف للمنصة',
        aiVerdict: 'حكم أداء الذكاء الاصطناعي',
        selectEmployeePrompt: 'اختر موظفاً من القائمة المنسدلة أعلاه لبدء التحليل',

        // Leaderboard
        performanceLeaderboard: 'لوحة صدارة الأداء',
        rankingByKPIs: 'ترتيب جميع أعضاء الفريق حسب مؤشرات الأداء الرئيسية',
        masterOfSales: 'سيد المبيعات',
        conversionKings: 'ملوك التحويل',
        revenueGiants: 'عمالقة الإيرادات',
        orderVolume: 'حجم الطلبات',

        // Shifts
        shiftIntelligence: 'ذكاء الوردية',
        deepDiveShifts: 'تحليل عميق للأداء حسب كتل ساعات العمل',
        winningShift: 'الوردية الفائزة',
        profitableShift: 'الوردية الأكثر ربحية',
        strategicInsight: 'رؤية استراتيجية',
        morning: 'صباحي',
        between: 'بيني',
        night: 'مسائي',

        // Admin
        uploadExcelData: 'رفع بيانات الإكسل',
        importPerformanceData: 'استيراد بيانات أداء مركز الاتصال والمشرفين',
        selectMonthForUpload: 'اختر الشهر للرفع',
        month: 'الشهر',
        year: 'السنة',
        clickToUpload: 'اضغط للرفع أو اسحب وأفلت',
        excelFilesOnly: 'ملفات إكسل (.xlsx, .xls) فقط',
        importantInstructions: 'تعليمات هامة',
        proTips: 'نصائح للمحترفين للنجاح',
        dataVault: 'خزنة البيانات (السجل)',
        manageHistoricalData: 'إدارة ومراجعة سجلات أداءك الشهرية التاريخية.',
        records: 'سجلات',
        actions: 'إجراءات',

        // Months
        january: 'يناير',
        february: 'فبراير',
        march: 'مارس',
        april: 'أبريل',
        may: 'مايو',
        june: 'يونيو',
        july: 'يوليو',
        august: 'أغسطس',
        september: 'سبتمبر',
        october: 'أكتوبر',
        november: 'نوفمبر',
        december: 'ديسمبر'
    }
};
