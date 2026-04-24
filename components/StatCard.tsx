import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, MousePointer } from 'lucide-react';

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: 'revenue' | 'users' | 'orders' | 'conversion';
  sub: string;
};

const iconMap = {
  revenue: { icon: DollarSign, color: 'bg-emerald-100 text-emerald-600' },
  users: { icon: Users, color: 'bg-blue-100 text-blue-600' },
  orders: { icon: ShoppingCart, color: 'bg-orange-100 text-orange-600' },
  conversion: { icon: MousePointer, color: 'bg-purple-100 text-purple-600' },
};

export default function StatCard({ title, value, change, positive, icon, sub }: StatCardProps) {
  const IconConfig = iconMap[icon];
  const IconComponent = IconConfig.icon;

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${IconConfig.color}`}>
          <IconComponent size={20} />
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        {positive ? (
          <TrendingUp size={14} className="text-emerald-500" />
        ) : (
          <TrendingDown size={14} className="text-red-500" />
        )}
        <span
          className={`text-sm font-semibold ${
            positive ? 'text-emerald-600' : 'text-red-500'
          }`}
        >
          {change}
        </span>
        <span className="text-sm text-slate-400">{sub}</span>
      </div>
    </div>
  );
}
