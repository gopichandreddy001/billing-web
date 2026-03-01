import { Bill } from "@/types/bill";
import { Dashboard } from "@/types/dashboard";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function getAllBills(): Promise<Bill[]> {
  const res = await fetch(`${BASE_URL}/bills`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch bills");
  return res.json();
}

export async function getBillByNumber(billNumber: string): Promise<Bill> {
  const res = await fetch(`${BASE_URL}/bills/${billNumber}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Bill not found");
  return res.json();
}

export async function deleteBill(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/bills/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete bill");
}

export async function getDashboard(): Promise<Dashboard> {
  const res = await fetch(`${BASE_URL}/bills/dashboard`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch dashboard");
  return res.json();
}
