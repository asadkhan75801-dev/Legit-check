import { motion } from "framer-motion";

export default function StatsCard({ icon, value, label, color }) {
    return (
        <motion.div
            className="bg-[#0E1424] p-6 rounded-xl shadow-lg text-center text-white w-56"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="text-3xl mb-3">{icon}</div>
            <h3 className={`text-2xl font-bold ${color}`}>{value}</h3>
            <p className="text-gray-400 mt-1">{label}</p>
        </motion.div>
    );
}
