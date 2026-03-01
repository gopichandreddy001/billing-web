export interface MonthlyRevenue {
  month: string;
  revenue: number;
}

export interface TopCustomer {
  customerName: string;
  totalSpend: number;
  billCount: number;
}

export interface TopCompany {
  companyName: string;
  totalRevenue: number;
}

export interface Dashboard {
  totalRevenue: number;
  totalBills: number;
  totalCustomers: number;
  averageBillValue: number;
  revenueByMonth: MonthlyRevenue[];
  topCustomers: TopCustomer[];
  topCompanies: TopCompany[];
}
