'use client';

import { useState } from 'react';
import {
  LayoutDashboard,
  BarChart2,
  ShoppingCart,
  Users,
  Package,
  Settings,
  HelpCircle,
  Bell,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react';

type NavItem = {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  badge?: number;
};

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard size={18} />, active: true },
  { label: 'Analytics', icon: <BarChart2 size={18} /> },
  { label: 'Orders', icon: <ShoppingCart size={18} />, badge: 12 },
  { label: 'Customers', icon: <Users size={18} /> },
  { label: 'Products', icon: <Package size={18} /> },
];

const bottomItems: NavItem[] = [
  { label: 'Settings', icon: <Settings size={18} /> },
  { label: 'Help', icon: <HelpCircle size={18} /> },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? 'w-16' : 'w-60'
      } flex-shrink-0 bg-slate-900 text-white flex flex-col transition-all duration-300 ease-in-out relative`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-700">
        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <Zap size={16} className="text-white" />
        </div>
        {!collapsed && (
          <span className="font-bold text-lg tracking-tight text-white whitespace-nowrap">
            Dashify
          </span>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 w-6 h-6 bg-slate-700 border border-slate-600 rounded-full flex items-center justify-center text-slate-300 hover:bg-indigo-500 hover:text-white transition-colors z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {!collapsed && (
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-3">
            Main Menu
          </p>
        )}
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              item.active
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="flex-shrink-0">{item.icon}</span>
            {!collapsed && (
              <span className="flex-1 text-left whitespace-nowrap">{item.label}</span>
            )}
            {!collapsed && item.badge && (
              <span className="bg-indigo-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Bottom nav */}
      <div className="border-t border-slate-700 py-4 px-2 space-y-1">
        {bottomItems.map((item) => (
          <button
            key={item.label}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <span className="flex-shrink-0">{item.icon}</span>
            {!collapsed && (
              <span className="whitespace-nowrap">{item.label}</span>
            )}
          </button>
        ))}
      </div>

      {/* User */}
      {!collapsed && (
        <div className="border-t border-slate-700 p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Admin User</p>
              <p className="text-xs text-slate-400 truncate">admin@dashify.io</p>
            </div>
            <Bell size={16} className="text-slate-400 flex-shrink-0" />
          </div>
        </div>
      )}
    </aside>
  );
}
