import { motion } from "framer-motion";
import { FaGithub, FaTwitter, FaEnvelope } from "react-icons/fa";

export default function Footer() {
    return (
        <motion.footer
            className="text-gray-400 mt-16 px-6 pt-12 bg-[#0A0F1E]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Branding */}
                <div>
                    <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="text-blue-500">🛡️ LegitCheck+</span>
                    </h2>
                    <p className="text-sm">
                        Next-generation email security powered by AI. Protect yourself
                        from sophisticated phishing attacks with real-time analysis and verification.
                    </p>
                    <div className="flex space-x-4 mt-4 text-lg text-white">
                        <FaGithub />
                        <FaTwitter />
                        <FaEnvelope />
                    </div>
                </div>

                {/* Product Links */}
                <div className="flex justify-end gap-16 col-span-2">
                    <div>
                        <h3 className="font-semibold text-white mb-3">Product</h3>
                        <ul className="space-y-2 text-sm">
                            <li>Email Scanner</li>
                            <li>Company Verification</li>
                            <li>Header Analysis</li>
                            <li>Fake Mail Generator</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-white mb-3">Company</h3>
                        <ul className="space-y-2 text-sm">
                            <li>About</li>
                            <li>Privacy</li>
                            <li>Terms</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-700 mt-10 pt-6">
                <p className="text-center text-sm text-gray-500">
                    © 2024 LegitCheck+. All rights reserved. Protecting you from digital threats.
                </p>
            </div>
        </motion.footer>
    );
}
