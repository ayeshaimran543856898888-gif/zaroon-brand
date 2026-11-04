"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  Settings,
  Menu,
  X,
  Bell,
  Search,
  ChevronRight,
  Eye,
  Edit,
  Trash2,
  Plus,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

// ─── Static Data ──────────────────────────────────────────────────────────────

const recentOrders = [
  {
    id: "#ZR-10482",
    customer: "Sophie Langford",
    items: 2,
    amount: "$410.00",
    status: "Delivered",
    date: "Oct 28, 2026",
  },
  {
    id: "#ZR-10481",
    customer: "Rayan Malik",
    items: 1,
    amount: "$185.00",
    status: "Processing",
    date: "Oct 28, 2026",
  },
  {
    id: "#ZR-10480",
    customer: "Isabelle Moreau",
    items: 3,
    amount: "$855.00",
    status: "Shipped",
    date: "Oct 27, 2026",
  },
  {
    id: "#ZR-10479",
    customer: "Luca Ferretti",
    items: 1,
    amount: "$420.00",
    status: "Delivered",
    date: "Oct 27, 2026",
  },
  {
    id: "#ZR-10478",
    customer: "Amara Osei",
    items: 2,
    amount: "$630.00",
    status: "Cancelled",
    date: "Oct 26, 2026",
  },
  {
    id: "#ZR-10477",
    customer: "James Whitfield",
    items: 1,
    amount: "$240.00",
    status: "Delivered",
    date: "Oct 26, 2026",
  },
  {
    id: "#ZR-10476",
    customer: "Nadia Petrova",
    items: 4,
    amount: "$1,120.00",
    status: "Shipped",
    date: "Oct 25, 2026",
  },
  {
    id: "#ZR-10475",
    customer: "Carlos Vega",
    items: 2,
    amount: "$395.00",
    status: "Processing",
    date: "Oct 25, 2026",
  },
];

const navItems = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "products", label: "Products", icon: Package },
  { key: "orders", label: "Orders", icon: ShoppingCart },
  { key: "customers", label: "Customers", icon: Users },
  { key: "analytics", label: "Analytics", icon: TrendingUp },
  { key: "settings", label: "Settings", icon: Settings },
];

const statusStyles = {
  Delivered: "bg-green-100 text-green-700",
  Processing: "bg-amber-100 text-amber-700",
  Shipped: "bg-blue-100 text-blue-700",
  Cancelled: "bg-red-100 text-red-700",
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatCard({ icon: Icon, iconBg, label, value, trend, trendUp }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className={`w-10 h-10 rounded-full flex items-center justify-center ${iconBg}`}>
          <Icon size={18} className="text-white" />
        </span>
        <span
          className={`flex items-center gap-1 text-xs font-semibold ${
            trendUp ? "text-green-600" : "text-red-500"
          }`}
        >
          {trendUp ? <ArrowUp size={13} /> : <ArrowDown size={13} />}
          {trend}
        </span>
      </div>
      <div>
        <p className="text-2xl font-bold text-[#2b2320]">{value}</p>
        <p className="text-xs text-zinc-500 uppercase tracking-widest mt-0.5">{label}</p>
      </div>
    </div>
  );
}

