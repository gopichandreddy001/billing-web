export interface BillItem {
  companyName: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  subTotal: number;
}

export interface Bill {
  id: string;
  billNumber: string;
  customerName: string;
  mobileNumber: string;
  billDate: string;
  grandTotal: number;
  createdAt: string;
  items?: BillItem[];
}
