"use client";

import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import Link from "next/link";
import { Bill } from "@/types/bill";
import { getAllBills, deleteBill } from "@/lib/api";

const PAGE_SIZE = 10;

export default function AdminPage() {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const fetchBills = async () => {
    try {
      setLoading(true);
      const data = await getAllBills();
      setBills(data);
    } catch {
      setError("Failed to load bills. Is the API running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  // Reset to page 1 whenever search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  const handleDelete = async (id: string, billNumber: string) => {
    if (!confirm(`Delete bill ${billNumber}?`)) return;
    try {
      await deleteBill(id);
      setBills((prev) => prev.filter((b) => b.id !== id));
    } catch {
      alert("Failed to delete bill.");
    }
  };

  const handleExport = () => {
    const rows = filteredBills.map((b) => ({
      "Bill Number": b.billNumber,
      "Customer Name": b.customerName,
      "Mobile Number": b.mobileNumber,
      "Bill Date": b.billDate,
      "Grand Total": b.grandTotal,
      "Created At": new Date(b.createdAt).toLocaleString(),
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Bills");
    XLSX.writeFile(wb, "bills.xlsx");
  };

  const filteredBills = bills.filter(
    (b) =>
      b.customerName.toLowerCase().includes(search.toLowerCase()) ||
      b.billNumber.toLowerCase().includes(search.toLowerCase()) ||
      b.mobileNumber.includes(search)
  );

  const totalPages = Math.max(1, Math.ceil(filteredBills.length / PAGE_SIZE));
  const paginatedBills = filteredBills.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Om Sai Services — Admin Panel</h1>
          <div className="flex gap-2">
            <Link href="/dashboard" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm font-medium">
              Dashboard
            </Link>
            <button
              onClick={handleExport}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm font-medium"
            >
              Export to Excel
            </button>
          </div>
        </div>

        <input
          type="text"
          placeholder="Search by customer, bill number, or mobile..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full mb-4 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-800 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {loading && <p className="text-gray-500 dark:text-gray-400">Loading bills...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!loading && !error && (
          <>
            <div className="bg-white dark:bg-gray-800 rounded shadow overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 uppercase text-xs">
                  <tr>
                    <th className="px-4 py-3 text-left">Bill Number</th>
                    <th className="px-4 py-3 text-left">Customer</th>
                    <th className="px-4 py-3 text-left">Mobile</th>
                    <th className="px-4 py-3 text-left">Date</th>
                    <th className="px-4 py-3 text-right">Grand Total</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {paginatedBills.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-6 text-center text-gray-400 dark:text-gray-500">
                        No bills found.
                      </td>
                    </tr>
                  ) : (
                    paginatedBills.map((bill) => (
                      <tr key={bill.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200">
                        <td className="px-4 py-3 font-medium text-blue-600 dark:text-blue-400">
                          <a href={`/bill/${bill.billNumber}`} target="_blank" rel="noreferrer">
                            {bill.billNumber}
                          </a>
                        </td>
                        <td className="px-4 py-3">{bill.customerName}</td>
                        <td className="px-4 py-3">{bill.mobileNumber}</td>
                        <td className="px-4 py-3">{bill.billDate}</td>
                        <td className="px-4 py-3 text-right font-medium">₹{bill.grandTotal.toFixed(2)}</td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => handleDelete(bill.id, bill.billNumber)}
                            className="text-red-500 hover:text-red-400 text-xs font-medium"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between mt-4">
              <p className="text-xs text-gray-400 dark:text-gray-500">
                Showing {filteredBills.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredBills.length)} of {filteredBills.length} bill(s)
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
