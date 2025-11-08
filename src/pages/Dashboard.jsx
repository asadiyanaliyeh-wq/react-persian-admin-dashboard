import DashboardCards from "../components/DashboardCards";
import SalesChart from "../components/SalesChart";
import RevenueChart from "../components/RevenueChart";
import TrafficChart from "../components/TrafficChart";
import CategoryPie from "../components/CategoryPie";
import RecentActivity from "../components/RecentActivity";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-white dark:from-gray-900 dark:via-gray-850 dark:to-gray-950 p-8 overflow-hidden"
    >
      {/* افکت پس‌زمینه خنثی و نرم */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-100/20 blur-3xl rounded-full dark:bg-purple-900/20" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-100/20 blur-3xl rounded-full dark:bg-blue-900/20" />
      </div>

      {/* سربرگ */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:justify-between md:items-center mb-10 z-10 relative"
      >
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
           <Sparkles className="text-yellow-400 animate-pulse" />
            داشبورد مدیریتی
            </h2>
         
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm md:text-base">
            خوش آمدید! 👋 وضعیت کسب‌وکار امروز را بررسی کنید.
          </p>
        </div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="mt-6 md:mt-0 bg-white/20 backdrop-blur-md border border-gray-200/30 dark:border-gray-700/40 text-gray-800 dark:text-gray-200 px-5 py-3 rounded-xl shadow-lg"
        >
          {new Date().toLocaleDateString("fa-IR", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </motion.div>
      </motion.div>

      {/* کارت‌ها */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="relative z-10"
      >
        <DashboardCards />
      </motion.div>

      {/* نمودارهای بالا */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="backdrop-blur-xl bg-white/40 dark:bg-gray-800/50 rounded-2xl p-4 shadow-2xl border border-white/20 dark:border-gray-700"
        >
          <SalesChart />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="backdrop-blur-xl bg-white/40 dark:bg-gray-800/50 rounded-2xl p-4 shadow-2xl border border-white/20 dark:border-gray-700"
        >
          <RevenueChart />
        </motion.div>
      </div>

      {/* بخش پایین */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="backdrop-blur-xl bg-white/40 dark:bg-gray-800/50 rounded-2xl p-4 shadow-2xl border border-white/20 dark:border-gray-700"
        >
          <TrafficChart />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="backdrop-blur-xl bg-white/40 dark:bg-gray-800/50 rounded-2xl p-4 shadow-2xl border border-white/20 dark:border-gray-700"
        >
          <CategoryPie />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="backdrop-blur-xl bg-white/40 dark:bg-gray-800/50 rounded-2xl p-4 shadow-2xl border border-white/20 dark:border-gray-700"
        >
          <RecentActivity />
        </motion.div>
      </div>
    </motion.div>
  );
}
