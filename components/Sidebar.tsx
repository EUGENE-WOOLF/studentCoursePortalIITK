"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Folder, 
  ClipboardList, 
  FileText, 
  Rocket, 
  UserCircle, 
  Settings 
} from "lucide-react";

const navItems = [
  {
    title: "Project 1",
    items: [
      { name: "Project 1 Overview", href: "/project-1/overview", icon: Folder },
      { name: "Project 1 Assignments", href: "/project-1/assignments", icon: ClipboardList },
      { name: "Project 1 Resources", href: "/project-1/resources", icon: FileText },
    ],
  },
  {
    title: "Project 2",
    items: [
      { name: "Project 2 Overview", href: "/project-2/overview", icon: Folder },
      { name: "Project 2 Assignments", href: "/project-2/assignments", icon: ClipboardList },
      { name: "Project 2 Resources", href: "/project-2/resources", icon: FileText },
    ],
  },
  {
    title: "General",
    items: [
      { name: "Deliverables", href: "/deliverables", icon: Rocket },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 h-full flex flex-col bg-[#12111a] border-r border-zinc-800 text-zinc-300 font-sans">
      <div className="p-6">
        <h1 className="text-xl font-bold text-white mb-1">ACA</h1>
        <p className="text-xs text-zinc-500 font-medium tracking-wide">Summer 2026</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div>
          <Link 
            href="/dashboard" 
            className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              pathname === '/dashboard' ? 'bg-zinc-800 text-white' : 'hover:bg-zinc-800/50 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
        </div>

        {navItems.map((section) => (
          <div key={section.title}>
            <h2 className="px-3 text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wider">
              {section.title}
            </h2>
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive 
                        ? 'bg-zinc-800/80 text-white border border-zinc-700/50' 
                        : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-white'
                    }`}
                  >
                    <item.icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-zinc-500'}`} />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-zinc-800/50 space-y-1">
        <Link 
          href="/profile" 
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-white transition-colors"
        >
          <UserCircle className="w-4 h-4 text-zinc-500" />
          Student Profile
        </Link>
        <Link 
          href="/settings" 
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-white transition-colors"
        >
          <Settings className="w-4 h-4 text-zinc-500" />
          Settings
        </Link>
      </div>
    </div>
  );
}
