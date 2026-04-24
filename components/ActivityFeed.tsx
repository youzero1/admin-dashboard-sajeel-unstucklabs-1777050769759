'use client';

import { CheckCircle, AlertCircle, Info, ShoppingBag, UserPlus } from 'lucide-react';

type ActivityItem = {
  id: number;
  type: 'success' | 'warning' | 'info' | 'order' | 'user';
  message: string;
  time: string;
};

const activities: ActivityItem[] = [
  { id: 1, type: 'order', message: 'New order #8821 placed', time: '2m ago' },
  { id: 2, type: 'user', message: 'New user registered', time: '15m ago' },
  { id: 3, type: 'success', message: 'Payment of $249 received', time: '1h ago' },
  { id: 4, type: 'warning', message: 'Stock low: USB-C Hub', time: '2h ago' },
  { id: 5, type: 'info', message: 'Server maintenance at 2AM', time: '3h ago' },
];

const iconMap = {
  success: { icon: CheckCircle, color: 'text-emerald-500 bg-emerald-50' },
  warning: { icon: AlertCircle, color: 'text-amber-500 bg-amber-50' },
  info: { icon: Info, color: 'text-blue-500 bg-blue-50' },
  order: { icon: ShoppingBag, color: 'text-indigo-500 bg-indigo-50' },
  user: { icon: UserPlus, color: 'text-pink-500 bg-pink-50' },
};

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-slate-900">Activity Feed</h2>
        <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
          View all
        </button>
      </div>
      <div className="space-y-3">
        {activities.map((activity) => {
          const { icon: Icon, color } = iconMap[activity.type];
          return (
            <div key={activity.id} className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
                <Icon size={15} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-700 font-medium">{activity.message}</p>
                <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
