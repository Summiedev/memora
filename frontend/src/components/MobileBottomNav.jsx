import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Archive, Users, BookOpen } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Home",     icon: Home },
  { href: "/capsules",  label: "Capsules", icon: Archive },
  { href: "/friends",   label: "Friends",  icon: Users },
  { href: "/memories",  label: "Memories", icon: BookOpen },
];

export default function MobileBottomNav() {
  const { pathname: current } = useLocation();
  const shouldReduceMotion = useReducedMotion();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
      style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(139,92,246,0.12)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = current === href;
          return (
            <Link key={href} to={href}
              aria-current={isActive ? "page" : undefined}
              className="relative flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-2xl motion-safe:active:scale-90"
              style={{ position: 'relative' }}>
              {isActive && <motion.span layoutId="mobile-nav-active" aria-hidden="true"
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-500/10 to-violet-500/10"
                transition={shouldReduceMotion ? { duration: 0.01 } : { type: 'spring', stiffness: 420, damping: 34 }} />}
              <div className={`relative z-10 w-6 h-6 flex items-center justify-center motion-safe:transition-transform motion-safe:duration-150 ${isActive ? 'motion-safe:scale-110' : ''}`}>
                <Icon size={20} className={isActive ? 'text-purple-600' : 'text-gray-400'} strokeWidth={isActive ? 2.5 : 1.8} />
              </div>
              <span className={`relative z-10 text-[10px] font-bold transition-all ${isActive ? 'text-purple-600' : 'text-gray-400'}`}>
                {label}
              </span>
              {isActive && (
                <div className="relative z-10 w-1 h-1 rounded-full bg-purple-500 mt-0.5" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
