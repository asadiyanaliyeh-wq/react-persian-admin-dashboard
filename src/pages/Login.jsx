import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === "aliyeh@gmail.com" && password === "12345") {
      onLogin();
      navigate("/dashboard");
    } else {
      alert("ایمیل یا رمز عبور اشتباه است!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 dark:from-emerald-700 dark:to-green-900 transition-all relative overflow-hidden">
      {/* افکت‌های پس‌زمینه */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/symphony.png')] opacity-20"
      />

      {/* کارت ورود */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="backdrop-blur-xl bg-white/20 dark:bg-gray-800/40 p-8 rounded-3xl shadow-2xl w-96 border border-white/30 dark:border-gray-700/40"
      >
        <h2 className="text-3xl font-extrabold mb-6 text-white text-center drop-shadow-md">
          ورود به داشبورد
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block mb-1 text-white/90 font-medium">ایمیل</label>
            <input
              type="email"
              placeholder="aliyah@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-xl border border-white/40 bg-white/30 text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-inner"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-white/90 font-medium">رمز عبور</label>
            <input
              type="password"
              placeholder="12345"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl border border-white/40 bg-white/30 text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-inner"
              required
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="mt-4 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-emerald-400/50 transition-all"
          >
            ورود
          </motion.button>
        </form>

        <p className="text-center text-sm text-white/80 mt-5">
          حساب کاربری ندارید؟ <span className="text-yellow-200 cursor-pointer hover:underline">ثبت‌نام</span>
        </p>
      </motion.div>
    </div>
  );
}
