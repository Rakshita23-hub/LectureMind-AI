import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../hooks/useAuth";

import {
  LayoutDashboard,
  MessageSquarePlus,
  Video,
  FileText,
  HelpCircle,
  User,
  Settings,
  LogOut,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  UploadCloud,
} from "lucide-react";

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "New Chat", path: "/upload", icon: MessageSquarePlus, highlight: true },
    { label: "My Lectures", path: "/lectures", icon: Video },
    { label: "Study Notes", path: "/notes", icon: FileText },
    { label: "Quizzes", path: "/quizzes", icon: HelpCircle },
  ];

  const secondaryNavItems = [
    { label: "Profile", path: "/profile", icon: User },
    { label: "Settings", path: "/settings", icon: Settings },
  ];

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-slate-900 dark:bg-slate-950 text-slate-300 border-r border-slate-800/80 p-4 transition-all duration-300">
      {/* Top Header & Logo */}
      <div>
        <div className="flex items-center justify-between pb-6 border-b border-slate-800/80 mb-6">
          <NavLink to="/dashboard" className="flex items-center gap-3 group overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-600/30 group-hover:scale-105 transition shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="whitespace-nowrap"
              >
                <span className="text-lg font-bold text-white tracking-tight">LectureMind <span className="text-purple-400">AI</span></span>
                <p className="text-[10px] text-slate-400 font-medium">Series A Workspace</p>
              </motion.div>
            )}
          </NavLink>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white items-center justify-center transition"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Upload Action Button */}
        {!collapsed && (
          <NavLink
            to="/upload"
            className="w-full mb-6 py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold shadow-md shadow-purple-600/25 flex items-center justify-center gap-2 transition text-sm group"
          >
            <UploadCloud size={18} className="group-hover:scale-110 transition" />
            <span>Upload Lecture</span>
          </NavLink>
        )}

        {/* Navigation Group 1 */}
        <div className="space-y-1">
          <p className={`text-[11px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-2 ${collapsed ? "hidden" : "block"}`}>
            Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition ${
                    isActive
                      ? "bg-purple-600 text-white shadow-lg shadow-purple-600/25 font-semibold"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                  }`
                }
                title={collapsed ? item.label : ""}
              >
                <Icon size={20} className="shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </div>

        {/* Navigation Group 2: Account */}
        <div className="mt-8 space-y-1">
          <p className={`text-[11px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-2 ${collapsed ? "hidden" : "block"}`}>
            Preferences
          </p>
          {secondaryNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition ${
                    isActive
                      ? "bg-purple-600 text-white shadow-lg shadow-purple-600/25 font-semibold"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                  }`
                }
                title={collapsed ? item.label : ""}
              >
                <Icon size={20} className="shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* Bottom Logout Action */}
      <div className="pt-4 border-t border-slate-800/80">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition"
          title={collapsed ? "Logout" : ""}
        >
          <LogOut size={20} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:block h-screen sticky top-0 z-30 transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="md:hidden fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40"
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`md:hidden fixed top-0 left-0 bottom-0 z-50 w-64 transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
