"use client";
import { useState, useEffect } from "react";
import { Trash2, Plus } from "lucide-react";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch products via API for live updates
  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    await fetch("/api/products", { method: "POST", body: formData });
    setLoading(false);
    fetchProducts();
    (e.target as HTMLFormElement).reset();
  };

  const deleteProduct = async (id: string) => {
    if (confirm("Delete this item?")) {
      await fetch(`/api/products/${id}`, { method: "DELETE" });
      fetchProducts();
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">Admin Inventory</h1>
      
      <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-12 grid grid-cols-2 gap-4">
        <input name="name" placeholder="Product Name" className="p-2 border rounded" required />
        <input name="price" type="number" step="0.01" placeholder="Price" className="p-2 border rounded" required />
        <textarea name="description" placeholder="Description" className="p-2 border rounded col-span-2" />
        <input name="file" type="file" accept="image/*" className="col-span-2" required />
        <button disabled={loading} className="bg-black text-white p-3 rounded col-span-2 flex items-center justify-center gap-2">
          {loading ? "Uploading..." : <><Plus size={18}/> Add Product</>}
        </button>
      </form>

      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-xs uppercase">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Price</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p: any) => (
              <tr key={p.id} className="border-t">
                <td className="p-4 flex items-center gap-3">
                  <img src={p.image} className="w-10 h-10 object-cover rounded" />
                  {p.name}
                </td>
                <td className="p-4 font-mono">${p.price}</td>
                <td className="p-4">
                  <button onClick={() => deleteProduct(p.id)} className="text-red-500 hover:bg-red-50 p-2 rounded">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}