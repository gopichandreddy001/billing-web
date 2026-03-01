import { getBillByNumber } from "@/lib/api";
import { Bill } from "@/types/bill";
import { notFound } from "next/navigation";

export default async function BillViewPage({
  params,
}: {
  params: Promise<{ billNumber: string }>;
}) {
  const { billNumber } = await params;

  let bill: Bill;
  try {
    bill = await getBillByNumber(billNumber);
  } catch {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center py-10 px-4">
      <div className="bg-white w-full max-w-2xl rounded shadow p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Om Sai Services</h1>
          <p className="text-gray-500 text-sm mt-1">Bill Receipt</p>
        </div>

        <div className="border-t border-b border-gray-200 py-4 mb-6 grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-gray-500">Bill Number</p>
            <p className="font-semibold">{bill.billNumber}</p>
          </div>
          <div>
            <p className="text-gray-500">Bill Date</p>
            <p className="font-semibold">{bill.billDate}</p>
          </div>
          <div>
            <p className="text-gray-500">Customer Name</p>
            <p className="font-semibold">{bill.customerName}</p>
          </div>
          <div>
            <p className="text-gray-500">Mobile Number</p>
            <p className="font-semibold">{bill.mobileNumber}</p>
          </div>
        </div>

        <table className="w-full text-sm mb-6">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-3 py-2 text-left">Company</th>
              <th className="px-3 py-2 text-left">Item</th>
              <th className="px-3 py-2 text-center">Qty</th>
              <th className="px-3 py-2 text-right">Unit Price</th>
              <th className="px-3 py-2 text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bill.items?.map((item, idx) => (
              <tr key={idx}>
                <td className="px-3 py-2">{item.companyName}</td>
                <td className="px-3 py-2">{item.itemName}</td>
                <td className="px-3 py-2 text-center">{item.quantity}</td>
                <td className="px-3 py-2 text-right">₹{item.unitPrice.toFixed(2)}</td>
                <td className="px-3 py-2 text-right">₹{item.subTotal.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="text-right">
            <p className="text-gray-500 text-sm">Grand Total</p>
            <p className="text-2xl font-bold text-gray-800">₹{bill.grandTotal.toFixed(2)}</p>
          </div>
        </div>

        <p className="text-center text-gray-400 text-xs mt-8">Thank you for shopping with us!</p>
      </div>
    </div>
  );
}
