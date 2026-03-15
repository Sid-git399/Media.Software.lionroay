"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook,
  ExternalLink,
  ArrowRight
} from "lucide-react";
import { companyInfo, navigationItems } from "@/lib/data";
import { Button } from "@/components/ui/button";

const footerLinks = {
  machines: [
    { label: "Machines à Glaces", href: "/machines?category=glaces" },
    { label: "Pâtisserie", href: "/machines?category=patisserie" },
    { label: "Confiserie", href: "/machines?category=confiserie" },
    { label: "Boissons", href: "/machines?category=boissons" },
  ],
  services: [
    { label: "Formation", href: "/formation" },
    { label: "Service Après-Vente", href: "/sav" },
    { label: "Vente au Détail", href: "/vente-detail" },
    { label: "Vente en Gros", href: "/vente-gros" },
  ],
  resources: [
    { label: "Recettes", href: "/recettes" },
    { label: "Tutoriels Vidéo", href: "/tutoriels" },
    { label: "FAQ", href: "/faq" },
    { label: "Espace Client", href: "/espace-client" },
  ],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function Footer() {
  return (
    <footer className="relative bg-secondary text-secondary-foreground overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-3xl translate-y-1/2" />

      {/* Newsletter Section */}
      <div className="relative border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <div className="text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-2">
                Restez Informé
              </h3>
              <p className="text-secondary-foreground/70 max-w-md">
                Recevez nos dernières offres, nouveautés et conseils professionnels directement dans votre boîte mail.
              </p>
            </div>

            <form className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-secondary-foreground placeholder:text-secondary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 whitespace-nowrap">
                S'inscrire
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8"
        >
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/310749385_1783329305360090_4067890707739949693_n-SGVn0DVTShMs5Kqu1SXPCFMQe5h5KF.jpg"
                  alt="Lion Royal Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="block text-xl font-serif font-bold">Lion Royal</span>
                <span className="block text-xs text-secondary-foreground/60 tracking-wider uppercase">
                  Excellence Industrielle
                </span>
              </div>
            </Link>

            <p className="text-secondary-foreground/70 mb-6 max-w-sm leading-relaxed">
              {companyInfo.description}
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <Link
                href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-secondary-foreground/80 hover:text-primary transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="font-medium">{companyInfo.phone}</span>
              </Link>

              <Link
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-3 text-secondary-foreground/80 hover:text-primary transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span>{companyInfo.email}</span>
              </Link>

              <div className="flex items-center gap-3 text-secondary-foreground/80">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>{companyInfo.location}</span>
              </div>

              <div className="flex items-center gap-3 text-secondary-foreground/80">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-sm">
                  <p>Lun-Ven: {companyInfo.workingHours.weekdays}</p>
                  <p>Sam: {companyInfo.workingHours.saturday}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Machines Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6">Machines</h4>
            <ul className="space-y-3">
              {footerLinks.machines.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6">Ressources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold mb-4 text-secondary-foreground/60 uppercase tracking-wider">
                Suivez-nous
              </h4>
              <div className="flex items-center gap-3">
                <Link
                  href={companyInfo.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-primary/20 flex items-center justify-center transition-colors group"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 group-hover:text-primary transition-colors" />
                </Link>
                <Link
                  href={companyInfo.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-primary/20 flex items-center justify-center transition-colors group"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 group-hover:text-primary transition-colors" />
                </Link>
                <Link
                  href={companyInfo.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-primary/20 flex items-center justify-center transition-colors group"
                  aria-label="TikTok"
                >
                  <ExternalLink className="w-5 h-5 group-hover:text-primary transition-colors" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary-foreground/60">
            <p>&copy; {new Date().getFullYear()} Lion Royal. Tous droits réservés.</p>
            <p>
              Conçu par{" "}
              <Link
                href="https://media.software"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                Media.Software
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
