import { useState } from "react";
import { motion } from "framer-motion";

export default function Settings() {
  const [username, setUsername] = useState("مدیر سیستم");
  const [email, setEmail] = useState("admin@gmail.com");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    if (password && password !== confirmPassword) {
      alert("رمز عبور با تکرار آن مطابقت ندارد!");
      return;
    }
    alert("تنظیمات با موفقیت ذخیره شد!");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative bg-gradient-to-br from-green-50 via-white to-green-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-1 rounded-3xl shadow-lg overflow-hidden"
    >
      {/* glass effect container */}
      <div className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 p-8 rounded-3xl border border-white/30 dark:border-gray-700/40">
        <h2 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
          تنظیمات کاربری
        </h2>

        <form onSubmit={handleSave} className="flex flex-col gap-6 w-full max-w-md mx-auto">
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-200 font-medium">
              نام کاربری
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50/80 dark:bg-gray-700/70 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-green-400/40 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-200 font-medium">
              ایمیل
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50/80 dark:bg-gray-700/70 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-green-400/40 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-200 font-medium">
              رمز عبور جدید
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50/80 dark:bg-gray-700/70 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-green-400/40 transition-all duration-200"
              placeholder="حداقل ۶ کاراکتر"
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-200 font-medium">
              تکرار رمز عبور
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50/80 dark:bg-gray-700/70 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-green-400/40 transition-all duration-200"
            />
          </div>

          <div className="flex justify-center mt-6">
            <button
              type="submit"
              className="px-8 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 shadow-md hover:shadow-lg transition-all duration-300"
            >
              ذخیره تغییرات
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
