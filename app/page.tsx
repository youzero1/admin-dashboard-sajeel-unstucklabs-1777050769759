import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import StatCard from '@/components/StatCard';
import RevenueChart from '@/components/RevenueChart';
import TrafficChart from '@/components/TrafficChart';
import RecentOrders from '@/components/RecentOrders';
import TopProducts from '@/components/TopProducts';
import ActivityFeed from '@/components/ActivityFeed';

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
            <StatCard
              title="Total Revenue"
              value="$84,254"
              change="+12.5%"
              positive={true}
              icon="revenue"
              sub="vs last month"
            />
            <StatCard
              title="Active Users"
              value="23,841"
              change="+8.2%"
              positive={true}
              icon="users"
              sub="vs last month"
            />
            <StatCard
              title="New Orders"
              value="1,429"
              change="-3.1%"
              positive={false}
              icon="orders"
              sub="vs last month"
            />
            <StatCard
              title="Conversion Rate"
              value="3.68%"
              change="+0.4%"
              positive={true}
              icon="conversion"
              sub="vs last month"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
            <div className="xl:col-span-2">
              <RevenueChart />
            </div>
            <div>
              <TrafficChart />
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            <div className="xl:col-span-2">
              <RecentOrders />
            </div>
            <div className="flex flex-col gap-5">
              <TopProducts />
              <ActivityFeed />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
