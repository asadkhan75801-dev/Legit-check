import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="text-center text-white py-20 px-6">
            <motion.h1
                className="text-5xl font-bold mb-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                Next-Gen <span className="text-blue-500">Email Security</span>
            </motion.h1>

            <motion.p
                className="max-w-2xl mx-auto text-lg text-gray-400 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
            >
                Detect scams, verify companies, and analyze email headers with
                AI-powered precision. Protect yourself from sophisticated phishing
                attacks.
            </motion.p>

            {/* Buttons */}
            <div className="flex justify-center gap-4">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-semibold shadow-md"
                >
                    Start Scanning →
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-black border border-gray-700 hover:bg-gray-800 px-6 py-3 rounded-lg text-white font-semibold"
                >
                    Try Demo Email
                </motion.button>
            </div>
        </section>
    );
}
