
export interface Agent {
  id: string;
  name: string;
  calls: number;
  orders: number;
  conversionRate: number;
  totalSales: number;
  shift?: string; // Morning, Between, Night, Over Night
  date?: string; // ISO date string
}

export interface PlatformStats {
  chats: number;
  orders: number;
}

export interface Moderator {
  id: string;
  name: string;
  chats: number;
  orders: number;
  conversionRate: number;
  totalSales: number;
  shift?: string; // Morning, Between, Night, Over Night
  date?: string; // ISO date string
  platforms: {
    instagram: PlatformStats;
    facebook: PlatformStats;
    whatsapp: PlatformStats;
  };
}

export interface BusinessData {
  agents: Agent[];
  moderators: Moderator[];
}

export interface MonthlyData {
  month: number; // 1-12
  year: number;
  data: BusinessData;
}

export enum DashboardTab {
  OVERVIEW = 'overview',
  CALL_CENTER = 'call-center',
  MODERATORS = 'moderators',
  PLATFORMS = 'platform-ranks',
  ANALYSIS = 'analysis',
  LEADERBOARD = 'leaderboard',
  SHIFTS = 'shifts',
  ADMIN = 'admin',
  REPORTS = 'reports',
}

