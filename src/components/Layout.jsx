import Navbar from "./Navbar";
import Footer from "./Footer"; // ✅ import footer
import { Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <div className="min-h-screen bg-[#0A0F1E] text-white flex flex-col justify-between">
            <Navbar />
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer /> {/* ✅ Footer appears on all pages */}
        </div>
    );
}
