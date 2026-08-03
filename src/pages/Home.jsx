// import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import StatsCard from "../components/StatsCard";
import { motion } from "framer-motion";
import EmailScanner from "../components/EmailScanner";
import FakeMailSection from "../components/FakeMailSection"; // ⬅ new import
// import { Link } from "react-router-dom";

// 🧩 TimelineStep with vertical line & icons
function TimelineStep({ icon, title, desc, subdesc, points, confidence, color }) {
    return (
        <motion.div
            className="relative flex items-start gap-4 pb-10 last:pb-0"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
        >
            {/* Vertical Line */}
            <div className="absolute left-6 top-12 bottom-0 w-[2px] bg-gray-700 last:hidden" />

            {/* Icon Circle */}
            <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-[#0A0F1E] flex items-center justify-center text-red-500 text-xl border border-gray-700">
                {icon}
            </div>

            {/* Text */}
            <div className="flex-1">
                <h4 className="font-semibold text-lg">{title}</h4>
                <p className="text-gray-400">{desc}</p>
                <p className="text-gray-500 text-sm mt-1">{subdesc}</p>
                <p className="text-red-500 text-sm mt-1">{points}</p>
            </div>

            {/* Confidence */}
            <div className="flex flex-col items-end">
                <span className="bg-red-700/30 text-red-400 text-xs font-semibold px-3 py-1 rounded-full mb-2">
                    FAIL
                </span>
                <span className={`font-bold ${color}`}>{confidence}</span>
                <span className="text-red-500 text-lg">✖</span>
            </div>
        </motion.div>
    );
}

// 🧩 Footer Component (Updated to match your image)
// function Footer() {
//     return (
//         <motion.footer
//             className="bg-[#0E1424] text-gray-400 mt-16 px-6 pt-12"
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//         >
//             <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
//                 {/* Branding + Description */}
//                 <div>
//                     <div className="flex items-center gap-2 mb-4">
//                         <span className="text-blue-500 text-2xl">🛡️</span>
//                         <h2 className="text-xl font-bold text-white">LegitCheck+</h2>
//                     </div>
//                     <p className="text-sm">
//                         Next-generation email security powered by AI. Protect yourself
//                         from sophisticated phishing attacks with real-time analysis and verification.
//                     </p>

//                     {/* Social Icons */}
//                     <div className="flex gap-4 mt-4 text-lg text-gray-500">
//                         <a href="#" className="hover:text-white">🐱</a> {/* GitHub */}
//                         <a href="#" className="hover:text-white">🐦</a> {/* Twitter */}
//                         <a href="#" className="hover:text-white">✉️</a> {/* Email */}
//                     </div>
//                 </div>

//                 {/* Spacer */}
//                 <div></div>

//                 {/* Links */}
//                 <div className="flex justify-end gap-16">
//                     {/* Product */}
//                     <div>
//                         <h3 className="font-semibold text-white mb-3">Product</h3>
//                         <ul className="space-y-2 text-sm">
//                             <li>Email Scanner</li>
//                             <li>Company Verification</li>
//                             <li>Header Analysis</li>
//                             <li>Fake Mail Generator</li>
//                         </ul>
//                     </div>

//                     {/* Company */}
//                     <div>
//                         <h3 className="font-semibold text-white mb-3">Company</h3>
//                         <ul className="space-y-2 text-sm">
//                             <li>About</li>
//                             <li>Privacy</li>
//                             <li>Terms</li>
//                             <li>Contact</li>
//                         </ul>
//                     </div>
//                 </div>
//             </div>

//             {/* Divider */}
//             <div className="border-t border-gray-700 mt-10 pt-6">
//                 <p className="text-center text-sm text-gray-500">
//                     © 2024 LegitCheck+. All rights reserved. Protecting you from digital threats.
//                 </p>
//             </div>
//         </motion.footer>
//     );
// }

export default function Home() {
    return (
        <div className="min-h-screen bg-[#0A0F1E] text-white">
            {/* <Navbar /> */}
            <Hero />

            {/* Stats */}
            <div className="flex justify-center gap-8 py-12">
                <StatsCard icon="🛡️" value="99.9%" label="Detection Rate" color="text-blue-400" />
                <StatsCard icon="📧" value="50K+" label="Emails Scanned" color="text-cyan-400" />
                <StatsCard icon="⚡" value="24/7" label="Real-time Protection" color="text-purple-400" />
            </div>

            <EmailScanner />

            {/* Confidence Timeline */}
            <section className="py-16 px-6">
                <motion.h2
                    className="text-3xl font-bold text-center mb-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-blue-500">Confidence</span> Timeline
                </motion.h2>

                <motion.p
                    className="text-center text-gray-400 mb-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    Step-by-step analysis showing how we detect suspicious emails
                </motion.p>

                <div className="max-w-4xl mx-auto bg-[#0E1424] p-8 rounded-2xl shadow-lg">
                    <h3 className="font-bold text-lg mb-8 flex items-center gap-2">
                        ⏱ Real-time Analysis Steps
                    </h3>

                    {/* Steps */}
                    <TimelineStep
                        icon="📧"
                        title="Domain Analysis"
                        desc="Personal email domain detected"
                        subdesc="Email sent from Gmail instead of corporate domain"
                        points="→ -25 confidence points"
                        confidence="75%"
                        color="text-green-400"
                    />

                    <TimelineStep
                        icon="🏢"
                        title="Company Verification"
                        desc="Company not found on LinkedIn"
                        subdesc="TechCorp Solutions has no verified LinkedIn presence"
                        points="→ -30 confidence points"
                        confidence="45%"
                        color="text-yellow-400"
                    />

                    <TimelineStep
                        icon="⚠️"
                        title="Content Analysis"
                        desc="Suspicious keywords detected"
                        subdesc="Contains payment requests and urgency indicators"
                        points="→ -20 confidence points"
                        confidence="25%"
                        color="text-red-400"
                    />

                    <TimelineStep
                        icon="🛡️"
                        title="Email Headers"
                        desc="Authentication failures"
                        subdesc="DKIM/SPF validation failed, suspicious routing detected"
                        points="→ -15 confidence points"
                        confidence="10%"
                        color="text-red-400"
                    />

                    {/* Final Scam Box */}
                    <motion.div
                        className="bg-red-900/30 border border-red-800 text-red-400 rounded-lg p-6 mt-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h4 className="text-xl font-bold mb-2">🚨 SCAM DETECTED</h4>
                        <p className="font-semibold">
                            Final confidence score: <span className="text-red-500">10%</span>
                        </p>
                        <p className="text-sm mt-2 text-gray-300">
                            This email exhibits multiple red flags indicating it's likely a scam.
                            Do not engage with any requests or provide personal information.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* 🔹 Fake Mail Generator Section */}
            <FakeMailSection />

            {/* Footer */}
            {/* <Footer /> */}
        </div>
    );
}
