import { motion } from "framer-motion";
import { useState } from "react";

export default function CompanyVerification() {
    const [emailContent, setEmailContent] = useState("");

    return (
        <div className="min-h-screen bg-[#0A0F1E] text-white px-6 py-16">
            <motion.h1
                className="text-4xl font-bold text-center mb-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <span className="text-blue-500">Company</span> Verification
            </motion.h1>

            <motion.p
                className="text-center text-gray-400 max-w-2xl mx-auto mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
            >
                Verify if companies mentioned in emails actually exist on LinkedIn, official websites, and business registries.
            </motion.p>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Card */}
                <div className="bg-[#0E1424] border border-[#1C2335] rounded-2xl p-6">
                    <h2 className="text-white text-lg font-semibold mb-4">
                        🏢 Email Content Analysis
                    </h2>

                    <textarea
                        className="w-full h-60 p-4 rounded-lg bg-[#0A0F1E] text-gray-200 border border-gray-700 focus:outline-none resize-none"
                        placeholder="Paste the email content here. We'll extract and verify any company names mentioned..."
                        value={emailContent}
                        onChange={(e) => setEmailContent(e.target.value)}
                    />

                    <button
                        className="w-full mt-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition duration-200 flex items-center justify-center gap-2"
                    >
                        🔍 Verify Company
                    </button>
                </div>

                {/* Right Card */}
                <div className="bg-[#0E1424] border border-[#1C2335] rounded-2xl p-6 flex flex-col justify-center items-center text-center">
                    <div className="text-5xl text-gray-500 mb-4">📄</div>
                    <h3 className="text-white text-lg font-semibold mb-2">
                        Ready for Verification
                    </h3>
                    <p className="text-gray-400 text-sm max-w-xs">
                        Paste email content to start verifying company authenticity
                    </p>
                </div>
            </div>
        </div>
    );
}
