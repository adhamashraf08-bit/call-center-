
import React, { useState, useEffect, useMemo } from 'react';
import {
  BarChart3,
  Users,
  MessageSquare,
  AlertCircle,
  TrendingUp,
  Zap,
  LayoutDashboard,
  BrainCircuit,
  RefreshCcw,
  Activity,
  Award,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Medal,
  Globe,
  Instagram,
  Facebook,
  PhoneCall,
  ArrowRightLeft,
  LogOut,
  Mail,
  Lock,
  User,
  ArrowRight,
  Github,
  Chrome,
  ShieldCheck,
  FileSpreadsheet,
  FileText,
  ChevronDown,
  Upload,
  Settings,
  CheckCircle2,
  AlertTriangle,
  Trophy,
  Clock,
  Globe2,
  Download,
  Sparkles,
  Database,
  Trash2,
  Calendar
} from 'lucide-react';
import { translations, Language } from './translations';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import { mockBusinessData } from './data';
import { DashboardTab, BusinessData, Agent, Moderator } from './types';
import { parseAgents, parseModerators } from './excelParser';
import { generateInsights } from './services/geminiService';

const ADMIN_CREDENTIALS = {
  email: 'admin@cstore.com',
  password: 'password123'
};

const getMonthName = (month: number, lang: Language): string => {
  const keys: (keyof typeof translations['en'])[] = [
    'january', 'february', 'march', 'april', 'may', 'june',
    'july', 'august', 'september', 'october', 'november', 'december'
  ];
  const key = keys[month - 1];
  return (translations[lang] as any)[key] || (translations['en'] as any)[key];
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<DashboardTab>(DashboardTab.OVERVIEW);

  // Monthly data storage: key format "YYYY-MM"
  const [dataByMonth, setDataByMonth] = useState<Map<string, BusinessData>>(() => {
    const saved = localStorage.getItem('cstore_performance_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return new Map(Object.entries(parsed));
      } catch (e) {
        console.error('Failed to load saved data:', e);
      }
    }
    const initialMap = new Map();
    const currentDate = new Date();
    const monthKey = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
    initialMap.set(monthKey, mockBusinessData);
    return initialMap;
  });

  // Persist data whenever it changes
  useEffect(() => {
    const dataObj = Object.fromEntries(dataByMonth.entries());
    localStorage.setItem('cstore_performance_data', JSON.stringify(dataObj));
  }, [dataByMonth]);

  const [selectedMonth, setSelectedMonth] = useState<string>(() => {
    const currentDate = new Date();
    return `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
  });

  // For upload: month/year selection
  const [uploadMonth, setUploadMonth] = useState<number>(new Date().getMonth() + 1);
  const [uploadYear, setUploadYear] = useState<number>(new Date().getFullYear());

  const [aiInsights, setAiInsights] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [lang, setLang] = useState<Language>('en');

  const t = (key: keyof typeof translations['en']) => (translations[lang] as any)[key] || (translations['en'] as any)[key];
  const isRTL = lang === 'ar';

  const [selectedAnalysisEmployee, setSelectedAnalysisEmployee] = useState<string | null>(null);

  // Get current month's data
  const data = dataByMonth.get(selectedMonth) || { agents: [], moderators: [] };

  // Debug: Log data status removed for production
  if (data.agents.length > 0) {
    // Sample agent logging removed for production
  }

  const triggerAnalysis = async () => {
    setIsAnalyzing(true);
    const insights = await generateInsights(data);
    setAiInsights(insights);
    setIsAnalyzing(false);
  };

  // Removed auto-trigger to preserve API quota
  // AI analysis is now only triggered manually via the AI Intelligence tab
  // useEffect(() => {
  //   if (isAuthenticated) {
  //     triggerAnalysis();
  //   }
  // }, [isAuthenticated]);

  const stats = useMemo(() => {
    const totalCalls = data.agents.reduce((acc, curr) => acc + curr.calls, 0);
    const totalCallOrders = data.agents.reduce((acc, curr) => acc + curr.orders, 0);
    const callConv = (totalCallOrders / (totalCalls || 1)) * 100;

    const totalChats = data.moderators.reduce((acc, curr) => acc + curr.chats, 0);
    const totalChatOrders = data.moderators.reduce((acc, curr) => acc + curr.orders, 0);
    const chatConv = (totalChatOrders / (totalChats || 1)) * 100;

    const totalOrders = totalCallOrders + totalChatOrders;
    const totalRevenue = data.agents.reduce((acc, curr) => acc + curr.totalSales, 0) +
      data.moderators.reduce((acc, curr) => acc + curr.totalSales, 0);

    return { totalCalls, callConv, totalChats, chatConv, totalOrders, totalRevenue };
  }, [data]);

  const platformRankings = useMemo(() => {
    const platforms = {
      Instagram: { chats: 0, orders: 0, color: '#ec4899', icon: Instagram },
      Facebook: { chats: 0, orders: 0, color: '#2563eb', icon: Facebook },
      WhatsApp: { chats: 0, orders: 0, color: '#22c55e', icon: Globe },
    };

    data.moderators.forEach(mod => {
      platforms.Instagram.chats += mod.platforms.instagram.chats;
      platforms.Instagram.orders += mod.platforms.instagram.orders;
      platforms.Facebook.chats += mod.platforms.facebook.chats;
      platforms.Facebook.orders += mod.platforms.facebook.orders;
      platforms.WhatsApp.chats += mod.platforms.whatsapp.chats;
      platforms.WhatsApp.orders += mod.platforms.whatsapp.orders;
    });

    return Object.entries(platforms).map(([name, stat]) => ({
      name,
      ...stat,
      conversion: (stat.orders / (stat.chats || 1)) * 100,
    })).sort((a, b) => b.orders - a.orders);
  }, [data]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthLoading(true);
    setAuthError(null);

    setTimeout(() => {
      if (authMode === 'signin') {
        if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
          setIsAuthenticated(true);
          setIsAdmin(true);
        } else {
          setAuthError('Invalid credentials. Use admin@cstore.com / password123');
        }
      } else {
        setIsAuthenticated(true);
        setIsAdmin(false);
      }
      setIsAuthLoading(false);
    }, 1200);
  };

  const exportToExcel = () => {
    setIsExporting(true);
    const rows = [
      ['Channel', 'Name', 'Metric 1 (Calls/Chats)', 'Orders', 'Conversion Rate', 'Revenue'],
      ...data.agents.map(a => ['Call Center', a.name, a.calls, a.orders, `${(a.conversionRate * 100).toFixed(2)}%`, a.totalSales]),
      ...data.moderators.map(m => ['Moderator', m.name, m.chats, m.orders, `${(m.conversionRate * 100).toFixed(2)}%`, m.totalSales])
    ];

    const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `performance_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsExporting(false);
  };

  const exportToPDF = async () => {
    setIsExporting(true);
    try {
      const { default: jsPDF } = await import('jspdf');
      const autoTable = (await import('jspdf-autotable')).default;
      const doc = new jsPDF();
      let y = 15;
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 14;
      const contentWidth = pageWidth - margin * 2;

      const addPage = () => { doc.addPage(); y = 15; };
      const checkPage = (needed: number) => { if (y + needed > 280) addPage(); };

      // Helper: draw a horizontal bar
      const drawBar = (x: number, yPos: number, width: number, height: number, r: number, g: number, b: number) => {
        doc.setFillColor(r, g, b);
        doc.roundedRect(x, yPos, Math.max(width, 1), height, 1.5, 1.5, 'F');
      };

      // Helper: draw KPI card
      const drawKPICard = (x: number, yPos: number, w: number, h: number, label: string, value: string, r: number, g: number, b: number) => {
        doc.setFillColor(r, g, b);
        doc.roundedRect(x, yPos, w, h, 3, 3, 'F');
        doc.setFontSize(9);
        doc.setTextColor(255, 255, 255);
        doc.text(label, x + w / 2, yPos + 7, { align: 'center' });
        doc.setFontSize(14);
        doc.text(value, x + w / 2, yPos + 16, { align: 'center' });
      };

      // ===== Compute all data =====
      const totalCalls = data.agents.reduce((a, c) => a + c.calls, 0);
      const totalCallOrders = data.agents.reduce((a, c) => a + c.orders, 0);
      const callConv = ((totalCallOrders / (totalCalls || 1)) * 100);
      const totalChats = data.moderators.reduce((a, c) => a + c.chats, 0);
      const totalChatOrders = data.moderators.reduce((a, c) => a + c.orders, 0);
      const chatConv = ((totalChatOrders / (totalChats || 1)) * 100);
      const totalRevenue = data.agents.reduce((a, c) => a + c.totalSales, 0) + data.moderators.reduce((a, c) => a + c.totalSales, 0);
      const totalOrders = totalCallOrders + totalChatOrders;

      const plats = { Instagram: { chats: 0, orders: 0 }, Facebook: { chats: 0, orders: 0 }, WhatsApp: { chats: 0, orders: 0 } };
      data.moderators.forEach(mod => {
        plats.Instagram.chats += mod.platforms.instagram.chats;
        plats.Instagram.orders += mod.platforms.instagram.orders;
        plats.Facebook.chats += mod.platforms.facebook.chats;
        plats.Facebook.orders += mod.platforms.facebook.orders;
        plats.WhatsApp.chats += mod.platforms.whatsapp.chats;
        plats.WhatsApp.orders += mod.platforms.whatsapp.orders;
      });
      const platArr = Object.entries(plats).map(([name, s]) => ({ name, ...s, conv: (s.orders / (s.chats || 1)) * 100 })).sort((a, b) => b.orders - a.orders);

      // ===== PAGE 1: COVER + KPIs + CHARTS =====
      doc.setFillColor(219, 39, 119); // Pink-600
      doc.rect(0, 0, pageWidth, 40, 'F');
      doc.setFontSize(24);
      doc.setTextColor(255, 255, 255);
      doc.text('Performance Analytics Report', pageWidth / 2, 18, { align: 'center' });
      doc.setFontSize(11);
      doc.text(`${selectedMonth} | C-Store Dashboard`, pageWidth / 2, 28, { align: 'center' });
      doc.setFontSize(9);
      doc.text(`Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, pageWidth / 2, 35, { align: 'center' });
      y = 50;

      // KPI Cards Row
      const cardW = (contentWidth - 12) / 4;
      drawKPICard(margin, y, cardW, 22, 'Total Revenue', `${(totalRevenue / 1000).toFixed(0)}K EGP`, 219, 39, 119);
      drawKPICard(margin + cardW + 4, y, cardW, 22, 'Total Orders', `${totalOrders}`, 16, 185, 129);
      drawKPICard(margin + (cardW + 4) * 2, y, cardW, 22, 'Call Conv.', `${callConv.toFixed(1)}%`, 245, 158, 11);
      drawKPICard(margin + (cardW + 4) * 3, y, cardW, 22, 'Chat Conv.', `${chatConv.toFixed(1)}%`, 236, 72, 153);
      y += 30;

      // Channel Comparison Bar Chart
      doc.setFontSize(13);
      doc.setTextColor(30, 41, 59);
      doc.text('Channel Performance Comparison', margin, y);
      y += 8;
      const maxOrders = Math.max(totalCallOrders, totalChatOrders) || 1;
      const barMaxW = contentWidth * 0.55;

      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text('Call Center', margin, y + 4);
      drawBar(margin + 32, y, (totalCallOrders / maxOrders) * barMaxW, 6, 219, 39, 119);
      doc.setTextColor(219, 39, 119);
      doc.text(`${totalCallOrders} orders`, margin + 34 + (totalCallOrders / maxOrders) * barMaxW, y + 4);
      y += 10;
      doc.setTextColor(71, 85, 105);
      doc.text('Moderators', margin, y + 4);
      drawBar(margin + 32, y, (totalChatOrders / maxOrders) * barMaxW, 6, 16, 185, 129);
      doc.setTextColor(16, 185, 129);
      doc.text(`${totalChatOrders} orders`, margin + 34 + (totalChatOrders / maxOrders) * barMaxW, y + 4);
      y += 14;

      // Platform Orders Bar Chart
      doc.setFontSize(13);
      doc.setTextColor(30, 41, 59);
      doc.text('Platform Orders Breakdown', margin, y);
      y += 8;
      const platColors: [number, number, number][] = [[236, 72, 153], [37, 99, 235], [34, 197, 94]];
      const maxPlatOrders = Math.max(...platArr.map(p => p.orders)) || 1;
      platArr.forEach((p, i) => {
        doc.setFontSize(9);
        doc.setTextColor(71, 85, 105);
        doc.text(`${p.name}`, margin, y + 4);
        drawBar(margin + 28, y, (p.orders / maxPlatOrders) * barMaxW, 6, ...platColors[i]);
        doc.setTextColor(...platColors[i]);
        doc.text(`${p.orders} ord | ${p.conv.toFixed(1)}%`, margin + 30 + (p.orders / maxPlatOrders) * barMaxW, y + 4);
        y += 9;
      });
      y += 6;

      // Pie Chart: Channel Share
      doc.setFontSize(13);
      doc.setTextColor(30, 41, 59);
      doc.text('Channel Share (Orders)', margin, y);
      y += 4;
      const pieX = margin + 25;
      const pieY = y + 18;
      const pieR = 16;
      const pieTotal = totalOrders || 1;
      const slices = [
        { label: 'Call Center', pct: totalCallOrders / pieTotal, color: [219, 39, 119] as [number, number, number] },
        { label: 'Instagram', pct: plats.Instagram.orders / pieTotal, color: [236, 72, 153] as [number, number, number] },
        { label: 'Facebook', pct: plats.Facebook.orders / pieTotal, color: [37, 99, 235] as [number, number, number] },
        { label: 'WhatsApp', pct: plats.WhatsApp.orders / pieTotal, color: [34, 197, 94] as [number, number, number] },
      ];
      let startAngle = 0;
      slices.forEach(slice => {
        if (slice.pct <= 0) return;
        const endAngle = startAngle + slice.pct * 2 * Math.PI;
        doc.setFillColor(...slice.color);
        const steps = Math.max(Math.ceil(slice.pct * 40), 3);
        for (let s = 0; s < steps; s++) {
          const a1 = startAngle + (s / steps) * (endAngle - startAngle);
          const a2 = startAngle + ((s + 1) / steps) * (endAngle - startAngle);
          doc.triangle(pieX, pieY, pieX + Math.cos(a1) * pieR, pieY + Math.sin(a1) * pieR, pieX + Math.cos(a2) * pieR, pieY + Math.sin(a2) * pieR, 'F');
        }
        startAngle = endAngle;
      });
      let legendY = pieY - 12;
      slices.forEach(slice => {
        if (slice.pct <= 0) return;
        doc.setFillColor(...slice.color);
        doc.rect(margin + 55, legendY, 4, 4, 'F');
        doc.setFontSize(8);
        doc.setTextColor(71, 85, 105);
        doc.text(`${slice.label}: ${(slice.pct * 100).toFixed(1)}%`, margin + 61, legendY + 3);
        legendY += 7;
      });
      y = pieY + pieR + 10;

      // ===== PAGE 2: AGENTS TABLE =====
      addPage();
      doc.setFillColor(219, 39, 119);
      doc.rect(0, 0, pageWidth, 12, 'F');
      doc.setFontSize(12);
      doc.setTextColor(255, 255, 255);
      doc.text('Call Center Agents - Full Performance', pageWidth / 2, 8, { align: 'center' });
      y = 18;
      const sortedAgents = [...data.agents].sort((a, b) => b.orders - a.orders);
      autoTable(doc, {
        startY: y,
        head: [['#', 'Agent Name', 'Shift', 'Calls', 'Orders', 'Conv %', 'Revenue (EGP)']],
        body: sortedAgents.map((agent, i) => [
          i + 1, agent.name, agent.shift || '-', agent.calls, agent.orders,
          ((agent.orders / (agent.calls || 1)) * 100).toFixed(1) + '%', agent.totalSales.toLocaleString()
        ]),
        theme: 'grid',
        headStyles: { fillColor: [219, 39, 119], textColor: 255, fontSize: 8, fontStyle: 'bold' },
        bodyStyles: { fontSize: 7, textColor: [51, 65, 85] },
        alternateRowStyles: { fillColor: [245, 247, 250] },
        margin: { left: margin, right: margin },
        styles: { cellPadding: 2 },
      });

      // ===== PAGE: MODERATORS TABLE =====
      addPage();
      doc.setFillColor(16, 185, 129);
      doc.rect(0, 0, pageWidth, 12, 'F');
      doc.setFontSize(12);
      doc.setTextColor(255, 255, 255);
      doc.text('Moderators - Full Performance', pageWidth / 2, 8, { align: 'center' });
      y = 18;
      const sortedMods = [...data.moderators].sort((a, b) => b.orders - a.orders);
      autoTable(doc, {
        startY: y,
        head: [['#', 'Name', 'Chats', 'Orders', 'Conv %', 'IG', 'FB', 'WA', 'Revenue']],
        body: sortedMods.map((mod, i) => [
          i + 1, mod.name, mod.chats, mod.orders,
          ((mod.orders / (mod.chats || 1)) * 100).toFixed(1) + '%',
          mod.platforms.instagram.orders, mod.platforms.facebook.orders, mod.platforms.whatsapp.orders,
          mod.totalSales.toLocaleString() + ' EGP'
        ]),
        theme: 'grid',
        headStyles: { fillColor: [16, 185, 129], textColor: 255, fontSize: 7, fontStyle: 'bold' },
        bodyStyles: { fontSize: 7, textColor: [51, 65, 85] },
        alternateRowStyles: { fillColor: [245, 247, 250] },
        margin: { left: margin, right: margin },
        styles: { cellPadding: 2 },
      });

      // ===== PAGE: LEADERBOARD + SHIFTS + INSIGHTS =====
      addPage();
      doc.setFillColor(245, 158, 11);
      doc.rect(0, 0, pageWidth, 12, 'F');
      doc.setFontSize(12);
      doc.setTextColor(255, 255, 255);
      doc.text('Leaderboard & Strategic Analysis', pageWidth / 2, 8, { align: 'center' });
      y = 20;

      const allEmps = [
        ...data.agents.map(a => ({ name: a.name, orders: a.orders, conv: (a.orders / (a.calls || 1)) * 100, revenue: a.totalSales, role: 'Agent' })),
        ...data.moderators.map(m => ({ name: m.name, orders: m.orders, conv: (m.orders / (m.chats || 1)) * 100, revenue: m.totalSales, role: 'Moderator' }))
      ];

      // Top by Orders
      doc.setFontSize(11);
      doc.setTextColor(219, 39, 119);
      doc.text('Top 5 by Orders', margin, y);
      y += 2;
      autoTable(doc, {
        startY: y,
        head: [['Rank', 'Name', 'Role', 'Orders']],
        body: [...allEmps].sort((a, b) => b.orders - a.orders).slice(0, 5).map((e, i) => [i + 1, e.name, e.role, e.orders]),
        theme: 'striped',
        headStyles: { fillColor: [219, 39, 119], fontSize: 8 },
        bodyStyles: { fontSize: 8 },
        margin: { left: margin, right: pageWidth / 2 + 5 },
        tableWidth: contentWidth / 2 - 5,
      });

      doc.setTextColor(16, 185, 129);
      doc.text('Top 5 by Revenue', pageWidth / 2 + 5, 20);
      autoTable(doc, {
        startY: 22,
        head: [['Rank', 'Name', 'Role', 'Revenue']],
        body: [...allEmps].sort((a, b) => b.revenue - a.revenue).slice(0, 5).map((e, i) => [i + 1, e.name, e.role, e.revenue.toLocaleString() + ' EGP']),
        theme: 'striped',
        headStyles: { fillColor: [16, 185, 129], fontSize: 8 },
        bodyStyles: { fontSize: 8 },
        margin: { left: pageWidth / 2 + 5, right: margin },
        tableWidth: contentWidth / 2 - 5,
      });

      y = 70;

      // Shift Performance Table
      doc.setFontSize(13);
      doc.setTextColor(30, 41, 59);
      doc.text('Shift Performance Breakdown', margin, y);
      y += 2;
      const shiftGroups: Record<string, typeof data.agents> = {};
      data.agents.forEach(agent => {
        const shift = agent.shift || 'Unknown';
        if (!shiftGroups[shift]) shiftGroups[shift] = [];
        shiftGroups[shift].push(agent);
      });
      autoTable(doc, {
        startY: y,
        head: [['Shift', 'Agents', 'Calls', 'Orders', 'Conv %', 'Revenue']],
        body: Object.entries(shiftGroups).map(([shift, agents]) => {
          const tc = agents.reduce((a, c) => a + c.calls, 0);
          const to = agents.reduce((a, c) => a + c.orders, 0);
          const tr = agents.reduce((a, c) => a + c.totalSales, 0);
          return [shift, agents.length, tc, to, ((to / (tc || 1)) * 100).toFixed(1) + '%', tr.toLocaleString() + ' EGP'];
        }),
        theme: 'grid',
        headStyles: { fillColor: [245, 158, 11], textColor: 255, fontSize: 9 },
        bodyStyles: { fontSize: 9 },
        margin: { left: margin, right: margin },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // UNIQUE STRATEGIC INSIGHTS BOX
      checkPage(60);
      doc.setFillColor(255, 241, 242);
      doc.roundedRect(margin, y, contentWidth, 55, 3, 3, 'F');
      doc.setDrawColor(219, 39, 119);
      doc.roundedRect(margin, y, contentWidth, 55, 3, 3, 'S');
      y += 7;
      doc.setFontSize(12);
      doc.setTextColor(219, 39, 119);
      doc.text('Strategic Insights & Analysis', margin + 5, y);
      y += 7;
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);

      const bestAgent = [...data.agents].sort((a, b) => b.orders - a.orders)[0];
      const worstAgent = [...data.agents].sort((a, b) => a.orders - b.orders)[0];
      const bestMod = [...data.moderators].sort((a, b) => b.orders - a.orders)[0];
      const dominantChannel = totalCallOrders > totalChatOrders ? 'Call Center' : 'Moderators (Chat)';
      const winPlatform = platArr[0];
      const bottleneck = platArr.find(p => p.chats > 50 && p.conv < 10);

      [
        `Top Agent: ${bestAgent?.name || 'N/A'} with ${bestAgent?.orders || 0} orders (${((bestAgent?.orders || 0) / (bestAgent?.calls || 1) * 100).toFixed(1)}% conversion)`,
        `Needs Improvement: ${worstAgent?.name || 'N/A'} with only ${worstAgent?.orders || 0} orders`,
        `Top Moderator: ${bestMod?.name || 'N/A'} with ${bestMod?.orders || 0} orders`,
        `Dominant Channel: ${dominantChannel} (${Math.max(totalCallOrders, totalChatOrders)} orders)`,
        `Winning Platform: ${winPlatform?.name || 'N/A'} (${winPlatform?.orders || 0} orders, ${winPlatform?.conv?.toFixed(1) || 0}% conv.)`,
        bottleneck ? `Bottleneck: ${bottleneck.name} has ${bottleneck.chats} chats but only ${bottleneck.conv.toFixed(1)}% conversion` : 'No major bottlenecks detected',
      ].forEach(line => { doc.text(`  ${line}`, margin + 5, y); y += 6; });

      // FOOTER ON ALL PAGES
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(`Page ${i} of ${pageCount} | C-Store Performance Report | ${selectedMonth}`, margin, 290);
      }

      doc.save(`Dashboard_Report_${selectedMonth}.pdf`);
    } catch (error) {
      console.error('PDF Export Error:', error);
      alert('Failed to generate PDF. Please try again.');
    }
    setIsExporting(false);
  };

  const handleExcelUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log('🎯 handleExcelUpload called!');
    const file = event.target.files?.[0];
    if (!file) {
      console.log('❌ No file selected');
      return;
    }
    console.log('📁 File selected:', file.name, file.size, 'bytes');

    try {
      const XLSX = await import('xlsx');
      const reader = new FileReader();

      reader.onload = (e) => {
        console.log('🚀 Reader onload triggered!');
        const data = e.target?.result;
        console.log('📦 Data loaded');
        const workbook = XLSX.read(data, { type: 'binary' });
        console.log('📊 XLSX parsed workbook');

        const allSheetNames = Object.keys(workbook.Sheets);
        console.log('📄 Excel loaded!');
        console.log('📋 Sheets:', allSheetNames.join(', '));

        if (allSheetNames.length === 0) {
          alert('Excel file is empty!');
          return;
        }

        const newData: BusinessData = { agents: [], moderators: [] };

        // Strategy: Try to find sheets that match the selected month
        let agentsSheet = null;
        let moderatorsSheet = null;

        const monthLong = getMonthName(uploadMonth, 'en').toLowerCase();
        const monthShort = monthLong.substring(0, 3);
        console.log(`🔍 Searching for month: ${monthLong} / ${monthShort}`);

        // Try to find specific sheets by name and month
        for (const sheetName of allSheetNames) {
          const lowerName = sheetName.toLowerCase();
          const isCallCenter = lowerName.includes('call') || lowerName.includes('cc') || lowerName.includes('agent');
          const isModerator = lowerName.includes('mod') || lowerName.includes('moderator');
          const isTargetMonth = lowerName.includes(monthLong) || lowerName.includes(monthShort);

          if (isCallCenter && isTargetMonth) {
            agentsSheet = workbook.Sheets[sheetName];
            console.log(`✅ Found month-specific agents sheet: "${sheetName}"`);
          }
          if (isModerator && isTargetMonth) {
            moderatorsSheet = workbook.Sheets[sheetName];
            console.log(`✅ Found month-specific moderators sheet: "${sheetName}"`);
          }
        }

        // Fallback: If no month-specific sheet found, use generic ones
        if (!agentsSheet || !moderatorsSheet) {
          for (const sheetName of allSheetNames) {
            const lowerName = sheetName.toLowerCase();
            if (!agentsSheet && (lowerName.includes('call') || lowerName.includes('cc') || lowerName.includes('agent'))) {
              agentsSheet = workbook.Sheets[sheetName];
              console.log(`✅ Found generic agents sheet: "${sheetName}"`);
            }
            if (!moderatorsSheet && (lowerName.includes('mod') || lowerName.includes('moderator'))) {
              moderatorsSheet = workbook.Sheets[sheetName];
              console.log(`✅ Found generic moderators sheet: "${sheetName}"`);
            }
          }
        }

        // If still not found by name, use first sheet for agents
        if (!agentsSheet && allSheetNames.length >= 1) {
          agentsSheet = workbook.Sheets[allSheetNames[0]];
          console.log(`→ Using first sheet "${allSheetNames[0]}" for agents`);
        }

        // If we have 2+ sheets and no moderators sheet found, use second sheet
        if (!moderatorsSheet && allSheetNames.length >= 2) {
          moderatorsSheet = workbook.Sheets[allSheetNames[1]];
          console.log(`→ Using second sheet "${allSheetNames[1]}" for moderators`);
        }

        // Parse agents
        if (agentsSheet) {
          const agentsData: any[] = XLSX.utils.sheet_to_json(agentsSheet);
          console.log(`📊 Processing ${agentsData.length} rows for agents...`);
          newData.agents = parseAgents(agentsData);
          console.log(`✅ Result: ${newData.agents.length} agents`);
        }

        // Parse moderators
        if (moderatorsSheet) {
          const moderatorsData: any[] = XLSX.utils.sheet_to_json(moderatorsSheet);
          console.log(`📊 Processing ${moderatorsData.length} rows for moderators...`);
          newData.moderators = parseModerators(moderatorsData);
          console.log(`✅ Result: ${newData.moderators.length} moderators`);
        }

        // If agents is 0 but we have only 1 sheet, try parsing as moderators too
        if (newData.agents.length === 0 && allSheetNames.length === 1 && agentsSheet) {
          console.log('⚠️ No agents found, trying to parse same sheet as moderators...');
          const data: any[] = XLSX.utils.sheet_to_json(agentsSheet);
          newData.moderators = parseModerators(data);
          console.log(`✅ Result: ${newData.moderators.length} moderators`);
        }

        // Store data with month/year key
        const monthKey = `${uploadYear}-${String(uploadMonth).padStart(2, '0')}`;
        setDataByMonth(prev => {
          const next = new Map(prev);
          next.set(monthKey, newData);
          return next;
        });
        setSelectedMonth(monthKey);
        alert(`Successfully imported data for ${getMonthName(uploadMonth, lang)} ${uploadYear}`);
      };

      reader.readAsBinaryString(file);
    } catch (error) {
      console.error('Error importing Excel:', error);
      alert('Failed to parse Excel file. Please check the console for details.');
    }
    // Reset file input
    event.target.value = '';
  };

  const handleDeleteMonth = (monthKey: string) => {
    if (dataByMonth.size <= 1) {
      alert("You cannot delete the only remaining data record.");
      return;
    }
    if (confirm(`Are you sure you want to delete data for ${monthKey}?`)) {
      setDataByMonth(prev => {
        const next = new Map(prev);
        next.delete(monthKey);
        return next;
      });
      // If deleted month was selected, switch to another
      if (selectedMonth === monthKey) {
        const remainingKeys = Array.from(dataByMonth.keys()).filter(k => k !== monthKey);
        setSelectedMonth(remainingKeys[0]);
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
          <div className="hidden md:flex md:w-1/2 bg-white p-12 flex-col justify-between relative overflow-hidden border-r border-slate-100">
            <div className="absolute top-0 right-0 w-64 h-64 bg-pink-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-50 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl opacity-50"></div>

            <div className="relative z-10">
              <div className="mb-8">
                <img src="/logo.png" alt="Logo" className="w-32 h-32 object-contain" />
              </div>
              <h1 className="text-5xl font-black text-slate-900 leading-tight mb-4">
                Call Center &<br />Moderator Analysis
              </h1>

            </div>
          </div>

          <div className="flex-1 p-8 md:p-16 flex flex-col justify-center animate-in fade-in duration-700 bg-pink-600 text-white">
            <div className="mb-10 text-center md:text-left">
              <h2 className="text-3xl font-bold text-white mb-2">
                {authMode === 'signin' ? 'Welcome Back' : 'Join the Elite'}
              </h2>
              <p className="text-pink-100">
                {authMode === 'signin'
                  ? 'Access your performance intelligence dashboard.'
                  : 'Start optimizing your business with AI-driven data.'}
              </p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-5 text-left">
              {authError && (
                <div className="bg-white/10 border border-white/20 text-white p-4 rounded-xl flex items-center gap-3 text-sm font-medium animate-in shake duration-300">
                  <AlertCircle size={18} />
                  {authError}
                </div>
              )}

              {authMode === 'signup' && (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-pink-100 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-200 group-focus-within:text-white transition-colors" size={20} />
                    <input required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="w-full bg-white/10 border border-white/20 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-white/20 focus:border-white transition-all text-white placeholder:text-pink-200" />
                  </div>
                </div>
              )}



              <div className="space-y-1">
                <label className="text-xs font-bold text-pink-100 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-200 group-focus-within:text-white transition-colors" size={20} />
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className="w-full bg-white/10 border border-white/20 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-white/20 focus:border-white transition-all text-white placeholder:text-pink-200" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-pink-100 uppercase tracking-widest ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-200 group-focus-within:text-white transition-colors" size={20} />
                  <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-white/10 border border-white/20 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-white/20 focus:border-white transition-all text-white placeholder:text-pink-200" />
                </div>
              </div>

              <button type="submit" disabled={isAuthLoading} className="w-full bg-white text-pink-600 font-bold py-4 rounded-xl shadow-lg hover:bg-pink-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70">
                {isAuthLoading ? <RefreshCcw className="animate-spin" size={20} /> : <>{authMode === 'signin' ? 'Sign In' : 'Create Account'} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>}
              </button>
            </form>

            <p className="text-center text-sm text-pink-100 mt-8">
              {authMode === 'signin' ? "Don't have an account?" : "Already have an account?"}{' '}
              <button onClick={() => { setAuthMode(authMode === 'signin' ? 'signup' : 'signin'); setAuthError(null); }} className="text-white font-bold hover:underline">
                {authMode === 'signin' ? 'Create one now' : 'Sign in instead'}
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const SidebarItem = ({ id, icon: Icon, label }: { id: DashboardTab, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === id
        ? 'bg-white text-pink-600 shadow-lg font-bold'
        : isDarkMode
          ? 'text-slate-300 hover:bg-slate-700'
          : 'text-slate-600 hover:bg-slate-100'
        } ${isRTL ? 'flex-row-reverse text-right' : ''}`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className={`flex h-screen overflow-hidden animate-in fade-in duration-1000 ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'} ${isRTL ? 'flex-row-reverse' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <style>{`
        @media print {
          aside, header, .no-print { display: none !important; }
          main { overflow: visible !important; height: auto !important; width: 100% !important; background: white !important; }
          .max-w-7xl { max-width: 100% !important; padding: 0 !important; }
          .p-8 { padding: 0 !important; }
          .grid { grid-template-columns: 1fr 1fr !important; gap: 20px !important; }
          .lg\\:col-span-2 { grid-column: span 2 !important; }
          .bg-slate-900 { background: white !important; color: black !important; border: 1px solid #ddd !important; }
          .text-white { color: black !important; }
          .prose-invert { color: black !important; }
          .rounded-2xl, .rounded-3xl { border-radius: 0 !important; border: 1px solid #eee !important; }
          .shadow-sm, .shadow-xl { shadow: none !important; }
          .animate-pulse { animation: none !important; }
          h2, h3, h4 { color: black !important; }
        }
      `}</style>

      {/* Sidebar */}
      <aside className={`w-64 border-x flex flex-col p-6 space-y-8 no-print ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className={`flex items-center gap-3 px-2 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
          <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" />
          <h1 className={`text-sm font-bold tracking-tight leading-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {lang === 'ar' ? 'C-Store' : 'Call Center &'}<br />
            {lang === 'ar' ? 'لتحليل الأداء' : 'Moderator Analysis'}
          </h1>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarItem id={DashboardTab.OVERVIEW} icon={LayoutDashboard} label={t('overview')} />
          <SidebarItem id={DashboardTab.CALL_CENTER} icon={Users} label={t('callCenter')} />
          <SidebarItem id={DashboardTab.MODERATORS} icon={MessageSquare} label={t('moderators')} />
          <SidebarItem id={DashboardTab.PLATFORMS} icon={Medal} label={t('platformRanks')} />
          <SidebarItem id={DashboardTab.ANALYSIS} icon={BrainCircuit} label={t('individualAnalysis')} />
          <SidebarItem id={DashboardTab.LEADERBOARD} icon={Trophy} label={t('leaderboard')} />
          <SidebarItem id={DashboardTab.SHIFTS} icon={Clock} label={t('shiftPerformance')} />
          {isAdmin && <SidebarItem id={DashboardTab.ADMIN} icon={Settings} label={t('adminPanel')} />}
        </nav>

        <div className={`pt-6 border-t space-y-3 ${isDarkMode ? 'border-slate-700' : 'border-slate-100'}`}>
          <button
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg transition-all font-bold ${isDarkMode ? 'bg-pink-900/40 text-pink-400 border border-pink-500/30' : 'bg-pink-50 text-pink-700 border border-pink-100'}`}
          >
            <Globe2 size={18} />
            {lang === 'ar' ? 'English' : 'العربية'}
          </button>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg transition-all font-medium ${isDarkMode ? 'bg-yellow-500 text-slate-900 hover:bg-yellow-400' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
          >
            {isDarkMode ? '☀️' : '🌙'} {isDarkMode ? (lang === 'ar' ? 'الوضع الفاتح' : 'Light Mode') : (lang === 'ar' ? 'الوضع المظلم' : 'Dark Mode')}
          </button>

          <button
            onClick={() => { setIsAuthenticated(false); setIsAdmin(false); setEmail(''); setPassword(''); }}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg transition-all font-medium ${isDarkMode ? 'text-rose-400 hover:bg-slate-700' : 'text-rose-600 hover:bg-rose-50'}`}
          >
            <LogOut size={18} />
            {lang === 'ar' ? 'تسجيل الخروج' : 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 overflow-y-auto print:bg-white ${isDarkMode ? 'bg-slate-900' : ''}`}>
        <header className={`sticky top-0 z-10 backdrop-blur-md border-b px-8 py-4 flex justify-between items-center no-print ${isDarkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-white/80 border-slate-200'} ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div>
            <h2 className={`text-2xl font-bold capitalize ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{t(activeTab.replace('-', '') as any) || activeTab.replace('-', ' ')}</h2>
          </div>
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {/* Month Selector */}
            {dataByMonth.size > 0 && (
              <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${isDarkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                <span className={`text-xs font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>{t('month')}:</span>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className={`text-sm font-bold px-2 py-1 rounded-lg border-none outline-none cursor-pointer ${isDarkMode ? 'bg-slate-600 text-white' : 'bg-white text-slate-900'}`}
                >
                  {Array.from(dataByMonth.keys()).sort().reverse().map((monthKey: string) => {
                    const [year, month] = monthKey.split('-');
                    return (
                      <option key={monthKey} value={monthKey}>
                        {getMonthName(parseInt(month), lang)} {year}
                      </option>
                    );
                  })}
                </select>
              </div>
            )}

            <div className={`flex p-1 rounded-xl gap-1 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
              <button
                onClick={exportToExcel}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-bold hover:bg-white/10 hover:shadow-sm rounded-lg transition-all ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}
              >
                <FileSpreadsheet size={14} className="text-emerald-600" /> {t('excel')}
              </button>
              <button
                onClick={exportToPDF}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-bold hover:bg-white/10 hover:shadow-sm rounded-lg transition-all ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}
              >
                <FileText size={14} className="text-rose-600" /> {t('pdf')}
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
              <div className="w-6 h-6 rounded-full bg-pink-600 flex items-center justify-center text-[10px] text-white font-bold">AD</div>
              <span className="text-xs font-bold text-slate-700">{t('admin')}</span>
            </div>
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-7xl mx-auto">
          {/* Print Only Header */}
          <div className="hidden print:block border-b-2 border-slate-200 pb-4 mb-8">
            <h1 className="text-3xl font-black">Performance Audit Report</h1>
            <p className="text-slate-500">Generated on {new Date().toLocaleDateString()} for John Doe</p>
          </div>

          {/* Top Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard label={t('totalRevenue')} value={`${stats.totalRevenue.toLocaleString()} EGP`} trend="+12.5%" icon={DollarSign} color="pink" isDarkMode={isDarkMode} />
            <StatCard label={t('chatConversion')} value={`${stats.chatConv.toFixed(1)}%`} trend="+5%" icon={MessageSquare} color="amber" isDarkMode={isDarkMode} />
            <StatCard label={t('callConversion')} value={`${stats.callConv.toFixed(1)}%`} trend="+1%" icon={Users} color="rose" isDarkMode={isDarkMode} />
            <StatCard label={t('totalOrders')} value={stats.totalOrders} trend="+8%" icon={ShoppingCart} color="emerald" isDarkMode={isDarkMode} />
          </div>

          <div className="space-y-8">
            {activeTab === DashboardTab.OVERVIEW && <OverviewSection data={data} platformRankings={platformRankings} stats={stats} isDarkMode={isDarkMode} lang={lang} />}
            {activeTab === DashboardTab.CALL_CENTER && <CallCenterSection data={data} isDarkMode={isDarkMode} lang={lang} />}
            {activeTab === DashboardTab.MODERATORS && <ModeratorsSection data={data} isDarkMode={isDarkMode} lang={lang} />}
            {activeTab === DashboardTab.PLATFORMS && <PlatformRanksSection platformRankings={platformRankings} isDarkMode={isDarkMode} lang={lang} />}
            {activeTab === DashboardTab.ANALYSIS && <AnalysisSection data={data} isDarkMode={isDarkMode} lang={lang} />}
            {activeTab === DashboardTab.LEADERBOARD && <LeaderboardSection data={data} isDarkMode={isDarkMode} lang={lang} />}
            {activeTab === DashboardTab.SHIFTS && <ShiftsSection data={data} isDarkMode={isDarkMode} lang={lang} />}
            {activeTab === DashboardTab.ADMIN && isAdmin && <AdminSection
              handleExcelUpload={handleExcelUpload}
              handleDeleteMonth={handleDeleteMonth}
              setSelectedMonth={setSelectedMonth}
              setActiveTab={setActiveTab}
              isDarkMode={isDarkMode}
              uploadMonth={uploadMonth}
              setUploadMonth={setUploadMonth}
              uploadYear={uploadYear}
              setUploadYear={setUploadYear}
              dataByMonth={dataByMonth}
              lang={lang}
            />}

          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ label, value, trend, icon: Icon, color, isDarkMode }: any) => {
  const colorMap: any = {
    pink: 'bg-pink-50 text-pink-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    rose: 'bg-rose-50 text-rose-600',
    amber: 'bg-amber-50 text-amber-600',
  };
  const darkColorMap: any = {
    pink: 'bg-pink-900/30 text-pink-400',
    emerald: 'bg-emerald-900/30 text-emerald-400',
    rose: 'bg-rose-900/30 text-rose-400',
    amber: 'bg-amber-900/30 text-amber-400',
  };
  return (
    <div className={`p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow print:border-slate-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl print:bg-slate-100 ${isDarkMode ? darkColorMap[color] : colorMap[color]}`}>
          <Icon size={24} />
        </div>
        <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase no-print ${isDarkMode ? 'bg-emerald-900/30 text-emerald-400' : 'bg-emerald-100 text-emerald-700'}`}>
          {trend}
        </span>
      </div>
      <p className={`text-sm font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{label}</p>
      <h4 className={`text-2xl font-bold mt-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{value}</h4>
    </div>
  );
};

const AlertItem = ({ title, message, type }: { title: string, message: string, type: 'critical' | 'warning' | 'info' }) => {
  const styles = {
    critical: 'bg-rose-50 border-rose-100 text-rose-800',
    warning: 'bg-amber-50 border-amber-100 text-amber-800',
    info: 'bg-indigo-50 border-indigo-100 text-indigo-800',
  };
  return (
    <div className={`p-4 rounded-xl border ${styles[type]} text-sm`}>
      <p className="font-bold">{title}</p>
      <p className="opacity-90 leading-snug mt-1">{message}</p>
    </div>
  );
};

const OverviewSection = ({ data, platformRankings, stats, isDarkMode, lang }: { data: BusinessData, platformRankings: any[], stats: any, isDarkMode: boolean, lang: Language }) => {
  const t = (key: keyof typeof translations['en']) => (translations[lang] as any)[key] || (translations['en'] as any)[key];
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className={`p-8 rounded-2xl border shadow-sm print:border-slate-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <h3 className={`text-lg font-bold mb-6 flex items-center gap-2 ${isDarkMode ? 'text-white' : ''}`}>
          <Activity size={20} className="text-indigo-600" /> {t('platformOrdersVsChats')}
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={platformRankings} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
              <Legend verticalAlign="top" height={36} />
              <Bar dataKey="chats" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={40} name={t('totalChats')} />
              <Bar dataKey="orders" fill="#db2777" radius={[4, 4, 0, 0]} barSize={40} name={t('totalOrders')} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`p-8 rounded-3xl text-white shadow-xl relative overflow-hidden print:bg-white print:text-black print:border print:border-slate-300 print:from-white print:to-white ${isDarkMode ? 'bg-slate-800' : 'bg-gradient-to-br from-pink-500 to-pink-700'}`}>
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none no-print">
          <ArrowRightLeft size={160} />
        </div>
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 print:text-black">
            <TrendingUp size={24} className={`print:text-pink-600 ${isDarkMode ? 'text-pink-400' : 'text-pink-200'}`} /> {t('channelEfficiencyBattle')}
          </h3>
          <div className="flex flex-col md:flex-row items-center justify-around gap-8">
            <div className="text-center group">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 border print:bg-slate-100 print:border-slate-300 ${isDarkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-white/10 border-white/20'}`}>
                <PhoneCall size={32} className={`print:text-indigo-600 ${isDarkMode ? 'text-indigo-400' : 'text-white'}`} />
              </div>
              <p className={`text-xs font-bold uppercase tracking-widest mb-1 print:text-slate-500 ${isDarkMode ? 'text-slate-400' : 'text-indigo-200'}`}>{t('callCenter')}</p>
              <h4 className={`text-4xl font-black print:text-black ${isDarkMode ? 'text-white' : 'text-white'}`}>{stats.callConv.toFixed(1)}%</h4>
            </div>

            <div className="flex flex-col items-center">
              <div className={`px-4 py-2 rounded-full border text-xs font-black uppercase tracking-tighter print:text-slate-400 ${isDarkMode ? 'bg-slate-900/50 border-slate-700 text-slate-500' : 'bg-indigo-500/30 border-white/20 text-indigo-100'}`}>VS</div>
            </div>

            <div className="text-center group">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 border print:bg-slate-100 print:border-slate-300 ${isDarkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-white/10 border-white/20'}`}>
                <MessageSquare size={32} className={`print:text-indigo-600 ${isDarkMode ? 'text-indigo-400' : 'text-white'}`} />
              </div>
              <p className={`text-xs font-bold uppercase tracking-widest mb-1 print:text-slate-500 ${isDarkMode ? 'text-slate-400' : 'text-indigo-200'}`}>{t('chatCommerce')}</p>
              <h4 className={`text-4xl font-black print:text-black ${isDarkMode ? 'text-white' : 'text-white'}`}>{stats.chatConv.toFixed(1)}%</h4>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 print:break-before-page">
        <div className={`p-8 rounded-2xl border shadow-sm print:border-slate-300 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200'}`}>
          <h3 className={`text-lg font-bold mb-6 ${isDarkMode ? 'text-white' : ''}`}>{t('channelShare')}</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={platformRankings} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="orders">
                  {platformRankings.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`p-8 rounded-2xl border shadow-sm print:border-slate-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
          <h3 className={`text-lg font-bold mb-6 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            <PhoneCall size={20} className="text-indigo-600" /> {t('agentEfficiency')}
          </h3>
          <div className="space-y-4">
            {data.agents.slice(0, 4).map(agent => (
              <div key={agent.id} className="space-y-1">
                <div className={`flex justify-between text-xs font-bold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  <span>{agent.name}</span>
                  <span>{(agent.conversionRate * 100).toFixed(1)}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-pink-500" style={{ width: `${agent.conversionRate * 300}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const CallCenterSection = ({ data, isDarkMode, lang }: { data: BusinessData, isDarkMode: boolean, lang: Language }) => {
  const t = (key: keyof typeof translations['en']) => (translations[lang] as any)[key] || (translations['en'] as any)[key];
  const sorted = [...data.agents].sort((a, b) => b.conversionRate - a.conversionRate);
  return (
    <div className={`rounded-2xl border shadow-sm overflow-hidden animate-in slide-in-from-right-4 print:border-slate-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
      <div className={`p-6 border-b transition-colors ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50/50 border-slate-100'} print:bg-white`}>
        <h3 className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{t('callCenterPerformanceRanks')}</h3>
      </div>
      <table className="w-full text-left">
        <thead className={`transition-colors ${isDarkMode ? 'bg-slate-900/50 text-slate-400' : 'bg-slate-100/50 text-slate-500'} text-[10px] font-black uppercase tracking-widest border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-200'} print:bg-white`}>
          <tr>
            <th className="px-6 py-4">{t('rank')}</th>
            <th className="px-6 py-4">{t('agent')}</th>
            <th className="px-6 py-4 text-center">{t('shift')}</th>
            <th className="px-6 py-4 text-center">{t('date')}</th>
            <th className="px-6 py-4 text-center">{t('calls')}</th>
            <th className="px-6 py-4 text-center">{t('orders')}</th>
            <th className="px-6 py-4 text-center">{t('convRate')}</th>
            <th className="px-6 py-4 text-center">{t('revenue')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {sorted.map((agent, index) => (
            <tr key={agent.id} className="hover:bg-indigo-50/30 transition-colors">
              <td className={`px-6 py-4 font-bold ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{index + 1}</td>
              <td className={`px-6 py-4 font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-900'}`}>{agent.name}</td>
              <td className="px-6 py-4 text-center">
                {agent.shift ? (
                  <span className={`px-2 py-1 rounded-lg text-xs font-bold ${agent.shift === 'Morning' ? 'bg-amber-100 text-amber-700' :
                    agent.shift === 'Between' ? 'bg-emerald-100 text-emerald-700' :
                      agent.shift === 'Night' ? 'bg-purple-100 text-purple-700' :
                        'bg-slate-100 text-slate-700'
                    }`}>
                    {t(agent.shift.toLowerCase() as any) || agent.shift}
                  </span>
                ) : '-'}
              </td>
              <td className={`px-6 py-4 text-center text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {agent.date ? new Date(agent.date).toLocaleDateString('en-GB') : '-'}
              </td>
              <td className="px-6 py-4 text-center">{agent.calls}</td>
              <td className="px-6 py-4 text-center font-bold text-pink-600">{agent.orders}</td>
              <td className="px-6 py-4 text-center">
                <span className={`px-2 py-1 rounded-lg text-xs font-bold ${isDarkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                  {(agent.conversionRate * 100).toFixed(1)}%
                </span>
              </td>
              <td className="px-6 py-4 text-center font-bold text-emerald-600">
                {agent.totalSales.toLocaleString()} EGP
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const ModeratorsSection = ({ data, isDarkMode, lang }: { data: BusinessData, isDarkMode: boolean, lang: Language }) => {
  const t = (key: keyof typeof translations['en']) => (translations[lang] as any)[key] || (translations['en'] as any)[key];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-right-4">
      {data.moderators.map(mod => (
        <div key={mod.id} className={`p-6 rounded-2xl border shadow-sm print:border-slate-300 transition-colors ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h4 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{mod.name}</h4>
              <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{mod.chats} {t('chats')} · {mod.totalSales.toLocaleString()} EGP {t('revenue')}</p>
            </div>
            <div className={`px-3 py-1 rounded-lg font-bold print:border ${isDarkMode ? 'bg-pink-900/40 text-pink-300 border-pink-500/30' : 'bg-pink-50 text-pink-700 border-pink-100'}`}>
              {(mod.conversionRate * 100).toFixed(1)}%
            </div>
          </div>

          {/* Shift and Date */}
          {(mod.shift || mod.date) && (
            <div className="flex gap-2 mb-4 flex-wrap">
              {mod.shift && (
                <span className={`px-2 py-1 rounded-lg text-xs font-bold ${mod.shift === 'Morning' ? 'bg-amber-100 text-amber-700' :
                  mod.shift === 'Between' ? 'bg-emerald-100 text-emerald-700' :
                    mod.shift === 'Night' ? 'bg-purple-100 text-purple-700' :
                      'bg-slate-100 text-slate-700'
                  }`}>
                  🕐 {t(mod.shift?.toLowerCase() as any) || mod.shift}
                </span>
              )}
              {mod.date && (
                <span className={`px-2 py-1 rounded-lg text-xs font-bold ${isDarkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-700'}`}>
                  📅 {new Date(mod.date).toLocaleDateString('en-GB')}
                </span>
              )}
            </div>
          )}

          <div className="space-y-4">
            <MiniBar label="Instagram" value={mod.platforms.instagram.chats} color="bg-pink-500" isDarkMode={isDarkMode} />
            <MiniBar label="Facebook" value={mod.platforms.facebook.chats} color="bg-blue-600" isDarkMode={isDarkMode} />
            <MiniBar label="WhatsApp" value={mod.platforms.whatsapp.chats} color="bg-green-500" isDarkMode={isDarkMode} />
          </div>
        </div>
      ))}
    </div>
  );
};

const MiniBar = ({ label, value, color, isDarkMode }: { label: string, value: number, color: string, isDarkMode?: boolean }) => (
  <div className="space-y-1">
    <div className={`flex justify-between text-[10px] font-bold uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
    <div className={`h-1.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
      <div className={`h-full ${color}`} style={{ width: `${Math.min(value / 5, 100)}%` }} />
    </div>
  </div>
);

const PlatformRanksSection = ({ platformRankings, isDarkMode, lang }: { platformRankings: any[], isDarkMode: boolean, lang: Language }) => {
  const t = (key: keyof typeof translations['en']) => (translations[lang] as any)[key] || (translations['en'] as any)[key];
  return (
    <div className="space-y-8 animate-in slide-in-from-right-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {platformRankings.map((platform, index) => {
          const Icon = platform.icon;
          const medals = ['text-amber-400', 'text-slate-400', 'text-amber-700'];
          return (
            <div key={platform.name} className={`p-8 rounded-2xl border shadow-sm relative overflow-hidden group hover:shadow-lg transition-all print:border-slate-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-2xl border transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
                    <Icon size={32} style={{ color: platform.color }} />
                  </div>
                  <Medal className={`${medals[index]}`} size={32} fill="currentColor" />
                </div>
                <h4 className={`text-2xl font-black mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{platform.name}</h4>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{t('orders')}</p>
                    <p className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{platform.orders.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{t('convRate')}</p>
                    <p className={`text-xl font-black ${isDarkMode ? 'text-pink-400' : 'text-pink-600'}`}>{platform.conversion.toFixed(1)}%</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const AnalysisSection = ({ data, isDarkMode, lang }: { data: BusinessData, isDarkMode: boolean, lang: Language }) => {
  const t = (key: keyof typeof translations['en']) => (translations[lang] as any)[key] || (translations['en'] as any)[key];
  const [selectedId, setSelectedId] = useState<string>('');

  const allEmployees = [
    ...data.agents.map(a => ({ ...a, type: 'Agent' })),
    ...data.moderators.map(m => ({ ...m, type: 'Moderator' }))
  ];

  const selectedEmployee = allEmployees.find(e => e.id === selectedId);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className={`p-8 rounded-2xl border shadow-sm ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{t('employeeDeepDive')}</h3>
            <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{t('selectEmployee')}</p>
          </div>
          <div className="w-full md:w-64">
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border-2 outline-none font-bold transition-all ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-indigo-500'}`}
            >
              <option value="">{t('chooseEmployee')}</option>
              <optgroup label={t('callCenterAgents')}>
                {data.agents.map(a => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </optgroup>
              <optgroup label={t('moderators')}>
                {data.moderators.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>

        {selectedEmployee ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{t('totalRevenue')}</p>
                <h4 className={`text-2xl font-black ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                  {selectedEmployee.totalSales.toLocaleString()} EGP
                </h4>
              </div>
              <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{t('orders')}</p>
                <h4 className={`text-2xl font-black ${isDarkMode ? 'text-pink-400' : 'text-pink-600'}`}>
                  {selectedEmployee.orders}
                </h4>
              </div>
              <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{t('convRate')}</p>
                <h4 className={`text-2xl font-black ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>
                  {(selectedEmployee.conversionRate * 100).toFixed(2)}%
                </h4>
              </div>
              <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{t('workload')}</p>
                <h4 className={`text-2xl font-black ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {'calls' in selectedEmployee ? selectedEmployee.calls : selectedEmployee.chats} {'calls' in selectedEmployee ? t('calls') : t('chats')}
                </h4>
              </div>
            </div>

            {/* Moderator Specific Platform Breakdown */}
            {'platforms' in selectedEmployee && (
              <div className={`p-8 rounded-2xl border ${isDarkMode ? 'bg-slate-900/30 border-slate-700/50' : 'bg-indigo-50/50 border-indigo-100/50'}`}>
                <h4 className={`text-lg font-bold mb-6 flex items-center gap-2 ${isDarkMode ? 'text-white' : ''}`}>
                  <Globe size={20} className="text-pink-600" /> {t('moderatorSpecific')}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-4">
                    <div className={`flex justify-between items-center text-sm font-bold ${isDarkMode ? 'text-slate-300' : ''}`}>
                      <span className="flex items-center gap-2"><Instagram size={16} className="text-pink-500" /> Instagram</span>
                      <span>{selectedEmployee.platforms.instagram.chats}</span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
                      <div className="h-full bg-pink-500" style={{ width: `${Math.min(selectedEmployee.platforms.instagram.chats / 5, 100)}%` }} />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className={`flex justify-between items-center text-sm font-bold ${isDarkMode ? 'text-slate-300' : ''}`}>
                      <span className="flex items-center gap-2"><Facebook size={16} className="text-blue-600" /> Facebook</span>
                      <span>{selectedEmployee.platforms.facebook.chats}</span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
                      <div className="h-full bg-blue-600" style={{ width: `${Math.min(selectedEmployee.platforms.facebook.chats / 5, 100)}%` }} />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className={`flex justify-between items-center text-sm font-bold ${isDarkMode ? 'text-slate-300' : ''}`}>
                      <span className="flex items-center gap-2"><MessageSquare size={16} className="text-green-500" /> WhatsApp</span>
                      <span>{selectedEmployee.platforms.whatsapp.chats}</span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
                      <div className="h-full bg-green-500" style={{ width: `${Math.min(selectedEmployee.platforms.whatsapp.chats / 5, 100)}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className={`p-10 rounded-3xl bg-slate-900 text-white relative overflow-hidden`}>
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <BrainCircuit size={120} />
              </div>
              <h4 className="text-xl font-bold mb-4 flex items-center gap-3">
                <Zap size={24} className="text-yellow-400" /> {t('aiVerdict')}
              </h4>
              <p className="text-slate-300 leading-relaxed text-lg italic">
                {selectedEmployee.conversionRate > 0.4 ?
                  `${selectedEmployee.name} is demonstrating elite performance patterns this month. Their efficiency of ${(selectedEmployee.conversionRate * 100).toFixed(1)}% is significantly above the cohort average. Potential candidate for team lead or quality assurance mentorship.` :
                  `${selectedEmployee.name} shows consistency in their throughput. Focus areas could include closing techniques to bridge the gap toward a 40%+ conversion threshold.`}
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-200">
            <Users size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-400 font-medium text-lg">{t('selectEmployeePrompt')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const LeaderboardSection = ({ data, isDarkMode, lang }: { data: BusinessData, isDarkMode: boolean, lang: Language }) => {
  const t = (key: keyof typeof translations['en']) => (translations[lang] as any)[key] || (translations['en'] as any)[key];
  const [metric, setMetric] = useState<'revenue' | 'conversion' | 'orders'>('revenue');

  const allPerformers = useMemo(() => {
    const combined = [
      ...data.agents.map(a => ({ ...a, type: 'Agent' })),
      ...data.moderators.map(m => ({ ...m, type: 'Moderator' }))
    ];

    return combined.sort((a, b) => {
      if (metric === 'revenue') return b.totalSales - a.totalSales;
      if (metric === 'conversion') return b.conversionRate - a.conversionRate;
      return b.orders - a.orders;
    });
  }, [data, metric]);

  const top3 = allPerformers.slice(0, 3);
  const remaining = allPerformers.slice(3);

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{t('performanceLeaderboard')}</h3>
          <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{t('rankingByKPIs')}</p>
        </div>
        <div className={`flex p-1 rounded-xl ${isDarkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
          {(['revenue', 'conversion', 'orders'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMetric(m)}
              className={`px-4 py-2 rounded-lg text-xs font-bold capitalize transition-all ${metric === m
                ? 'bg-white shadow-sm text-pink-600'
                : `text-slate-500 hover:text-slate-700`
                }`}
            >
              {m === 'revenue' ? t('revenue') : m === 'conversion' ? t('convRate') : t('orders')}
            </button>
          ))}
        </div>
      </div>

      {/* Podium UI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end pt-12">
        {/* Silver - 2nd Place */}
        {top3[1] && (
          <div className="order-2 md:order-1 flex flex-col items-center">
            <div className={`w-24 h-24 rounded-full border-4 border-slate-300 relative mb-4 shadow-lg overflow-hidden flex items-center justify-center ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
              <Medal className="text-slate-400" size={40} />
            </div>
            <div className={`w-full p-6 pb-8 rounded-t-3xl text-center border-t-4 border-slate-300 ${isDarkMode ? 'bg-slate-800' : 'bg-white shadow-sm'}`}>
              <p className="text-sm font-black mb-1 text-slate-400">{t('rank')} #2</p>
              <h4 className={`font-bold text-lg truncate ${isDarkMode ? 'text-white' : ''}`}>{top3[1].name}</h4>
              <p className="text-pink-600 font-bold">
                {metric === 'revenue' ? `${top3[1].totalSales.toLocaleString()} EGP` : metric === 'conversion' ? `${(top3[1].conversionRate * 100).toFixed(1)}%` : `${top3[1].orders} ${t('orders')}`}
              </p>
            </div>
          </div>
        )}

        {/* Gold - 1st Place */}
        {top3[0] && (
          <div className="order-1 md:order-2 flex flex-col items-center scale-110 z-10">
            <div className={`w-28 h-28 rounded-full border-4 border-amber-400 relative mb-4 shadow-2xl overflow-hidden flex items-center justify-center ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
              <Trophy className="text-amber-500 animate-pulse" size={48} />
              <div className="absolute top-0 right-0 bg-amber-400 text-white p-1 rounded-bl-lg">
                < Award size={16} />
              </div>
            </div>
            <div className={`w-full p-8 pb-10 rounded-t-3xl text-center border-t-4 border-amber-400 ${isDarkMode ? 'bg-slate-800' : 'bg-white shadow-xl'}`}>
              <p className="text-xs font-black mb-1 text-amber-500 uppercase tracking-widest">{t('masterOfSales')}</p>
              <h4 className={`font-black text-xl truncate ${isDarkMode ? 'text-white' : ''}`}>{top3[0].name}</h4>
              <p className="text-pink-600 font-black text-lg">
                {metric === 'revenue' ? `${top3[0].totalSales.toLocaleString()} EGP` : metric === 'conversion' ? `${(top3[0].conversionRate * 100).toFixed(1)}%` : `${top3[0].orders} ${t('orders')}`}
              </p>
            </div>
          </div>
        )}

        {/* Bronze - 3rd Place */}
        {top3[2] && (
          <div className="order-3 flex flex-col items-center">
            <div className={`w-24 h-24 rounded-full border-4 border-amber-800 relative mb-4 shadow-lg overflow-hidden flex items-center justify-center ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
              <Medal className="text-amber-800" size={40} />
            </div>
            <div className={`w-full p-6 pb-8 rounded-t-3xl text-center border-t-4 border-amber-800 ${isDarkMode ? 'bg-slate-800' : 'bg-white shadow-sm'}`}>
              <p className="text-sm font-black mb-1 text-amber-800">{t('rank')} #3</p>
              <h4 className={`font-bold text-lg truncate ${isDarkMode ? 'text-white' : ''}`}>{top3[2].name}</h4>
              <p className="text-pink-600 font-bold">
                {metric === 'revenue' ? `${top3[2].totalSales.toLocaleString()} EGP` : metric === 'conversion' ? `${(top3[2].conversionRate * 100).toFixed(1)}%` : `${top3[2].orders} ${t('orders')}`}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Full List */}
      <div className={`rounded-2xl border shadow-sm overflow-hidden ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <table className="w-full text-left">
          <thead className={`text-[10px] font-black uppercase tracking-widest border-b ${isDarkMode ? 'bg-slate-700 text-slate-400 border-slate-600' : 'bg-slate-50 text-slate-500 border-slate-100'}`}>
            <tr>
              <th className="px-6 py-4">{t('rank')}</th>
              <th className="px-6 py-4">{t('name')}</th>
              <th className="px-6 py-4">{t('role')}</th>
              <th className="px-6 py-4 text-center">{t('revenue')}</th>
              <th className="px-6 py-4 text-center">{t('convRate')}</th>
              <th className="px-6 py-4 text-center">{t('workload')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {remaining.map((p, i) => (
              <tr key={p.id} className="hover:bg-indigo-50/30 transition-colors">
                <td className="px-6 py-4 font-bold text-slate-400">#{i + 4}</td>
                <td className="px-6 py-4 font-bold">{p.name}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter ${p.type === 'Agent' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                    {p.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-center font-bold text-emerald-600">{p.totalSales.toLocaleString()} EGP</td>
                <td className="px-6 py-4 text-center">
                  <div className="flex flex-col items-center">
                    <span className="font-bold">{(p.conversionRate * 100).toFixed(1)}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center text-slate-500 font-medium">
                  {'calls' in p ? p.calls : p.chats} {'calls' in p ? t('calls') : t('chats')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ShiftsSection = ({ data, isDarkMode, lang }: { data: BusinessData, isDarkMode: boolean, lang: Language }) => {
  const t = (key: keyof typeof translations['en']) => (translations[lang] as any)[key] || (translations['en'] as any)[key];
  const shiftStats = useMemo(() => {
    const all = [...data.agents, ...data.moderators];
    const morning = all.filter(e => e.shift?.toLowerCase().includes('morn'));
    const between = all.filter(e => e.shift?.toLowerCase().includes('bet') || e.shift?.toLowerCase().includes('mid'));
    const night = all.filter(e => e.shift?.toLowerCase().includes('nigh') && !e.shift?.toLowerCase().includes('over'));
    const overnight = all.filter(e => e.shift?.toLowerCase().includes('over') || e.shift?.toLowerCase().includes('overnight'));

    const calc = (group: any[]) => {
      const revenue = group.reduce((acc, curr) => acc + curr.totalSales, 0);
      const orders = group.reduce((acc, curr) => acc + curr.orders, 0);
      const leads = group.reduce((acc, curr) => acc + ('calls' in curr ? curr.calls : curr.chats), 0);
      return { revenue, orders, leads, conv: leads > 0 ? (orders / leads) * 100 : 0 };
    };

    return [
      { name: 'Morning', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50', darkBg: 'bg-amber-900/20', ...calc(morning) },
      { name: 'Between', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-50', darkBg: 'bg-emerald-900/20', ...calc(between) },
      { name: 'Night', icon: MessageSquare, color: 'text-purple-500', bg: 'bg-purple-50', darkBg: 'bg-purple-900/20', ...calc(night) },
      { name: 'Overnight', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50', darkBg: 'bg-blue-900/20', ...calc(overnight) },
    ];
  }, [data]);

  const winner = [...shiftStats].sort((a, b) => b.revenue - a.revenue)[0];

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{t('shiftIntelligence')}</h3>
          <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{t('deepDiveShifts')}</p>
        </div>
        {winner && winner.revenue > 0 && (
          <div className="bg-emerald-500 text-white px-4 py-2 rounded-2xl flex items-center gap-2 shadow-lg animate-bounce">
            <Trophy size={16} /> <span className="text-xs font-black uppercase">{t('winningShift')}: {t(winner.name.toLowerCase() as any) || winner.name}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {shiftStats.map((s) => (
          <div key={s.name} className={`p-8 rounded-3xl border shadow-sm flex flex-col h-full ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl ${isDarkMode ? s.darkBg : s.bg}`}>
                <s.icon className={s.color} size={32} />
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('revenue')}</p>
                <h4 className={`text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{s.revenue.toLocaleString()} EGP</h4>
              </div>
            </div>

            <div className="space-y-6 flex-1">
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-400 uppercase">{t('convRate')}</span>
                  <span className="text-pink-600 font-black">{s.conv.toFixed(1)}%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className={`h-full ${s.color.replace('text', 'bg')}`} style={{ width: `${s.conv}%` }} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className={`p-4 rounded-2xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">{t('orders')}</p>
                  <p className="text-lg font-black">{s.orders}</p>
                </div>
                <div className={`p-4 rounded-2xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">{'leads' in s ? t('calls') : t('chats')}</p>
                  <p className="text-lg font-black">{s.leads}</p>
                </div>
              </div>
            </div>

            <div className={`mt-6 pt-6 border-t ${isDarkMode ? 'border-slate-700' : 'border-slate-100'} text-[10px] font-bold text-slate-400 text-center italic`}>
              Based on {s.name} shift data input from Excel
            </div>
          </div>
        ))}
      </div>

      {winner && winner.revenue > 0 && (
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-10 rounded-3xl text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <TrendingUp size={160} />
          </div>
          <div className="relative z-10 max-w-2xl">
            <h4 className="text-2xl font-black mb-4 flex items-center gap-3">
              <Zap className="text-yellow-300" /> Strategic Insight
            </h4>
            <p className="text-xl text-indigo-100 leading-relaxed font-medium">
              The <span className="text-white font-black underline underline-offset-4 Decoration-yellow-400">{winner.name} shift</span> is currently your strongest performance engine.
              It generates {winner.revenue.toLocaleString()} EGP with a conversion rate of {winner.conv.toFixed(1)}%.
              Consider allocating your top-tier closers to this block or analyzing their workflow to replicate success in other shifts.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};


const AdminSection = ({
  handleExcelUpload,
  handleDeleteMonth,
  setSelectedMonth,
  setActiveTab,
  isDarkMode,
  uploadMonth,
  setUploadMonth,
  uploadYear,
  setUploadYear,
  dataByMonth,
  lang
}: {
  handleExcelUpload: (e: React.ChangeEvent<HTMLInputElement>) => void,
  handleDeleteMonth: (key: string) => void,
  setSelectedMonth: (key: string) => void,
  setActiveTab: (tab: DashboardTab) => void,
  isDarkMode: boolean,
  uploadMonth: number,
  setUploadMonth: (m: number) => void,
  uploadYear: number,
  setUploadYear: (y: number) => void,
  dataByMonth: Map<string, any>,
  lang: Language
}) => {
  const t = (key: keyof typeof translations['en']) => (translations[lang] as any)[key] || (translations['en'] as any)[key];
  return (
    <div className="space-y-8 animate-in slide-in-from-right-4">
      {/* Excel Upload Card */}
      <div className={`p-8 rounded-3xl border shadow-xl relative overflow-hidden ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-pink-600 p-3 rounded-2xl">
              <Upload className="text-white" size={28} />
            </div>
            <div>
              <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{t('uploadExcelData')}</h3>
              <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{t('importPerformanceData')}</p>
            </div>
          </div>

          {/* Month/Year Selection */}
          <div className={`mb-6 p-6 rounded-2xl ${isDarkMode ? 'bg-slate-700/50' : 'bg-indigo-50 border border-indigo-200'}`}>
            <h4 className={`text-sm font-bold mb-4 ${isDarkMode ? 'text-indigo-400' : 'text-indigo-900'}`}>{t('selectMonthForUpload')}</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`text-xs font-bold mb-2 block ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Month</label>
                <select
                  value={uploadMonth}
                  onChange={(e) => setUploadMonth(parseInt(e.target.value))}
                  className={`w-full px-4 py-3 rounded-xl border-2 outline-none font-bold ${isDarkMode ? 'bg-slate-600 border-slate-500 text-white' : 'bg-white border-indigo-200 text-slate-900'}`}
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                    <option key={m} value={m}>{getMonthName(m, lang)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={`text-xs font-bold mb-2 block ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Year</label>
                <select
                  value={uploadYear}
                  onChange={(e) => setUploadYear(parseInt(e.target.value))}
                  className={`w-full px-4 py-3 rounded-xl border-2 outline-none font-bold ${isDarkMode ? 'bg-slate-600 border-slate-500 text-white' : 'bg-white border-indigo-200 text-slate-900'}`}
                >
                  {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Upload Area */}
          <label className={`block border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all hover:border-indigo-500 hover:bg-indigo-50/50 ${isDarkMode ? 'border-slate-600 bg-slate-700/30 hover:bg-slate-700/50' : 'border-slate-300 bg-slate-50'}`}>
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={handleExcelUpload}
              className="hidden"
            />
            <div className="flex flex-col items-center gap-4">
              <div className={`p-4 rounded-full ${isDarkMode ? 'bg-slate-600' : 'bg-indigo-100'}`}>
                <FileSpreadsheet className="text-indigo-600" size={40} />
              </div>
              <div>
                <h4 className={`text-lg font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {t('clickToUpload')}
                </h4>
                <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {t('excelFilesOnly')}
                </p>
              </div>
            </div>
          </label>

          {/* Instructions */}
          <div className={`mt-6 p-6 rounded-2xl ${isDarkMode ? 'bg-slate-700/50' : 'bg-amber-50 border border-amber-200'}`}>
            <div className="flex items-start gap-3">
              <AlertTriangle className="text-amber-600 mt-1" size={20} />
              <div>
                <h4 className={`font-bold mb-2 ${isDarkMode ? 'text-amber-400' : 'text-amber-900'}`}>{t('importantInstructions')}</h4>
                <ul className={`text-sm space-y-1 ${isDarkMode ? 'text-slate-300' : 'text-amber-800'}`}>
                  <li>• Your Excel file must contain two sheets: <strong>"CALL CENTER"</strong> and <strong>"MOD"</strong></li>
                  <li>• Follow the exact column names shown in the templates below</li>
                  <li>• Conversion Rate should be entered as a percentage (e.g., 46.15 for 46.15%)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Data Vault (History Management) */}
      <div className={`p-8 rounded-3xl border shadow-xl relative overflow-hidden ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-emerald-600 p-3 rounded-2xl">
            <Database className="text-white" size={28} />
          </div>
          <div>
            <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{t('dataVault')}</h3>
            <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{t('manageHistoricalData')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(() => {
            const entries = Array.from(dataByMonth.entries());
            return entries.sort((a, b) => b[0].localeCompare(a[0])).map(([monthKey, monthData]) => {
              const [year, month] = monthKey.split('-');
              const totalRevenue = (monthData.agents || []).reduce((a: any, c: any) => a + (c.totalSales || 0), 0) +
                (monthData.moderators || []).reduce((a: any, c: any) => a + (c.totalSales || 0), 0);
              const totalRecords = (monthData.agents || []).length + (monthData.moderators || []).length;

              return (
                <div key={monthKey} className={`group relative p-6 rounded-3xl border-2 transition-all hover:shadow-2xl hover:-translate-y-1 ${isDarkMode ? 'bg-slate-700/50 border-slate-600 hover:border-pink-500/50' : 'bg-slate-50 border-white hover:border-pink-200'}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div className={`${isDarkMode ? 'bg-slate-600' : 'bg-white'} p-3 rounded-2xl shadow-sm`}>
                      <Calendar className="text-pink-600" size={24} />
                    </div>
                    <button
                      onClick={() => handleDeleteMonth(monthKey)}
                      className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-xl transition-all opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <h4 className={`text-xl font-black mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {getMonthName(parseInt(month), lang)} {year}
                  </h4>
                  <p className={`text-xs font-bold mb-6 uppercase tracking-widest ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {monthKey} {lang === 'ar' ? 'لقطة أداء' : 'Performance Snapshot'}
                  </p>

                  <div className="space-y-3">
                    <div className={`flex justify-between items-center p-3 rounded-xl ${isDarkMode ? 'bg-slate-800/50' : 'bg-white shadow-sm'}`}>
                      <div className="flex items-center gap-2">
                        <Users size={16} className="text-pink-500" />
                        <span className={`text-sm font-bold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{t('records')}</span>
                      </div>
                      <span className={`text-sm font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{totalRecords}</span>
                    </div>

                    <div className={`flex justify-between items-center p-3 rounded-xl ${isDarkMode ? 'bg-slate-800/50' : 'bg-white shadow-sm'}`}>
                      <div className="flex items-center gap-2">
                        <DollarSign size={16} className="text-emerald-500" />
                        <span className={`text-sm font-bold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{t('revenue')}</span>
                      </div>
                      <span className="text-sm font-black text-emerald-600">{totalRevenue.toLocaleString()} EGP</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-600">
                    <button
                      onClick={() => {
                        setSelectedMonth(monthKey);
                        setActiveTab(DashboardTab.OVERVIEW);
                      }}
                      className={`w-full py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isDarkMode ? 'bg-slate-600 hover:bg-pink-600' : 'bg-white border-2 border-slate-100 hover:border-pink-600 hover:text-pink-600'}`}
                    >
                      {lang === 'ar' ? 'عرض التقرير' : 'View Report'}
                    </button>
                  </div>
                </div>
              );
            });
          })()}
        </div>
      </div>

      {/* Template Examples */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Call Center Template */}
        <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-rose-100 p-2 rounded-lg">
              <PhoneCall className="text-rose-600" size={20} />
            </div>
            <div>
              <h4 className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Call Center Sheet Template</h4>
              <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Sheet name: "CALL CENTER"</p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200">
            <img
              src="C:/Users/pc/.gemini/antigravity/brain/c28c2888-1952-428e-9151-787fa82cedc3/uploaded_media_1_1770987066828.png"
              alt="Call Center Excel Template"
              className="w-full"
            />
          </div>

          <div className={`mt-4 p-4 rounded-lg ${isDarkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
            <h5 className={`text-xs font-bold mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Required Columns:</h5>
            <ul className={`text-xs space-y-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              <li>• <code className="bg-slate-200 px-1 rounded">Name</code></li>
              <li>• <code className="bg-slate-200 px-1 rounded">Calls</code></li>
              <li>• <code className="bg-slate-200 px-1 rounded">Orders</code></li>
              <li>• <code className="bg-slate-200 px-1 rounded">Conversion Rate (%)</code></li>
              <li>• <code className="bg-slate-200 px-1 rounded">total sales</code></li>
            </ul>
          </div>
        </div>

        {/* Moderators Template */}
        <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-indigo-100 p-2 rounded-lg">
              <MessageSquare className="text-indigo-600" size={20} />
            </div>
            <div>
              <h4 className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Moderators Sheet Template</h4>
              <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Sheet name: "MOD"</p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200">
            <img
              src="C:/Users/pc/.gemini/antigravity/brain/c28c2888-1952-428e-9151-787fa82cedc3/uploaded_media_0_1770987066828.png"
              alt="Moderators Excel Template"
              className="w-full"
            />
          </div>

          <div className={`mt-4 p-4 rounded-lg ${isDarkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
            <h5 className={`text-xs font-bold mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Required Columns:</h5>
            <ul className={`text-xs space-y-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              <li>• <code className="bg-slate-200 px-1 rounded">Name</code>, <code className="bg-slate-200 px-1 rounded">total Chats</code>, <code className="bg-slate-200 px-1 rounded">total Orders</code></li>
              <li>• <code className="bg-slate-200 px-1 rounded">Conversion Rate [%]</code>, <code className="bg-slate-200 px-1 rounded">total sales</code></li>
              <li>• <code className="bg-slate-200 px-1 rounded">Instagram Chats</code>, <code className="bg-slate-200 px-1 rounded">Instagram Orders</code></li>
              <li>• <code className="bg-slate-200 px-1 rounded">Facebook Chats</code>, <code className="bg-slate-200 px-1 rounded">Facebook Orders</code></li>
              <li>• <code className="bg-slate-200 px-1 rounded">WhatsApp Chats</code>, <code className="bg-slate-200 px-1 rounded">WhatsApp Orders</code></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Success Tips */}
      <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-emerald-50 border-emerald-200'}`}>
        <div className="flex items-start gap-3">
          <CheckCircle2 className="text-emerald-600 mt-1" size={20} />
          <div>
            <h4 className={`font-bold mb-2 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-900'}`}>Pro Tips for Success</h4>
            <ul className={`text-sm space-y-1 ${isDarkMode ? 'text-slate-300' : 'text-emerald-800'}`}>
              <li>• Make sure column headers match exactly (case-sensitive)</li>
              <li>• Remove any empty rows at the top of your sheets</li>
              <li>• Ensure all numeric fields contain numbers only</li>
              <li>• Save your file as .xlsx format for best compatibility</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

