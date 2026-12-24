import React from "react";
import { LogOut, Settings } from "lucide-react";

export default function ProfileDropdown({ onLogout, onSettings }) {
  return (
    <div className="absolute top-16 right-4 z-50 w-48 overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-xl">
      <div className="p-1.5 text-gray-700">
        <button type="button" onClick={onSettings} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-violet-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400">
          <Settings size={16} className="text-violet-500" aria-hidden="true" /> Settings
        </button>
        <button type="button" onClick={onLogout} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-rose-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-400">
          <LogOut size={16} className="text-rose-500" aria-hidden="true" /> Log out
        </button>
      </div>
    </div>
  );
}
