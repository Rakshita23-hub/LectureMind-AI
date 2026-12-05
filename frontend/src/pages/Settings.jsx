import { useState } from "react";
import { useTheme } from "../context/useTheme";
import { Moon, Sun, Monitor, Palette, Bell, Save } from "lucide-react";
import toast from "react-hot-toast";

export default function Settings() {
  const { theme, setTheme, accentColor, setAccentColor } = useTheme();

  const [notifications, setNotifications] = useState({
    email_alerts: true,
    lecture_ready: true,
    weekly_digest: false,
  });

  const colors = [
    { name: "Purple", hex: "#7C3AED" },
    { name: "Blue", hex: "#3B82F6" },
    { name: "Indigo", hex: "#6366F1" },
    { name: "Emerald", hex: "#10B981" },
    { name: "Amber", hex: "#F59E0B" },
    { name: "Rose", hex: "#F43F5E" },
  ];

  const handleSaveSettings = (e) => {
    e.preventDefault();
    toast.success("Settings saved successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Settings ⚙️
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Customize your appearance, theme mode, and workspace preferences.
        </p>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Appearance & Theme Section */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Palette size={20} className="text-purple-600 dark:text-purple-400" />
            Appearance
          </h2>

          {/* Theme Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
              Theme Mode
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div
                onClick={() => setTheme("light")}
                className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3 transition ${
                  theme === "light"
                    ? "border-purple-600 bg-purple-500/10 ring-2 ring-purple-600/30"
                    : "border-slate-200 dark:border-slate-800 hover:border-purple-500"
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                  <Sun size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Light</h4>
                  <p className="text-[11px] text-slate-500">Clean white mode</p>
                </div>
              </div>

              <div
                onClick={() => setTheme("dark")}
                className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3 transition ${
                  theme === "dark"
                    ? "border-purple-600 bg-purple-500/10 ring-2 ring-purple-600/30"
                    : "border-slate-200 dark:border-slate-800 hover:border-purple-500"
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                  <Moon size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Dark</h4>
                  <p className="text-[11px] text-slate-500">Sleek dark theme</p>
                </div>
              </div>

              <div
                onClick={() => setTheme("system")}
                className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3 transition ${
                  theme === "system"
                    ? "border-purple-600 bg-purple-500/10 ring-2 ring-purple-600/30"
                    : "border-slate-200 dark:border-slate-800 hover:border-purple-500"
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-slate-500/10 text-slate-400 flex items-center justify-center shrink-0">
                  <Monitor size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">System</h4>
                  <p className="text-[11px] text-slate-500">Match OS settings</p>
                </div>
              </div>
            </div>
          </div>

          {/* Accent Color Picker */}
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
              Accent Color
            </label>
            <div className="flex items-center gap-4 flex-wrap">
              {colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setAccentColor(c.hex)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
                    accentColor === c.hex ? "ring-4 ring-purple-600/30 scale-110" : "hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bell size={20} className="text-purple-600 dark:text-purple-400" />
            Notifications
          </h2>

          <div className="space-y-4">
            <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 cursor-pointer">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Lecture Ready Alerts</h4>
                <p className="text-xs text-slate-500">Notify when Whisper & FAISS indexing finishes</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.lecture_ready}
                onChange={(e) => setNotifications((p) => ({ ...p, lecture_ready: e.target.checked }))}
                className="w-4 h-4 text-purple-600 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 cursor-pointer">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Email Digest</h4>
                <p className="text-xs text-slate-500">Weekly AI study summary report</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.weekly_digest}
                onChange={(e) => setNotifications((p) => ({ ...p, weekly_digest: e.target.checked }))}
                className="w-4 h-4 text-purple-600 rounded cursor-pointer"
              />
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-xs shadow-md shadow-purple-600/20 transition flex items-center gap-2"
        >
          <Save size={16} />
          <span>Save Preferences</span>
        </button>
      </form>
    </div>
  );
}
