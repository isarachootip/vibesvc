import Link from "next/link";
import { 
    LayoutDashboard, 
    Briefcase, 
    Share2, 
    Send, 
    Activity, 
    History, 
    Trash2, 
    Clock, 
    Settings,
    ChevronDown
} from "lucide-react";

export default function HubLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-[260px] bg-[#0f172a] text-slate-300 flex flex-col h-full shrink-0">
                {/* Header */}
                <div className="p-4 pt-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                            C
                        </div>
                        <div>
                            <h1 className="text-white font-bold text-lg leading-tight tracking-wide">Copallyt</h1>
                            <p className="text-[10px] text-slate-500 tracking-widest font-semibold">MANAGEMENT HUB</p>
                        </div>
                    </div>

                    {/* Dropdown Mock */}
                    <button className="w-full bg-[#1e293b] hover:bg-slate-800 border border-slate-700/50 rounded-lg p-2.5 flex items-center justify-between text-sm transition-colors">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center text-[10px] text-white font-bold">
                                OD
                            </div>
                            <span className="text-white font-semibold">ODM</span>
                        </div>
                        <ChevronDown className="w-4 h-4 text-slate-500" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    <Link href="/hub" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-red-600 text-white font-medium mb-2 hover:bg-red-700 transition-colors">
                        <LayoutDashboard className="w-5 h-5" />
                        Overview
                    </Link>
                    
                    <div className="space-y-0.5 pt-2">
                        <NavItem href="#" icon={<Briefcase className="w-5 h-5" />} label="Workspaces" />
                        <NavItem href="#" icon={<Share2 className="w-5 h-5" />} label="Integrations" />
                        <NavItem href="#" icon={<Send className="w-5 h-5" />} label="AI Publisher" />
                        <NavItem href="/hub/monitor" icon={<Activity className="w-5 h-5" />} label="Post Monitor" />
                        <NavItem href="#" icon={<History className="w-5 h-5" />} label="Post History" />
                        <NavItem href="#" icon={<Trash2 className="w-5 h-5" />} label="Trash" />
                        <NavItem href="#" icon={<Clock className="w-5 h-5" />} label="Automation" />
                        <NavItem href="#" icon={<Settings className="w-5 h-5" />} label="Settings" />
                    </div>
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto bg-slate-50 p-8">
                {children}
            </main>
        </div>
    );
}

function NavItem({ icon, label, href }: { icon: React.ReactNode, label: string, href: string }) {
    return (
        <Link 
            href={href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 transition-colors font-medium text-sm"
        >
            {icon}
            {label}
        </Link>
    );
}
