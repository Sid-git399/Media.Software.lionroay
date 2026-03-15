"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShoppingCart,
  FileText,
  Check,
  Truck,
  Shield,
  GraduationCap,
  Phone,
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { AnimatedBackground } from "@/components/animated-background";
import { ProductCard } from "@/components/product-card";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { machines, companyInfo } from "@/lib/data";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function MachineDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const machine = machines.find((m) => m.slug === slug);

  if (!machine) {
    notFound();
  }

  const relatedMachines = machines
    .filter((m) => m.category === machine.category && m.id !== machine.id)
    .slice(0, 3);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-DZ", {
      style: "currency",
      currency: "DZD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const whatsappNumber = companyInfo.phone.replace(/\s/g, "").replace(/^0/, "213");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Bonjour Lion Royal, je suis intéressé par la machine: ${machine.name}`
  )}`;

  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />

      {/* Breadcrumb */}
      <section className="pt-24 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Accueil
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/machines" className="hover:text-primary transition-colors">
              Machines
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium truncate max-w-[200px]">
              {machine.name}
            </span>
          </motion.nav>
        </div>
      </section>

      {/* Product Detail */}
      <Section className="pt-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted shadow-xl">
              <Image
                src={machine.image}
                alt={machine.name}
                fill
                className="object-cover"
                priority
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {machine.isNew && (
                  <span className="px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                    Nouveau
                  </span>
                )}
                {machine.isBestSeller && (
                  <span className="px-3 py-1 text-xs font-semibold bg-secondary text-secondary-foreground rounded-full">
                    Best-seller
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {machine.gallery.length > 1 && (
              <div className="flex gap-4 mt-4 overflow-x-auto pb-2">
                {machine.gallery.map((img, index) => (
                  <button
                    key={index}
                    className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0 ring-2 ring-primary ring-offset-2"
                  >
                    <Image
                      src={img}
                      alt={`${machine.name} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Category */}
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              {machine.category}
            </span>

            {/* Name */}
            <h1 className="mt-2 text-3xl md:text-4xl font-serif font-bold text-foreground">
              {machine.name}
            </h1>

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-4">
              <span className="text-4xl font-bold gradient-text">
                {formatPrice(machine.price)}
              </span>
              <span className="text-sm text-muted-foreground">TTC</span>
            </div>

            {/* Description */}
            <p className="mt-6 text-muted-foreground leading-relaxed">
              {machine.description}
            </p>

            {/* Specs */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-muted/50">
                <p className="text-sm text-muted-foreground">Capacité</p>
                <p className="mt-1 font-semibold text-foreground">
                  {machine.capacity}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-muted/50">
                <p className="text-sm text-muted-foreground">Garantie</p>
                <p className="mt-1 font-semibold text-foreground">
                  {machine.warranty}
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="mt-8">
              <h3 className="font-semibold text-foreground mb-4">
                Caractéristiques
              </h3>
              <ul className="space-y-3">
                {machine.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 shadow-lg shadow-primary/20"
              >
                <Link href={`/contact?machine=${machine.slug}`}>
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Commander Maintenant
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="flex-1 border-primary/30 hover:border-primary hover:bg-primary/5 font-semibold py-6"
              >
                <Link href={`/contact?machine=${machine.slug}&type=devis`}>
                  <FileText className="w-5 h-5 mr-2" />
                  Demander un Devis
                </Link>
              </Button>
            </div>

            {/* Quick Contact */}
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
              <a
                href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{companyInfo.phone}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#25D366] hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Direct</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 pt-8 border-t border-border">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-2">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground">{machine.delivery}</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-2">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground">{machine.warranty}</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-2">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground">Formation incluse</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12"
        >
          <Link
            href="/machines"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour au catalogue
          </Link>
        </motion.div>
      </Section>

      {/* Related Products */}
      {relatedMachines.length > 0 && (
        <Section className="bg-muted/30">
          <SectionHeader
            badge="Découvrez aussi"
            title="Machines Similaires"
            description="D'autres machines de la même catégorie qui pourraient vous intéresser."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedMachines.map((machine, index) => (
              <ProductCard key={machine.id} machine={machine} index={index} />
            ))}
          </div>
        </Section>
      )}

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