function PlaceholderSection({ icon: Icon, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center py-28 gap-4 text-center">
      <div className="w-20 h-20 rounded-full bg-zinc-100 flex items-center justify-center">
        <Icon size={36} className="text-zinc-400" />
      </div>
      <h2 className="text-xl font-bold tracking-widest uppercase text-[#2b2320]">{title}</h2>
      <p className="text-sm text-zinc-500 max-w-xs">{description}</p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Derived product counts
  const mensCount = products.filter((p) => p.categoryGroup === "mens").length;
  const womensCount = products.filter((p) => p.categoryGroup === "womens").length;
  const juniorsCount = products.filter((p) => p.categoryGroup === "juniors").length;
  const totalProducts = products.length;

  const topProducts = products.slice(0, 6);

  function handleNav(key) {
    setActiveSection(key);
    setSidebarOpen(false);
  }

  // ── Sidebar ────────────────────────────────────────────────────────────────
  const Sidebar = ({ mobile = false }) => (
    <aside
      className={`
        flex flex-col bg-[#2b2320] text-white
        ${mobile
          ? "fixed inset-y-0 left-0 z-50 w-64 shadow-2xl transition-transform duration-300"
          : "hidden lg:flex w-60 min-h-screen fixed top-0 left-0 z-30"
        }
      `}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-white/10">
        <div className="w-8 h-8 bg-amber-400 flex items-center justify-center rounded text-[#2b2320] font-black text-sm">
          Z
        </div>
        <span className="text-lg font-bold tracking-[0.18em] uppercase">Zaroon</span>
        {mobile && (
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto text-white/60 hover:text-white"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map(({ key, label, icon: Icon }) => {
          const isActive = activeSection === key;
          return (
            <button
              key={key}
              onClick={() => handleNav(key)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors
                ${isActive
                  ? "bg-white/15 text-amber-300 border-l-2 border-amber-400"
                  : "text-white/70 hover:bg-white/10 hover:text-white border-l-2 border-transparent"
                }
              `}
            >
              <Icon size={17} />
              <span className="uppercase tracking-widest text-xs font-semibold">{label}</span>
              {isActive && <ChevronRight size={14} className="ml-auto opacity-60" />}
            </button>
          );
        })}
      </nav>

      {/* Admin profile */}
      <div className="flex items-center gap-3 px-4 py-5 border-t border-white/10">
        <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-[#2b2320] font-bold text-sm shrink-0">
          A
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-white truncate">Admin User</p>
          <p className="text-[10px] text-white/50 truncate">zaroon@admin.com</p>
        </div>
      </div>
    </aside>
  );

  // ── Dashboard content ──────────────────────────────────────────────────────
  const DashboardContent = () => (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Package}
          iconBg="bg-amber-500"
          label="Total Products"
          value={totalProducts}
          trend="+12%"
          trendUp
        />
        <StatCard
          icon={ShoppingCart}
          iconBg="bg-blue-500"
          label="Total Orders"
          value="247"
          trend="+8%"
          trendUp
        />
        <StatCard
          icon={TrendingUp}
          iconBg="bg-green-500"
          label="Total Revenue"
          value="$48,320"
          trend="+21%"
          trendUp
        />
        <StatCard
          icon={Users}
          iconBg="bg-purple-500"
          label="Active Customers"
          value="1,842"
          trend="-3%"
          trendUp={false}
        />
      </div>

      {/* Product breakdown */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Men's", count: mensCount, color: "bg-blue-50 border-blue-200 text-blue-700" },
          { label: "Women's", count: womensCount, color: "bg-pink-50 border-pink-200 text-pink-700" },
          { label: "Juniors", count: juniorsCount, color: "bg-amber-50 border-amber-200 text-amber-700" },
        ].map(({ label, count, color }) => (
          <div key={label} className={`rounded-lg border px-4 py-3 text-center ${color}`}>
            <p className="text-xl font-bold">{count}</p>
            <p className="text-[10px] uppercase tracking-widest font-semibold mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#2b2320]">Recent Orders</h2>
          <button
            onClick={() => setActiveSection("orders")}
            className="text-xs text-amber-600 hover:text-amber-700 font-semibold uppercase tracking-wider"
          >
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50">
              <tr>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">Order ID</th>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">Customer</th>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold hidden sm:table-cell">Items</th>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">Amount</th>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">Status</th>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold hidden md:table-cell">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-5 py-3.5 font-mono text-xs text-zinc-600">{order.id}</td>
                  <td className="px-5 py-3.5 text-zinc-800 font-medium text-xs">{order.customer}</td>
                  <td className="px-5 py-3.5 text-zinc-500 text-xs hidden sm:table-cell">{order.items}</td>
                  <td className="px-5 py-3.5 text-zinc-800 font-semibold text-xs">{order.amount}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${statusStyles[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-zinc-400 text-xs hidden md:table-cell">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#2b2320]">Top Products</h2>
          <button
            onClick={() => setActiveSection("products")}
            className="text-xs text-amber-600 hover:text-amber-700 font-semibold uppercase tracking-wider"
          >
            View All
          </button>
        </div>
        <div className="divide-y divide-zinc-50">
          {topProducts.map((product) => (
            <div key={product.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-zinc-50 transition-colors">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-zinc-100">
                <Image
                  src={product.primaryImage}
                  alt={product.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-zinc-800 truncate">{product.name}</p>
                <p className="text-[10px] text-zinc-400 uppercase tracking-wider mt-0.5">{product.category}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs font-bold text-[#2b2320]">${product.price}</p>
                {product.originalPrice && (
                  <p className="text-[10px] text-zinc-400 line-through">${product.originalPrice}</p>
                )}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <Link
                  href={`/products/${product.slug}`}
                  className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-amber-100 flex items-center justify-center text-zinc-500 hover:text-amber-600 transition-colors"
                  title="View product"
                >
                  <Eye size={13} />
                </Link>
                <button
                  className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-500 transition-colors"
                  title="Edit product"
                >
                  <Edit size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ── Products section ───────────────────────────────────────────────────────
  const ProductsContent = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-widest text-[#2b2320]">
          All Products ({products.length})
        </h2>
        <button className="flex items-center gap-2 bg-[#2b2320] text-white text-xs px-4 py-2.5 rounded-lg hover:bg-[#3d3330] transition-colors uppercase tracking-wider font-semibold">
          <Plus size={14} />
          Add New Product
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50 border-b border-zinc-100">
              <tr>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">Product</th>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold hidden sm:table-cell">Category</th>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">Price</th>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold hidden md:table-cell">Original</th>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold hidden lg:table-cell">Tag</th>
                <th className="text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-zinc-100">
                        <Image
                          src={product.primaryImage}
                          alt={product.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <span className="text-xs font-semibold text-zinc-800 max-w-[140px] truncate">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-zinc-500 hidden sm:table-cell">{product.category}</td>
                  <td className="px-5 py-3.5 text-xs font-bold text-[#2b2320]">${product.price}</td>
                  <td className="px-5 py-3.5 text-xs text-zinc-400 hidden md:table-cell">
                    {product.originalPrice ? `$${product.originalPrice}` : "—"}
                  </td>
                  <td className="px-5 py-3.5 hidden lg:table-cell">
                    <span className="bg-amber-50 border border-amber-200 text-amber-700 text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
                      {product.tag}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/products/${product.slug}`}
                        className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-amber-100 flex items-center justify-center text-zinc-500 hover:text-amber-600 transition-colors"
                        title="View"
                      >
                        <Eye size={13} />
                      </Link>
                      <button
                        className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-500 transition-colors"
                        title="Edit"
                      >
                        <Edit size={13} />
                      </button>
                      <button
                        className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-400 hover:text-red-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // ── Render active section ──────────────────────────────────────────────────
  function renderSection() {
    switch (activeSection) {
      case "dashboard":
        return <DashboardContent />;
      case "products":
        return <ProductsContent />;
      case "orders":
        return (
          <PlaceholderSection
            icon={ShoppingCart}
            title="Orders Coming Soon"
            description="Full order management with filters, status updates, and export will be available here."
          />
        );
      case "customers":
        return (
          <PlaceholderSection
            icon={Users}
            title="Customers Coming Soon"
            description="Customer profiles, purchase history, and loyalty tracking will be available here."
          />
        );
      case "analytics":
        return (
          <PlaceholderSection
            icon={TrendingUp}
            title="Analytics Coming Soon"
            description="Revenue charts, conversion funnels, and traffic insights will be available here."
          />
        );
      case "settings":
        return (
          <PlaceholderSection
            icon={Settings}
            title="Settings Coming Soon"
            description="Brand configuration, user roles, notifications, and integrations will be available here."
          />
        );
      default:
        return null;
    }
  }

  // ── Page render ────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <Sidebar mobile />
        </>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col lg:ml-60 min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-zinc-100 shadow-sm">
          <div className="flex items-center gap-3 px-4 sm:px-6 h-14">
            {/* Hamburger (mobile) */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-zinc-500 hover:text-[#2b2320] transition-colors"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            {/* Section title */}
            <span className="text-xs font-bold uppercase tracking-widest text-[#2b2320] hidden sm:block capitalize">
              {activeSection}
            </span>

            {/* Search */}
            <div className="flex-1 max-w-xs ml-auto sm:ml-4">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search…"
                  className="w-full pl-8 pr-3 py-2 text-xs bg-zinc-100 rounded-lg border-0 outline-none focus:ring-1 focus:ring-amber-300 placeholder:text-zinc-400"
                />
              </div>
            </div>

            {/* Bell */}
            <button className="relative text-zinc-500 hover:text-[#2b2320] transition-colors">
              <Bell size={18} />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-amber-400 rounded-full" />
            </button>

            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-[#2b2320] flex items-center justify-center text-white font-bold text-xs shrink-0">
              A
            </div>
          </div>
        </header>

        {/* Page body */}
        <main className="flex-1 px-4 sm:px-6 py-6">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}
