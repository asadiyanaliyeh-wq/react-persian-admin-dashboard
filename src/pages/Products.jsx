// pages/Products.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Edit, Trash2, Image as ImageIcon } from "lucide-react";

const initialProducts = [
  {
    id: 1,
    name: "کفش اسپرت",
    description: "کفش راحت و سبک برای پیاده‌روی",
    price: 350000,
    stock: 10,
    category: "پوشاک",
    image: "https://via.placeholder.com/100",
  },
];

export default function Products() {
  const [products, setProducts] = useState(initialProducts);
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    image: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, image: reader.result });
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const openModal = (product = null) => {
    if (product) {
      setEditProduct(product);
      setForm(product);
      setPreview(product.image);
    } else {
      setEditProduct(null);
      setForm({ name: "", description: "", price: "", stock: "", category: "", image: "" });
      setPreview(null);
    }
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.name || !form.price) return alert("لطفاً فیلدهای ضروری را پر کنید");
    if (editProduct) {
      setProducts(products.map((p) => (p.id === editProduct.id ? { ...form, id: editProduct.id } : p)));
    } else {
      setProducts([...products, { ...form, id: Date.now() }]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("آیا از حذف مطمئن هستید؟")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="p-2"
    >
      <div className="relative bg-gradient-to-br from-green-50 via-white to-green-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-[1px] rounded-3xl shadow-xl">
        <div className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 p-8 rounded-3xl border border-white/30 dark:border-gray-700/40 transition-all duration-300">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
              مدیریت محصولات
            </h2>
            <button
              onClick={() => openModal()}
              className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <PlusCircle size={18} /> افزودن محصول
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-2xl shadow-inner border border-gray-200 dark:border-gray-700/50">
            <table className="w-full text-sm text-right">
              <thead className="bg-gradient-to-r from-green-100 to-green-50 dark:from-gray-700 dark:to-gray-800 text-gray-700 dark:text-gray-100">
                <tr>
                  <th className="py-3 px-4 font-semibold">تصویر</th>
                  <th className="py-3 px-4 font-semibold">نام</th>
                  <th className="py-3 px-4 font-semibold">توضیحات</th>
                  <th className="py-3 px-4 font-semibold">دسته‌بندی</th>
                  <th className="py-3 px-4 font-semibold">قیمت</th>
                  <th className="py-3 px-4 font-semibold">موجودی</th>
                  <th className="py-3 px-4 text-center font-semibold">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p, index) => (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-100 dark:border-gray-700 hover:bg-green-50 dark:hover:bg-gray-700/40 transition-all"
                  >
                    <td className="py-3 px-4">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-14 h-14 object-cover rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm"
                      />
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-800 dark:text-gray-200">{p.name}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{p.description}</td>
                    <td className="py-3 px-4 text-gray-700 dark:text-gray-200">{p.category}</td>
                    <td className="py-3 px-4 text-green-600 dark:text-green-400 font-semibold">
                      {p.price.toLocaleString()} تومان
                    </td>
                    <td className="py-3 px-4 text-gray-800 dark:text-gray-200">{p.stock}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openModal(p)}
                          className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-sm hover:shadow transition-all duration-200"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-sm hover:shadow transition-all duration-200"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Modal */}
          {modalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-2xl w-[420px] shadow-2xl border border-gray-200 dark:border-gray-700"
              >
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 text-center">
                  {editProduct ? "ویرایش محصول" : "افزودن محصول"}
                </h3>

                <div className="flex flex-col gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="text-sm text-gray-600 dark:text-gray-300">نام محصول</span>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="p-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-4 focus:ring-green-400/30 outline-none transition"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="text-sm text-gray-600 dark:text-gray-300">توضیحات</span>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      rows="2"
                      className="p-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 resize-none focus:ring-4 focus:ring-green-400/30 outline-none transition"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      name="price"
                      value={form.price}
                      onChange={handleChange}
                      placeholder="قیمت (تومان)"
                      type="number"
                      className="p-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-4 focus:ring-green-400/30 outline-none transition"
                    />
                    <input
                      name="stock"
                      value={form.stock}
                      onChange={handleChange}
                      placeholder="موجودی"
                      type="number"
                      className="p-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-4 focus:ring-green-400/30 outline-none transition"
                    />
                  </div>

                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="p-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-4 focus:ring-green-400/30 outline-none transition"
                  >
                    <option value="">انتخاب دسته‌بندی</option>
                    <option value="پوشاک">پوشاک</option>
                    <option value="الکترونیک">الکترونیک</option>
                    <option value="زیبایی و سلامت">زیبایی و سلامت</option>
                    <option value="لوازم خانگی">لوازم خانگی</option>
                  </select>

                  {/* Image Upload */}
                  <div className="border border-dashed border-gray-400 rounded-2xl p-4 text-center bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition cursor-pointer">
                    {preview ? (
                      <img
                        src={preview}
                        alt="preview"
                        className="w-24 h-24 mx-auto object-cover rounded-xl shadow-md"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-gray-500">
                        <ImageIcon size={24} />
                        <p className="text-sm mt-1">بارگذاری تصویر</p>
                      </div>
                    )}
                    <input type="file" accept="image/*" className="hidden" id="upload" onChange={handleImageChange} />
                    <label
                      htmlFor="upload"
                      className="cursor-pointer text-green-600 dark:text-green-400 text-sm mt-2 block font-semibold"
                    >
                      انتخاب فایل
                    </label>
                  </div>

                  <div className="flex justify-end gap-2 mt-3">
                    <button
                      onClick={() => setModalOpen(false)}
                      className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-xl hover:bg-gray-400 dark:hover:bg-gray-500 transition"
                    >
                      انصراف
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      {editProduct ? "ویرایش" : "افزودن"}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
