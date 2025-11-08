import { useState } from "react";
import { motion } from "framer-motion";
import { Edit, Trash2, PlusCircle } from "lucide-react";
import UserModal from "../components/UserModal";

const initialUsers = [
  { id: 1, name: "عالیه اسدیان", email: "aliyeh@gmail.com", role: "مدیر" },
  { id: 2, name: "ابوالفضل اسدیان", email: "abol@gmail.com", role: "کاربر" },
  { id: 3, name: "حسین مهدوی", email: "hossein@gmail.com", role: "پشتیبان" },
];

export default function Users() {
  const [users, setUsers] = useState(initialUsers);
  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const handleSave = (user) => {
    if (editUser) setUsers(users.map((u) => (u.id === user.id ? user : u)));
    else setUsers([...users, { ...user, id: Date.now() }]);
    setEditUser(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("حذف شود؟")) setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="p-2"
    >
      <div className="relative bg-gradient-to-br from-green-50 via-white to-green-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-[1px] rounded-3xl shadow-xl">
        <div className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 p-8 rounded-3xl border border-white/30 dark:border-gray-700/40 transition-all duration-300">
          <h2 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
            مدیریت کاربران
          </h2>

          <div className="overflow-hidden rounded-2xl shadow-md border border-gray-200 dark:border-gray-700/60">
            <table className="w-full text-sm text-right">
              <thead className="bg-gradient-to-r from-green-100 to-green-50 dark:from-gray-700 dark:to-gray-800 text-gray-700 dark:text-gray-100">
                <tr>
                  <th className="py-3 px-4 font-semibold">نام</th>
                  <th className="py-3 px-4 font-semibold">ایمیل</th>
                  <th className="py-3 px-4 font-semibold">نقش</th>
                  <th className="py-3 px-4 text-center font-semibold">عملیات</th>
                </tr>
              </thead>
              <tbody className="backdrop-blur-lg">
                {users.map((user, index) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-green-50 dark:hover:bg-gray-700/40 transition-all"
                  >
                    <td className="py-3 px-4">{user.name}</td>
                    <td className="py-3 px-4">{user.email}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.role === "مدیر"
                            ? "bg-green-100 text-green-700 dark:bg-green-700/30 dark:text-green-300"
                            : user.role === "پشتیبان"
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-700/30 dark:text-blue-300"
                            : "bg-gray-100 text-gray-700 dark:bg-gray-700/30 dark:text-gray-300"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center flex justify-center gap-3">
                      <button
                        onClick={() => {
                          setEditUser(user);
                          setModalOpen(true);
                        }}
                        className="p-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white shadow-sm hover:shadow transition-all duration-200"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="p-2 rounded-xl bg-red-500 hover:bg-red-600 text-white shadow-sm hover:shadow transition-all duration-200"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-center mt-6">
            <button
              onClick={() => {
                setEditUser(null);
                setModalOpen(true);
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <PlusCircle size={20} />
              افزودن کاربر
            </button>
          </div>

          <UserModal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            onSave={handleSave}
            editUser={editUser}
          />
        </div>
      </div>
    </motion.div>
  );
}
