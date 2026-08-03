import { motion } from "framer-motion";

export default function FakeMailSection() {
    return (
        <section className="bg-[#0A0F1E] text-white py-20 px-6">
            {/* Heading */}
            <motion.h2
                className="text-4xl font-bold text-center mb-3"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <span className="text-blue-400">Fake Mail</span> Generator
            </motion.h2>

            <motion.p
                className="text-gray-400 text-center max-w-2xl mx-auto mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
            >
                Generate realistic scam emails for training and awareness. See how our AI instantly detects the red flags.
            </motion.p>

            {/* Cards */}
            <div className="flex flex-col md:flex-row justify-center items-stretch gap-8">
                {/* AI Mail Generator Card */}
                <motion.div
                    className="flex-1 bg-[#0E1424] border border-gray-800 rounded-2xl p-6 shadow-lg"
                    whileHover={{ scale: 1.03 }}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold">
                            ⚡ AI Mail Generator
                        </h3>
                        <span className="text-xs bg-gray-800 px-2 py-1 rounded-lg">Demo</span>
                    </div>
                    <p className="text-gray-400 mb-6">
                        Generate realistic looking scam emails to test your awareness and demonstrate our detection capabilities.
                    </p>
                    <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-semibold w-full flex justify-center items-center gap-2 transition">
                        ⚡ Generate Fake Email
                    </button>
                </motion.div>

                {/* Detection Results Card */}
                <motion.div
                    className="flex-1 bg-[#0E1424] border border-gray-800 rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center text-center"
                    whileHover={{ scale: 1.03 }}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <h3 className="text-xl font-semibold text-red-400 mb-4">⚠ Detection Results</h3>
                    <p className="text-gray-400 mb-6">
                        Generate a fake email and click analyze to see our AI in action
                    </p>
                    <div className="text-4xl opacity-50">📧</div>
                </motion.div>
            </div>
        </section>
    );
}
