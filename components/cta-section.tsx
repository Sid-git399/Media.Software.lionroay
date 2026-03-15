"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { companyInfo } from "@/lib/data";

export function CTASection() {
  const whatsappNumber = companyInfo.phone.replace(/\s/g, "").replace(/^0/, "213");
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary" />
      
      {/* Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 rounded-full bg-white/10"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-32 h-32 rounded-full bg-white/5"
        animate={{
          y: [0, 20, 0],
          x: [0, -10, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold uppercase tracking-wider text-white/90 bg-white/20 rounded-full"
            >
              Passez à l'Action
            </motion.span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight text-balance">
              Prêt à Équiper Votre Entreprise?
            </h2>

            <p className="mt-6 text-lg text-white/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Contactez-nous dès aujourd'hui pour découvrir comment nos machines premium 
              peuvent transformer votre activité. Devis gratuit et conseils personnalisés.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-white hover:bg-white/90 text-primary font-semibold px-8 py-6 text-base shadow-xl hover:shadow-2xl transition-all duration-300 group"
              >
                <Link href="/contact">
                  Demander un Devis Gratuit
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-2 border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-6 text-base backdrop-blur-sm transition-all duration-300"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 w-5 h-5" />
                  WhatsApp Direct
                </a>
              </Button>
            </div>

            {/* Contact Info */}
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
              <a
                href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-white/90 hover:text-white transition-colors group"
              >
                <span className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </span>
                <div className="text-left">
                  <p className="text-xs text-white/60">Appelez-nous</p>
                  <p className="font-semibold">{companyInfo.phone}</p>
                </div>
              </a>

              <div className="hidden sm:block w-px h-12 bg-white/20" />

              <div className="text-center sm:text-left">
                <p className="text-xs text-white/60">Horaires</p>
                <p className="text-white/90">Lun-Sam: 8h - 18h</p>
              </div>
            </div>
          </motion.div>

          {/* Image/Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Glow */}
              <div className="absolute inset-0 bg-white/20 rounded-3xl blur-3xl scale-90" />
              
              {/* Card */}
              <motion.div
                whileHover={{ scale: 1.02, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/310749385_1783329305360090_4067890707739949693_n-SGVn0DVTShMs5Kqu1SXPCFMQe5h5KF.jpg"
                    alt="Lion Royal"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Floating Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white rounded-xl px-6 py-4 shadow-2xl"
                >
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">500+</p>
                      <p className="text-xs text-muted-foreground">Clients</p>
                    </div>
                    <div className="w-px h-10 bg-border" />
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">15+</p>
                      <p className="text-xs text-muted-foreground">Ans</p>
                    </div>
                    <div className="w-px h-10 bg-border" />
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">48</p>
                      <p className="text-xs text-muted-foreground">Wilayas</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
