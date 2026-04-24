'use client';

type Order = {
  id: string;
  customer: string;
  avatar: string;
  product: string;
  date: string;
  amount: string;
  status: 'Delivered' | 'Pending' | 'Processing' | 'Cancelled';
};

const orders: Order[] = [
  { id: '#ORD-8821', customer: 'Alice Johnson', avatar: 'AJ', product: 'Wireless Headphones', date: 'Oct 15, 2024', amount: '$129.00', status: 'Delivered' },
  { id: '#ORD-8820', customer: 'Bob Martinez', avatar: 'BM', product: 'Mechanical Keyboard', date: 'Oct 14, 2024', amount: '$249.00', status: 'Processing' },
  { id: '#ORD-8819', customer: 'Carol White', avatar: 'CW', product: 'USB-C Hub', date: 'Oct 14, 2024', amount: '$59.00', status: 'Delivered' },
  { id: '#ORD-8818', customer: 'David Kim', avatar: 'DK', product: 'Standing Desk Mat', date: 'Oct 13, 2024', amount: '$89.00', status: 'Pending' },
  { id: '#ORD-8817', customer: 'Eva Lopez', avatar: 'EL', product: 'Webcam 4K', date: 'Oct 13, 2024', amount: '$179.00', status: 'Cancelled' },
  { id: '#ORD-8816', customer: 'Frank Chen', avatar: 'FC', product: 'Monitor Arm', date: 'Oct 12, 2024', amount: '$99.00', status: 'Delivered' },
];

const statusStyles: Record<Order['status'], string> = {
  Delivered: 'bg-emerald-100 text-emerald-700',
  Pending: 'bg-amber-100 text-amber-700',
  Processing: 'bg-blue-100 text-blue-700',
  Cancelled: 'bg-red-100 text-red-600',
};

const avatarColors = [
  'bg-indigo-500',
  'bg-cyan-500',
  'bg-pink-500',
  'bg-amber-500',
  'bg-emerald-500',
  'bg-purple-500',
];

export default function RecentOrders() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div>
          <h2 className="text-base font-bold text-slate-900">Recent Orders</h2>
          <p className="text-sm text-slate-500">6 latest transactions</p>
        </div>
        <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
          View all
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {['Order ID', 'Customer', 'Product', 'Date', 'Amount', 'Status'].map((h) => (
                <th
                  key={h}
                  className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {orders.map((order, idx) => (
              <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5 text-sm font-mono text-slate-600">{order.id}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-full ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                    >
                      {order.avatar}
                    </div>
                    <span className="text-sm font-medium text-slate-800 whitespace-nowrap">{order.customer}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-600 whitespace-nowrap">{order.product}</td>
                <td className="px-5 py-3.5 text-sm text-slate-500 whitespace-nowrap">{order.date}</td>
                <td className="px-5 py-3.5 text-sm font-semibold text-slate-800">{order.amount}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
