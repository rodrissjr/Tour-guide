import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, FileText, Download, Calendar } from 'lucide-react';
import { mockStats } from '../data/mockData';

const Finance = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Financial Overview</h1>
          <p className="text-stone-500 text-sm mt-1">Monitor revenue, expenses, and profitability</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-stone-200 text-stone-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-stone-50 transition-colors">
            Download Report
          </button>
          <button className="bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors">
            Create Invoice
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-green-50 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12%
            </span>
          </div>
          <h3 className="text-stone-500 text-sm font-medium">Total Revenue</h3>
          <p className="text-2xl font-bold text-stone-800">${mockStats.totalRevenue.toLocaleString()}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-red-50 rounded-lg">
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
            <span className="text-xs font-medium text-stone-500">Last 30 Days</span>
          </div>
          <h3 className="text-stone-500 text-sm font-medium">Operational Expenses</h3>
          <p className="text-2xl font-bold text-stone-800">$42,500</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-blue-50 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
              5 Pending
            </span>
          </div>
          <h3 className="text-stone-500 text-sm font-medium">Outstanding Invoices</h3>
          <p className="text-2xl font-bold text-stone-800">$12,800</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="p-6 border-b border-stone-100 flex justify-between items-center">
          <h3 className="font-bold text-stone-800">Recent Transactions</h3>
          <button className="text-sm text-orange-600 font-medium hover:text-orange-700">View All</button>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 border-b border-stone-200 text-xs uppercase text-stone-500 font-semibold tracking-wider">
              <th className="px-6 py-4">Transaction ID</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i} className="hover:bg-stone-50 transition-colors">
                <td className="px-6 py-4 text-sm font-mono text-stone-500">#TRX-{1000 + i}</td>
                <td className="px-6 py-4 text-sm text-stone-600">Feb {20 - i}, 2024</td>
                <td className="px-6 py-4 text-sm text-stone-800 font-medium">
                  {i % 2 === 0 ? 'Safari Booking Deposit' : 'Park Fees Payment'}
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    i % 3 === 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {i % 3 === 0 ? 'Pending' : 'Completed'}
                  </span>
                </td>
                <td className={`px-6 py-4 text-right font-bold ${i % 2 === 0 ? 'text-green-600' : 'text-stone-800'}`}>
                  {i % 2 === 0 ? '+' : '-'}${Math.floor(Math.random() * 5000).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Finance;
