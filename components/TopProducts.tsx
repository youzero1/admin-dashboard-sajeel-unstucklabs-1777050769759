'use client';

type Product = {
  name: string;
  sales: number;
  revenue: string;
  progress: number;
  color: string;
};

const products: Product[] = [
  { name: 'Wireless Headphones', sales: 1245, revenue: '$161k', progress: 85, color: 'bg-indigo-500' },
  { name: 'Mechanical Keyboard', sales: 876, revenue: '$218k', progress: 70, color: 'bg-cyan-500' },
  { name: 'USB-C Hub', sales: 1102, revenue: '$65k', progress: 60, color: 'bg-amber-500' },
  { name: '4K Webcam', sales: 543, revenue: '$97k', progress: 45, color: 'bg-pink-500' },
];

export default function TopProducts() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-slate-900">Top Products</h2>
        <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
          View all
        </button>
      </div>
      <div className="space-y-4">
        {products.map((product) => (
          <div key={product.name}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-slate-700 truncate max-w-[60%]">{product.name}</span>
              <span className="text-sm font-semibold text-slate-800">{product.revenue}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${product.color} rounded-full transition-all`}
                  style={{ width: `${product.progress}%` }}
                />
              </div>
              <span className="text-xs text-slate-500 w-8 text-right">{product.progress}%</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">{product.sales.toLocaleString()} units sold</p>
          </div>
        ))}
      </div>
    </div>
  );
}
