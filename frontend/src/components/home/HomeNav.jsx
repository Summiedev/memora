import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import PwaControls from "../PwaControls";

const navItems = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#inside", label: "Inside Memora" },
  { href: "#shared", label: "Share a memory" },
];

const HomeNav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="home-nav"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          event.currentTarget.querySelector(".home-nav__menu")?.focus();
          closeMenu();
        }
      }}
    >
      <a className="home-nav__brand" href="/" aria-label="Memora home">
        <img src="/memora-icon.svg" alt="" aria-hidden="true" />
        <span>Memora</span>
      </a>

      <nav className="home-nav__links" aria-label="Landing page">
        {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>

      <div className="home-nav__actions">
        <PwaControls />
        <a className="home-nav__signin" href="/login">Sign in</a>
        <a className="button button--primary home-nav__join" href="/register">Create account</a>
        <button
          type="button"
          className="home-nav__menu"
          aria-expanded={menuOpen}
          aria-controls="home-mobile-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="home-mobile-navigation"
            className="home-nav__mobile"
            aria-label="Landing page mobile"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -7, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.99 }}
            transition={{ duration: shouldReduceMotion ? 0.08 : 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {navItems.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
            <a href="/login" onClick={closeMenu}>Sign in</a>
            <a className="button button--primary" href="/register" onClick={closeMenu}>Create account</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default HomeNav;
