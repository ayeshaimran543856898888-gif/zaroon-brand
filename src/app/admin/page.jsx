"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Layers,
  Settings,
  Plus,
  Edit,
  Trash2,
  LogOut,
  X,
  Menu,
  Search,
  TrendingUp,
  CheckCircle,
  Eye,
} from "lucide-react";

const GENDERS = [
  { value: "men", label: "Men's" },
  { value: "women", label: "Women's" },
  { value: "juniors", label: "Juniors" },
];

const EMPTY_FORM = {
  name: "",
  gender: "men",
  category: "",
  collection: "",
  price: "",
  mrp: "",
  sizes: "S,M,L,XL",
  description: "",
  image: "",
  hoverImage: "",
  active: true,
};

export default function AdminPage() {
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [customersLoading, setCustomersLoading] = useState(false);
  const [customersError, setCustomersError] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [customerSearch, setCustomerSearch] = useState("");
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [categoryRecords, setCategoryRecords] = useState([]);
  const [orderStatusFilter, setOrderStatusFilter] = useState("ALL");
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");
  const [orderDateFilter, setOrderDateFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  async function loadProducts() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/products?active=false&limit=200", {
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Products load nahi hue");
      }

      setProducts(data.products || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadOrders() {
    setOrdersLoading(true);
    setOrdersError("");

    try {
      const res = await fetch("/api/orders", {
        method: "GET",
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Orders load nahi hue");
      }

      setOrders(data.orders || []);
    } catch (err) {
      setOrdersError(err.message);
    } finally {
      setOrdersLoading(false);
    }
  }
  async function loadCustomers() {
    setCustomersLoading(true);
    setCustomersError("");

    try {
      const res = await fetch("/api/customers", {
        method: "GET",
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Customers load nahi hue");
      }

      setCustomers(data.customers || []);
    } catch (err) {
      setCustomersError(err.message);
    } finally {
      setCustomersLoading(false);
    }
  }

  async function loadCategoryRecords() {
    try {
      const res = await fetch("/api/categories", {
        method: "GET",
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Categories load nahi hui");
      }

      setCategoryRecords(data.categories || []);
    } catch (err) {
      console.error("Load Categories Error:", err);
    }
  }

  async function handleCreateCategory() {
    if (!categoryName.trim()) {
      alert("Category name enter karo");
      return;
    }

    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: categoryName }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Category save nahi hui");
        return;
      }

      setCategoryRecords((prev) => [data.category, ...prev]);
      setCategoryName("");
      setShowCategoryForm(false);
    } catch (error) {
      alert("Category save nahi hui. Dobara try karo.");
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (activeTab === "Customers") {
      loadCustomers();
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === "Categories") {
      loadCategoryRecords();
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === "Orders") {
      loadOrders();
    }
  }, [activeTab]);

  const activeProducts = products.filter((p) => p.active !== false);
  const inactiveProducts = products.filter((p) => p.active === false);

  const filteredProducts = products.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase()),
  );

  const categories = new Set(products.map((p) => p.category)).size;

  function openNew() {
    setForm(EMPTY_FORM);
    setEditing("new");
  }

  function openEdit(p) {
    setForm({
      name: p.name || "",
      gender: p.gender || "men",
      category: p.category || "",
      collection: p.collection || "",
      price: p.price ?? "",
      mrp: p.mrp ?? "",
      sizes: (p.sizes || []).join(","),
      description: p.description || "",
      image: p.image || "",
      hoverImage: p.hoverImage || "",
      active: p.active !== false,
    });

    setEditing(p);
  }

  function closeForm() {
    setEditing(null);
    setError("");
  }

  function setField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleImage(e, key) {
    const file = e.target.files?.[0];

    if (!file) return;

    setUploading(true);

    try {
      const fd = new FormData();
      fd.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Upload fail");
      }

      setField(key, data.url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e) {
    e.preventDefault();

    setSaving(true);
    setError("");

    const body = {
      name: form.name.trim(),
      slug:
        editing === "new"
          ? slugify(`${form.gender}-${form.name}`)
          : editing.slug,
      gender: form.gender,
      category: form.category.trim() || form.gender,
      collection: form.collection.trim() || `/${form.gender}`,
      price: Number(form.price),
      mrp: Number(form.mrp),
      sizes: form.sizes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      description: form.description,
      image: form.image,
      hoverImage: form.hoverImage || null,
      active: form.active,
    };

    try {
      const url =
        editing === "new" ? "/api/products" : `/api/products/${editing._id}`;

      const method = editing === "new" ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Save nahi ho saka");
      }

      await loadProducts();
      closeForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(p) {
    if (!confirm(`"${p.name}" ko delete karna hai?`)) return;

    try {
      const res = await fetch(`/api/products/${p._id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Delete nahi ho saka");
      }

      await loadProducts();
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  }
  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Products", icon: Package },
    { name: "Orders", icon: ShoppingBag },
    { name: "Customers", icon: Users },
    { name: "Categories", icon: Layers },
    { name: "Settings", icon: Settings },
  ];

  async function updateOrderStatus(orderId, status) {
    try {
      setOrdersError("");

      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orderId, status }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Status update failed");
      }

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === orderId
            ? { ...order, status: data.order.status }
            : order,
        ),
      );
    } catch (error) {
      console.error(error);
      setOrdersError(error.message);
    }
  }

  const updatePaymentStatus = async (orderId, paymentStatus) => {
    try {
      setOrdersError("");

      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orderId, paymentStatus }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Payment update failed");
      }

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === orderId
            ? {
                ...order,
                paymentStatus: data.order.paymentStatus,
                status: data.order.status,
              }
            : order,
        ),
      );
    } catch (error) {
      console.error(error);
      setOrdersError(error.message || "Payment update failed");
    }
  };

  const filteredOrders = orders.filter((order) => {
    const search = orderSearch.toLowerCase().trim();

    const customerName =
      `${order.customer?.firstName || ""} ${order.customer?.lastName || ""}`.toLowerCase();

    const matchesSearch =
      order.orderNumber?.toLowerCase().includes(search) ||
      customerName.includes(search) ||
      order.customer?.email?.toLowerCase().includes(search);

    const matchesStatus =
      orderStatusFilter === "All" || order.status === orderStatusFilter;

    const orderDate = new Date(order.createdAt);

    const formattedDate = [
      orderDate.getFullYear(),
      String(orderDate.getMonth() + 1).padStart(2, "0"),
      String(orderDate.getDate()).padStart(2, "0"),
    ].join("-");

    const matchesDate = !orderDateFilter || formattedDate === orderDateFilter;

    return matchesSearch && matchesStatus && matchesDate;
  });

  const totalSales = filteredOrders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + Number(order.total || 0), 0);
  const customerList = customers;

  const filteredCustomers = customerList.filter((customer) =>
    [customer.firstName, customer.lastName, customer.email, customer.phone]
      .join(" ")
      .toLowerCase()
      .includes(customerSearch.toLowerCase()),
  );
  return (
    <div className="min-h-screen bg-[#f7f6f4] text-[#292321]">
      {/* Mobile Header */}
      <div className="flex items-center justify-between bg-[#292321] p-4 text-white lg:hidden">
        <h1 className="text-xl font-bold tracking-[4px]">ZAROON</h1>

        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          <Menu size={24} />
        </button>
      </div>

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#292321] text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-24 items-center justify-center border-b border-white/10">
            <h1 className="text-3xl font-bold tracking-[6px]">ZAROON</h1>
          </div>

          <div className="px-5 py-7">
            <p className="mb-4 text-xs uppercase tracking-[3px] text-white/40">
              Main Menu
            </p>

            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setActiveTab(item.name);
                      setSidebarOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition ${
                      activeTab === item.name
                        ? "bg-[#a58b70] text-white"
                        : "text-white/65 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="absolute bottom-0 w-full border-t border-white/10 p-5">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 text-sm text-white/70 hover:text-white"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </aside>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <button
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          />
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">
          {/* Top Header */}
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[3px] text-[#a58b70]">
                ZAROON STORE
              </p>

              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
                {activeTab}
              </h2>

              <p className="mt-1 text-sm text-zinc-500">
                Welcome to your store management panel.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold">Administrator</p>
                <p className="text-xs text-zinc-500">Store Manager</p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#292321] text-sm font-bold text-white">
                Z
              </div>
            </div>
          </header>
          {error && !editing && (
            <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}
          {/* Dashboard */}
          {activeTab === "Dashboard" && (
            <>
              <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  title="Total Products"
                  value={loading ? "..." : products.length}
                  icon={Package}
                  note="Products in store"
                />

                <StatCard
                  title="Active Products"
                  value={loading ? "..." : activeProducts.length}
                  icon={CheckCircle}
                  note="Visible on website"
                />

                <StatCard
                  title="Inactive Products"
                  value={loading ? "..." : inactiveProducts.length}
                  icon={Eye}
                  note="Hidden products"
                />

                <StatCard
                  title="Categories"
                  value={loading ? "..." : categories}
                  icon={Layers}
                  note="Product categories"
                />
              </div>

              <div className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="bg-[#292321] p-7 text-white xl:col-span-2">
                  <p className="text-xs uppercase tracking-[3px] text-[#c7aa8b]">
                    Store Overview
                  </p>

                  <h3 className="mt-4 text-2xl font-semibold">
                    Manage your ZAROON store
                  </h3>

                  <p className="mt-3 max-w-lg text-sm leading-7 text-white/60">
                    Manage your products, update prices, upload images and
                    control which products appear on your website.
                  </p>

                  <button
                    onClick={() => setActiveTab("Products")}
                    className="mt-6 bg-[#a58b70] px-6 py-3 text-sm text-white transition hover:bg-[#8e745b]"
                  >
                    Manage Products
                  </button>
                </div>

                <div className="border border-zinc-200 bg-white p-7">
                  <TrendingUp className="text-[#a58b70]" size={28} />

                  <h3 className="mt-5 text-lg font-semibold">Quick Actions</h3>

                  <button
                    onClick={openNew}
                    className="mt-5 flex w-full items-center justify-center gap-2 bg-[#292321] px-4 py-3 text-sm text-white hover:bg-[#443833]"
                  >
                    <Plus size={17} />
                    Add New Product
                  </button>

                  <button
                    onClick={() => setActiveTab("Products")}
                    className="mt-3 flex w-full items-center justify-center gap-2 border border-zinc-300 px-4 py-3 text-sm hover:bg-zinc-50"
                  >
                    <Package size={17} />
                    View Products
                  </button>
                </div>
              </div>

              <div className="border border-zinc-200 bg-white p-6">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-semibold">Recent Products</h3>

                  <button
                    onClick={() => setActiveTab("Products")}
                    className="text-sm text-[#9a7859] hover:underline"
                  >
                    View All
                  </button>
                </div>

                {loading ? (
                  <p className="text-sm text-zinc-500">Loading products...</p>
                ) : products.length === 0 ? (
                  <p className="py-6 text-center text-sm text-zinc-500">
                    No products found.
                  </p>
                ) : (
                  <div className="divide-y">
                    {products.slice(0, 5).map((p) => (
                      <div
                        key={p._id}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {p.image && (
                            <img
                              src={p.image}
                              alt={p.name}
                              className="h-12 w-12 object-cover"
                            />
                          )}

                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium">
                              {p.name}
                            </p>
                            <p className="text-xs capitalize text-zinc-500">
                              {p.gender}
                            </p>
                          </div>
                        </div>

                        <p className="whitespace-nowrap text-sm font-semibold">
                          Rs. {p.price}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
          {/* Products */}
          {activeTab === "Products" && (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">All Products</h3>
                  <p className="text-sm text-zinc-500">
                    Manage your store inventory.
                  </p>
                </div>

                <button
                  onClick={openNew}
                  className="flex items-center gap-2 bg-[#292321] px-5 py-3 text-sm text-white hover:bg-[#443833]"
                >
                  <Plus size={17} />
                  Add Product
                </button>
              </div>

              <div className="mb-5 flex items-center gap-3 border border-zinc-200 bg-white px-4 py-3">
                <Search size={18} className="text-zinc-400" />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full text-sm outline-none"
                />
                <input
                  type="date"
                  value={orderDateFilter}
                  onChange={(e) => setOrderDateFilter(e.target.value)}
                  className="border border-zinc-300 bg-white px-4 py-3 text-sm outline-none"
                />
              </div>

              {/* Orders Summary */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-zinc-200 bg-white p-5">
                  <p className="text-sm text-zinc-500">Matching Orders</p>
                  <h3 className="mt-2 text-2xl font-bold">
                    {filteredOrders.length}
                  </h3>
                </div>

                <div className="border border-zinc-200 bg-white p-5">
                  <p className="text-sm text-zinc-500">Total Sales</p>
                  <h3 className="mt-2 text-2xl font-bold">
                    Rs. {totalSales.toLocaleString("en-PK")}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    Excluding cancelled orders
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto border border-zinc-200 bg-white">
                {loading ? (
                  <p className="p-8 text-center text-zinc-500">
                    Loading products...
                  </p>
                ) : (
                  <table className="w-full min-w-[700px] text-left text-sm">
                    <thead className="border-b bg-[#f8f7f5] text-xs uppercase tracking-wider text-zinc-500">
                      <tr>
                        <th className="px-5 py-4">Product</th>
                        <th className="px-5 py-4">Category</th>
                        <th className="px-5 py-4">Price</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4">Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredProducts.map((p) => (
                        <tr
                          key={p._id}
                          className="border-b last:border-0 hover:bg-zinc-50"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              {p.image && (
                                <img
                                  src={p.image}
                                  alt={p.name}
                                  className="h-14 w-12 object-cover"
                                />
                              )}

                              <div>
                                <p className="font-medium">{p.name}</p>
                                <p className="text-xs capitalize text-zinc-500">
                                  {p.gender}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-4">{p.category}</td>

                          <td className="px-5 py-4 font-medium">
                            Rs. {p.price}
                          </td>

                          <td className="px-5 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs ${
                                p.active !== false
                                  ? "bg-green-50 text-green-700"
                                  : "bg-zinc-100 text-zinc-500"
                              }`}
                            >
                              {p.active !== false ? "Active" : "Inactive"}
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => openEdit(p)}
                                className="border p-2 hover:bg-zinc-100"
                                aria-label="Edit product"
                              >
                                <Edit size={15} />
                              </button>

                              <button
                                onClick={() => handleDelete(p)}
                                className="border border-red-200 p-2 text-red-600 hover:bg-red-50"
                                aria-label="Delete product"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {!loading && filteredProducts.length === 0 && (
                  <p className="p-8 text-center text-sm text-zinc-500">
                    No products found.
                  </p>
                )}
              </div>
            </>
          )}
          {/* Orders */}
          {activeTab === "Orders" && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">All Orders</h3>
                  <p className="text-sm text-zinc-500">
                    Manage customer orders.
                  </p>
                </div>

                <button
                  onClick={loadOrders}
                  className="bg-[#292321] px-5 py-3 text-sm text-white hover:bg-[#443833]"
                >
                  Refresh Orders
                </button>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  placeholder="Search order number, name or email..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#a58b70]"
                />

                <div className="relative">
                  <input
                    type="date"
                    value={orderDateFilter}
                    onChange={(e) => setOrderDateFilter(e.target.value)}
                    className="w-full min-w-[160px] cursor-pointer border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#a58b70]"
                  />
                </div>

                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="border border-zinc-300 bg-white px-4 py-3 text-sm outline-none"
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              {/* Error */}
              {ordersError && (
                <p className="bg-red-50 p-4 text-sm text-red-600">
                  {ordersError}
                </p>
              )}

              {/* Loading */}
              {ordersLoading ? (
                <div className="bg-white p-10 text-center">
                  Loading orders...
                </div>
              ) : orders.length === 0 ? (
                <div className="border border-zinc-200 bg-white p-10 text-center">
                  <ShoppingBag size={40} className="mx-auto text-[#a58b70]" />
                  <h3 className="mt-4 font-semibold">No Orders Found</h3>
                  <p className="mt-2 text-sm text-zinc-500">
                    Customer orders will appear here.
                  </p>
                </div>
              ) : filteredOrders.length === 0 ? (
                <div className="border border-zinc-200 bg-white p-10 text-center">
                  <ShoppingBag size={40} className="mx-auto text-[#a58b70]" />
                  <h3 className="mt-4 font-semibold">No Matching Orders</h3>
                  <p className="mt-2 text-sm text-zinc-500">
                    Try another search or status filter.
                  </p>
                  <button
                    onClick={() => {
                      setOrderSearch("");
                      setOrderDateFilter("");
                      setOrderStatusFilter("All");
                    }}
                    className="mt-4 bg-[#292321] px-5 py-2 text-sm text-white"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <p className="text-sm text-zinc-500">
                    Showing {filteredOrders.length} of {orders.length} orders
                  </p>

                  {filteredOrders.map((order) => (
                    <div
                      key={order._id}
                      className="border border-zinc-200 bg-white p-5 sm:p-6"
                    >
                      {/* Order Header */}
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4">
                        <div>
                          <h3 className="font-semibold">{order.orderNumber}</h3>
                          <p className="mt-1 text-xs text-zinc-500">
                            {new Date(order.createdAt).toLocaleString()}
                          </p>
                        </div>

                        {/* Status Update */}
                        <select
                          value={order.status || "Pending"}
                          onChange={(e) =>
                            updateOrderStatus(order._id, e.target.value)
                          }
                          className="border border-zinc-300 bg-[#f3eee8] px-3 py-2 text-xs font-medium outline-none"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>

                      {/* Customer and Address */}
                      <div className="grid grid-cols-1 gap-5 py-5 sm:grid-cols-2">
                        <div>
                          <p className="mb-2 text-xs uppercase tracking-wider text-[#a58b70]">
                            Customer Details
                          </p>

                          <p className="text-sm font-semibold">
                            {order.customer?.firstName}{" "}
                            {order.customer?.lastName}
                          </p>

                          <p className="mt-1 text-sm text-zinc-500">
                            {order.customer?.email}
                          </p>

                          <p className="mt-1 text-sm text-zinc-500">
                            {order.customer?.phone}
                          </p>
                        </div>

                        <div>
                          <p className="mb-2 text-xs uppercase tracking-wider text-[#a58b70]">
                            Shipping Address
                          </p>

                          <p className="text-sm">
                            {order.shippingAddress?.address}
                          </p>

                          <p className="mt-1 text-sm text-zinc-500">
                            {order.shippingAddress?.city},{" "}
                            {order.shippingAddress?.country}
                          </p>
                        </div>
                      </div>

                      {/* Products */}
                      <div className="border-t py-4">
                        <p className="mb-3 text-xs uppercase tracking-wider text-[#a58b70]">
                          Ordered Products
                        </p>

                        {order.items?.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between gap-3 border-b py-3 last:border-0"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              {item.image && (
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="h-14 w-12 object-cover"
                                />
                              )}

                              <div className="min-w-0">
                                <p className="text-sm font-medium">
                                  {item.name}
                                </p>
                                <p className="text-xs text-zinc-500">
                                  Size: {item.size || "N/A"} | Qty: {item.qty}
                                </p>
                              </div>
                            </div>

                            <p className="whitespace-nowrap text-sm font-semibold">
                              Rs. {item.price * item.qty}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Payment Verification */}
                      <div className="border-t pt-4">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="space-y-2">
                            <p className="text-xs text-zinc-500">
                              Payment Method:{" "}
                              <span className="font-semibold text-zinc-800">
                                {order.paymentMethod}
                              </span>
                            </p>

                            <p className="text-xs text-zinc-500">
                              Transaction ID:{" "}
                              <span className="font-semibold text-zinc-800">
                                {order.transactionId || "N/A"}
                              </span>
                            </p>

                            <p className="text-xs text-zinc-500">
                              Payment Status:{" "}
                              <span className="font-semibold text-zinc-800">
                                {order.paymentStatus || "Pending Verification"}
                              </span>
                            </p>

                            {order.paymentScreenshot && (
                              <a
                                href={order.paymentScreenshot}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block text-sm font-medium text-[#9a7859] underline"
                              >
                                View Payment Screenshot
                              </a>
                            )}

                            {order.paymentStatus !== "Verified" &&
                              order.paymentStatus !== "Rejected" && (
                                <div className="flex flex-wrap gap-2 pt-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updatePaymentStatus(order._id, "Verified")
                                    }
                                    className="bg-green-700 px-4 py-2 text-xs text-white hover:bg-green-800"
                                  >
                                    Verify Payment
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      updatePaymentStatus(order._id, "Rejected")
                                    }
                                    className="bg-red-600 px-4 py-2 text-xs text-white hover:bg-red-700"
                                  >
                                    Reject Payment
                                  </button>
                                </div>
                              )}
                          </div>

                          <div className="text-right">
                            <p className="text-xs text-zinc-500">
                              Shipping: Rs. {order.shippingCost || 0}
                            </p>

                            <p className="mt-2 text-lg font-bold">
                              Total: Rs. {order.total}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {/* Customers */}
          {activeTab === "Customers" && (
            <div className="space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold">All Categories</h2>
                    <p className="mt-1 text-sm text-zinc-500">
                      Manage your store categories.
                    </p>
                  </div>
                </div>
              </div>

              {/* Customer Stats */}
              <div className="border border-zinc-200 bg-white p-6">
                <p className="text-sm text-zinc-500">Total Customers</p>
                <h2 className="mt-2 text-3xl font-bold">
                  {customerList.length}
                </h2>
              </div>

              {/* Search */}
              <input
                type="text"
                value={customerSearch}
                onChange={(e) => setCustomerSearch(e.target.value)}
                placeholder="Search by name, email or phone..."
                className="w-full border border-zinc-300 bg-white px-4 py-3 text-sm outline-none"
              />

              {/* Table */}
              <div className="overflow-x-auto border border-zinc-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#292321] text-white">
                    <tr>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Phone</th>
                      <th className="p-4">Orders</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredCustomers.map((customer, index) => (
                      <tr
                        key={customer.email || index}
                        className="border-b border-zinc-200"
                      >
                        <td className="p-4 font-medium">
                          {customer.firstName} {customer.lastName}
                        </td>
                        <td className="p-4">{customer.email}</td>
                        <td className="p-4">{customer.phone || "N/A"}</td>
                        <td className="p-4">
                          {
                            orders.filter(
                              (order) =>
                                order.customer?.email?.toLowerCase() ===
                                customer.email?.toLowerCase(),
                            ).length
                          }
                        </td>
                      </tr>
                    ))}

                    {filteredCustomers.length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          className="p-8 text-center text-zinc-500"
                        >
                          No customers found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {/* Categories */}
          {activeTab === "Categories" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">All Categories</h2>
                  <p className="mt-1 text-sm text-zinc-500">
                    Manage your store categories.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowCategoryForm(true)}
                  className="bg-[#292321] px-5 py-3 text-sm text-white hover:bg-[#a58b70]"
                >
                  + Add Category
                </button>
                {showCategoryForm && (
                  <div className="border border-zinc-200 bg-white p-6">
                    <h3 className="mb-4 text-lg font-semibold">
                      Add New Category
                    </h3>

                    <input
                      type="text"
                      value={categoryName}
                      onChange={(e) => setCategoryName(e.target.value)}
                      placeholder="Category name"
                      className="w-full border border-zinc-300 px-4 py-3 text-sm outline-none"
                    />

                    <div className="mt-4 flex gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setShowCategoryForm(false);
                          setCategoryName("");
                        }}
                        className="border border-zinc-300 px-4 py-2 text-sm"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleCreateCategory}
                        className="bg-[#292321] px-4 py-2 text-sm text-white"
                      >
                        Save Category
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {[
                  ...new Set(
                    products.map((product) => product.category).filter(Boolean),
                  ),
                ].map((category) => (
                  <div
                    key={category}
                    className="border border-zinc-200 bg-white p-4"
                  >
                    {category}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleSave}
            className="max-h-[92vh] w-full max-w-2xl space-y-5 overflow-y-auto bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <p className="text-xs uppercase tracking-[3px] text-[#a58b70]">
                  ZAROON STORE
                </p>

                <h2 className="mt-1 text-xl font-semibold">
                  {editing === "new" ? "Add New Product" : "Edit Product"}
                </h2>
              </div>

              <button type="button" onClick={closeForm} aria-label="Close">
                <X size={22} />
              </button>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                className="border px-3 py-3 text-sm outline-none focus:border-[#a58b70]"
                placeholder="Product Name"
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                required
              />

              <select
                className="border px-3 py-3 text-sm"
                value={form.gender}
                onChange={(e) => setField("gender", e.target.value)}
              >
                {GENDERS.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>

              <input
                className="border px-3 py-3 text-sm"
                placeholder="Category"
                value={form.category}
                onChange={(e) => setField("category", e.target.value)}
              />

              <input
                className="border px-3 py-3 text-sm"
                placeholder="Collection path"
                value={form.collection}
                onChange={(e) => setField("collection", e.target.value)}
              />

              <input
                className="border px-3 py-3 text-sm"
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={(e) => setField("price", e.target.value)}
                required
              />

              <input
                className="border px-3 py-3 text-sm"
                type="number"
                placeholder="MRP"
                value={form.mrp}
                onChange={(e) => setField("mrp", e.target.value)}
                required
              />

              <input
                className="border px-3 py-3 text-sm sm:col-span-2"
                placeholder="Sizes (S,M,L,XL)"
                value={form.sizes}
                onChange={(e) => setField("sizes", e.target.value)}
              />

              <textarea
                className="border px-3 py-3 text-sm sm:col-span-2"
                rows={3}
                placeholder="Product Description"
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <ImageField
                label="Main Image"
                value={form.image}
                onPick={(e) => handleImage(e, "image")}
                onUrl={(v) => setField("image", v)}
              />

              <ImageField
                label="Hover Image (Optional)"
                value={form.hoverImage}
                onPick={(e) => handleImage(e, "hoverImage")}
                onUrl={(v) => setField("hoverImage", v)}
              />
            </div>

            {uploading && (
              <p className="text-sm text-zinc-500">Image uploading...</p>
            )}

            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setField("active", e.target.checked)}
              />
              Active on website
            </label>

            <div className="flex justify-end gap-3 border-t pt-5">
              <button
                type="button"
                onClick={closeForm}
                className="border px-5 py-3 text-sm"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving || uploading}
                className="bg-[#292321] px-6 py-3 text-sm text-white disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editing === "new"
                    ? "Add Product"
                    : "Update Product"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon: Icon, note }) {
  return (
    <div className="border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-500">{title}</p>

        <div className="bg-[#f3eee9] p-3 text-[#92775e]">
          <Icon size={21} />
        </div>
      </div>

      <h3 className="mt-5 text-3xl font-semibold">{value}</h3>

      <p className="mt-2 text-xs text-zinc-400">{note}</p>
    </div>
  );
}

function ImageField({ label, value, onPick, onUrl }) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">{label}</p>

      {value && (
        <img src={value} alt="" className="h-28 w-28 border object-cover" />
      )}

      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={onPick}
        className="w-full text-xs"
      />

      <input
        className="w-full border px-3 py-2 text-xs"
        placeholder="Or enter image path"
        value={value}
        onChange={(e) => onUrl(e.target.value)}
      />
    </div>
  );
}

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
