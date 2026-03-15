"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigationItems, companyInfo } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const dropdownItems = {
    Machines: [
      { label: "Toutes les Machines", href: "/machines" },
      { label: "Machines à Glaces", href: "/machines?category=glaces" },
      { label: "Pâtisserie", href: "/machines?category=patisserie" },
      { label: "Confiserie", href: "/machines?category=confiserie" },
    ],
    Services: [
      { label: "Formation", href: "/formation" },
      { label: "Service Après-Vente", href: "/sav" },
      { label: "Vente en Gros", href: "/vente-gros" },
    ],
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "glass shadow-lg shadow-black/5 border-b border-white/20"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="relative w-12 h-12 overflow-hidden rounded-xl shadow-lg"
              >
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/310749385_1783329305360090_4067890707739949693_n-SGVn0DVTShMs5Kqu1SXPCFMQe5h5KF.jpg"
                  alt="Lion Royal Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
              <div className="hidden sm:block">
                <span className="block text-lg font-serif font-bold text-foreground">
                  Lion Royal
                </span>
                <span className="block text-xs text-muted-foreground tracking-wider uppercase">
                  Excellence Industrielle
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigationItems.map((item) => {
                const hasDropdown = dropdownItems[item.label as keyof typeof dropdownItems];
                
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                        "text-foreground/80 hover:text-foreground hover:bg-primary/5"
                      )}
                    >
                      {item.label}
                      {hasDropdown && (
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-300",
                            activeDropdown === item.label && "rotate-180"
                          )}
                        />
                      )}
                    </Link>

                    {/* Dropdown */}
                    <AnimatePresence>
                      {hasDropdown && activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-56 py-2 glass rounded-xl shadow-xl border border-white/20"
                        >
                          {hasDropdown.map((dropItem) => (
                            <Link
                              key={dropItem.href}
                              href={dropItem.href}
                              className="block px-4 py-2.5 text-sm text-foreground/80 hover:text-foreground hover:bg-primary/5 transition-colors"
                            >
                              {dropItem.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                {companyInfo.phone}
              </Link>
              
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
              >
                <Link href="/contact">Demander un Devis</Link>
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-primary/5 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </motion.button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
            />
            
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-[300px] bg-background/98 backdrop-blur-xl border-l border-border z-50 lg:hidden"
            >
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/310749385_1783329305360090_4067890707739949693_n-SGVn0DVTShMs5Kqu1SXPCFMQe5h5KF.jpg"
                        alt="Lion Royal Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="font-serif font-bold text-foreground">Lion Royal</span>
                  </Link>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Nav Items */}
                <div className="flex-1 overflow-y-auto py-6 px-4">
                  <div className="space-y-1">
                    {navigationItems.map((item, index) => (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="block px-4 py-3 text-base font-medium text-foreground/80 hover:text-foreground hover:bg-primary/5 rounded-lg transition-colors"
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 pt-8 border-t border-border">
                    <p className="px-4 text-xs uppercase tracking-wider text-muted-foreground mb-4">
                      Vente
                    </p>
                    <Link
                      href="/vente-detail"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 text-base font-medium text-foreground/80 hover:text-foreground hover:bg-primary/5 rounded-lg transition-colors"
                    >
                      Vente au Détail
                    </Link>
                    <Link
                      href="/vente-gros"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 text-base font-medium text-foreground/80 hover:text-foreground hover:bg-primary/5 rounded-lg transition-colors"
                    >
                      Vente en Gros
                    </Link>
                  </div>
                </div>

                {/* Mobile Footer */}
                <div className="p-6 border-t border-border space-y-3">
                  <Link
                    href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-medium text-foreground bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {companyInfo.phone}
                  </Link>
                  
                  <Button
                    asChild
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-lg"
                  >
                    <Link href="/contact" onClick={() => setIsOpen(false)}>
                      Demander un Devis
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
