import { motion } from "framer-motion";

const activities = [
  { id: 1, user: "علی رضایی", action: "سفارش جدید ثبت شد", time: "۲ ساعت پیش" },
  { id: 2, user: "مریم احمدی", action: "وضعیت سفارش تغییر کرد", time: "۴ ساعت پیش" },
  { id: 3, user: "زهرا حسینی", action: "پروفایل به‌روزرسانی شد", time: "۱ روز پیش" },
  { id: 4, user: "احمد کریمی", action: "ثبت سفارش جدید", time: "۲ روز پیش" },
];

export default function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg transition-all"
    >
      
      <h3 className="text-green-400 dark:text-green-100 font-bold mb-6 text-lg">
        فعالیت‌های اخیر
      </h3>

      <ul className="relative space-y-4 before:content-[''] before:absolute before:right-3 before:top-0 before:w-[2px] before:h-full before:bg-gradient-to-b before:from-green-400 before:to-green-600">
        {activities.map((act, i) => (
          <motion.li
            key={act.id}
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative pr-8 p-4 bg-gradient-to-l from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md hover:-translate-y-0.5 transition-all"
          >
            <span className="absolute right-[0.35rem] top-5 w-3 h-3 bg-green-500 rounded-full shadow-sm"></span>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <span className="text-gray-800 dark:text-gray-100 font-semibold">
                {act.user}
              </span>
              <span className="text-gray-500 dark:text-gray-300 text-sm">
                {act.action}
              </span>
              <span className="text-xs text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">
                {act.time}
              </span>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
