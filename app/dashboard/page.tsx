"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { getDashboard } from "@/lib/api";
import { Dashboard } from "@/types/dashboard";
import Link from "next/link";

export default function DashboardPage() {
  const [data, setData] = useState<Dashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard()
      .then(setData)
      .catch(() => setError("Failed to load dashboard. Is the API running?"))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-500 dark:text-gray-400">
        Loading dashboard...
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-red-500">
        {error}
      </div>
    );
  if (!data) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Om Sai Services — Dashboard
          </h1>
          <Link href="/" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            ← Admin Panel
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Revenue" value={`₹${data.totalRevenue.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`} color="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800" />
          <StatCard label="Total Bills" value={String(data.totalBills)} color="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800" />
          <StatCard label="Total Customers" value={String(data.totalCustomers)} color="bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800" />
          <StatCard label="Avg Bill Value" value={`₹${data.averageBillValue.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`} color="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800" />
        </div>

        {/* Revenue by Month Chart */}
        <div className="bg-white dark:bg-gray-800 rounded shadow p-6 mb-6">
          <h2 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-4">
            Revenue by Month
          </h2>
          {data.revenueByMonth.length === 0 ? (
            <p className="text-gray-400 dark:text-gray-500 text-sm">No data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data.revenueByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9ca3af" }} />
                <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#1f2937", border: "none", color: "#f9fafb" }}
                  formatter={(value) => [
                    `₹${Number(value).toFixed(2)}`,
                    "Revenue",
                  ]}
                />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Top Customers */}
          <div className="bg-white dark:bg-gray-800 rounded shadow p-6">
            <h2 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-4">
              Top 5 Customers
            </h2>
            {data.topCustomers.length === 0 ? (
              <p className="text-gray-400 dark:text-gray-500 text-sm">No data yet.</p>
            ) : (
              <table className="w-full text-sm">
                <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase border-b dark:border-gray-700">
                  <tr>
                    <th className="py-2 text-left">Customer</th>
                    <th className="py-2 text-center">Bills</th>
                    <th className="py-2 text-right">Total Spend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {data.topCustomers.map((c, i) => (
                    <tr key={i} className="text-gray-800 dark:text-gray-200">
                      <td className="py-2">{c.customerName}</td>
                      <td className="py-2 text-center">{c.billCount}</td>
                      <td className="py-2 text-right font-medium">
                        ₹{c.totalSpend.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Top Companies */}
          <div className="bg-white dark:bg-gray-800 rounded shadow p-6">
            <h2 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-4">
              Top 5 Companies
            </h2>
            {data.topCompanies.length === 0 ? (
              <p className="text-gray-400 dark:text-gray-500 text-sm">No data yet.</p>
            ) : (
              <table className="w-full text-sm">
                <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase border-b dark:border-gray-700">
                  <tr>
                    <th className="py-2 text-left">Company</th>
                    <th className="py-2 text-right">Total Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {data.topCompanies.map((c, i) => (
                    <tr key={i} className="text-gray-800 dark:text-gray-200">
                      <td className="py-2">{c.companyName}</td>
                      <td className="py-2 text-right font-medium">
                        ₹{c.totalRevenue.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className={`rounded border p-4 ${color}`}>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{label}</p>
      <p className="text-xl font-bold text-gray-800 dark:text-white">{value}</p>
    </div>
  );
}
