import { useState } from "react";
import {
    Menu,
    X,
    Home,
    Users,
    Settings,
    LogOut
} from "lucide-react";

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="flex">
            {/* Sidebar */}
            <aside
                className={`h-screen bg-gray-900 text-white transition-all duration-300 
        ${isOpen ? "w-64" : "w-20"} flex flex-col`}
            >
                {/* Top Section */}
                <div className="flex items-center justify-between p-4">
                    <span className={`text-lg font-bold ${!isOpen && "hidden"}`}>
                        7ckingMad
                    </span>
                    <button onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Menu */}
                <nav className="flex-1 px-2 space-y-2">
                    <SidebarItem icon={<Home size={20} />} label="Dashboard" isOpen={isOpen} />
                    <SidebarItem icon={<Users size={20} />} label="Users" isOpen={isOpen} />
                    <SidebarItem icon={<Settings size={20} />} label="Settings" isOpen={isOpen} />
                </nav>

                {/* Bottom */}
                <div className="p-4">
                    <SidebarItem icon={<LogOut size={20} />} label="Logout" isOpen={isOpen} />
                </div>
            </aside>
        </div>
    );
}

/* Reusable Item */
function SidebarItem({ icon, label, isOpen }) {
    return (
        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 cursor-pointer transition">
            {icon}
            <span className={`${!isOpen && "hidden"}`}>{label}</span>
        </div>
    );
}