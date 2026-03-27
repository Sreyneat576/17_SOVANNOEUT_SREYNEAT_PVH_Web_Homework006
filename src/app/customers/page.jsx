import { Calendar, Eye } from "lucide-react";
import Link from "next/link";
import React from "react";
export default async function page() {
  const res = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/customers",
  );
  const customer = await res.json();
  const customers = await customer.payload;
  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-6">List of All Customers</h1>
      <div className="min-h-screen w-full">
        <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-white">
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Customer Name
                </th>
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Birthdate
                </th>
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500 text-center">
                  Amount Spent
                </th>
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {customers.map((customer, index) => (
                <tr
                  key={index}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900">{`${customer.firstName} ${customer.lastName}`}</span>
                      <span className="text-[11px] font-medium text-slate-400 uppercase tracking-tight">
                        ID: {customer.customerId}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-5 text-slate-600 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-slate-400" />
                      {customer.birthDate}
                    </div>
                  </td>

                  <td className="px-6 py-5 text-center">
                    <span
                      className={`text-lg font-bold ${customer.amount > 0 ? "text-emerald-500" : "text-emerald-500/60"}`}
                    >
                      ${customer.moneySpent}
                    </span>
                  </td>

                  <td className="px-6 py-5 text-right">
                    <Link
                      href={`/customers/${customer.customerId}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-900 hover:text-white hover:border-slate-900"
                    >
                      <Eye className="h-4 w-4 text-slate-600" />
                      View Profile
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
