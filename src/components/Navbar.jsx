// import { motion } from "framer-motion";
// import { Link } from "react-router-dom"; // 👈 Import Link for routing

// export default function Navbar() {
//     const navItems = [
//         { label: "Home", path: "/" },
//         { label: "Company Check", path: "/company-verification" }, // ✅ Linked
//         { label: "Header Analyzer" },
//         { label: "Timeline" },
//         { label: "Fake Generator" },
//         { label: "Quiz Game" },
//         { label: "Heatmap" },
//         { label: "About" },
//     ];

//     return (
//         <motion.nav
//             className="flex items-center justify-between px-8 py-4 bg-[#0A0F1E] text-white"
//             initial={{ y: -60, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.6 }}
//         >
//             {/* Logo */}
//             <div className="flex items-center space-x-2">
//                 <span className="text-xl font-bold text-blue-500">🔒 LegitCheck+</span>
//             </div>

//             {/* Links */}
//             <ul className="hidden md:flex items-center space-x-8 text-sm">
//                 {navItems.map((item, idx) => (
//                     <motion.li
//                         key={idx}
//                         whileHover={{ scale: 1.1, color: "#3B82F6" }}
//                         className="cursor-pointer"
//                     >
//                         {/* If item has a path, use Link. Else, plain text. */}
//                         {item.path ? (
//                             <Link to={item.path}>{item.label}</Link>
//                         ) : (
//                             item.label
//                         )}
//                     </motion.li>
//                 ))}
//             </ul>

//             {/* Dark Mode Toggle */}
//             <motion.button
//                 whileTap={{ rotate: 90 }}
//                 className="ml-6 p-2 rounded-full bg-gray-800 hover:bg-gray-700"
//             >
//                 🌙
//             </motion.button>
//         </motion.nav>
//     );
// }
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // 👈 Import Link for routing

export default function Navbar() {
    const navItems = [
        { label: "Home", path: "/" },
        { label: "Company Check", path: "/company-verification" }, // ✅ Linked
        { label: "Header Analyzer", path: "/header-analyzer" },    // <-- Added path here
        { label: "Timeline", path: "/timeline" },
        { label: "Fake Generator" },
        { label: "Quiz Game" },
        { label: "Heatmap" },
        { label: "About" },
    ];

    return (
        <motion.nav
            className="flex items-center justify-between px-8 py-4 bg-[#0A0F1E] text-white"
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            {/* Logo */}
            <div className="flex items-center space-x-2">
                <span className="text-xl font-bold text-blue-500">🔒 LegitCheck+</span>
            </div>

            {/* Links */}
            <ul className="hidden md:flex items-center space-x-8 text-sm">
                {navItems.map((item, idx) => (
                    <motion.li
                        key={idx}
                        whileHover={{ scale: 1.1, color: "#3B82F6" }}
                        className="cursor-pointer"
                    >
                        {/* If item has a path, use Link. Else, plain text. */}
                        {item.path ? (
                            <Link to={item.path}>{item.label}</Link>
                        ) : (
                            item.label
                        )}
                    </motion.li>
                ))}
            </ul>

            {/* Dark Mode Toggle */}
            <motion.button
                whileTap={{ rotate: 90 }}
                className="ml-6 p-2 rounded-full bg-gray-800 hover:bg-gray-700"
            >
                🌙
            </motion.button>
        </motion.nav>
    );
}
