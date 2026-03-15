"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, FileText, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Machine } from "@/lib/data";

interface ProductCardProps {
  machine: Machine;
  index?: number;
}

export function ProductCard({ machine, index = 0 }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-DZ", {
      style: "currency",
      currency: "DZD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-border/50"
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {machine.isNew && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full shadow-md"
          >
            <Sparkles className="w-3 h-3" />
            Nouveau
          </motion.span>
        )}
        {machine.isBestSeller && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-secondary text-secondary-foreground rounded-full shadow-md"
          >
            <TrendingUp className="w-3 h-3" />
            Best-seller
          </motion.span>
        )}
      </div>

      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={machine.image}
          alt={machine.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Quick Actions on Hover */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <Link
            href={`/machines/${machine.slug}`}
            className="block w-full py-2.5 text-center text-sm font-medium text-white bg-white/20 backdrop-blur-md rounded-lg hover:bg-white/30 transition-colors"
          >
            Voir les détails
          </Link>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category */}
        <span className="text-xs font-medium text-primary uppercase tracking-wider">
          {machine.category}
        </span>

        {/* Name */}
        <h3 className="mt-2 text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          <Link href={`/machines/${machine.slug}`}>{machine.name}</Link>
        </h3>

        {/* Short Description */}
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {machine.shortDescription}
        </p>

        {/* Price & Capacity */}
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-2xl font-bold gradient-text">
              {formatPrice(machine.price)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Capacité: {machine.capacity}
            </p>
          </div>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
            {machine.warranty}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-6 flex gap-3">
          <Button
            asChild
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-md hover:shadow-lg transition-all"
          >
            <Link href={`/machines/${machine.slug}`}>
              <ShoppingCart className="w-4 h-4 mr-2" />
              Acheter
            </Link>
          </Button>
          
          <Button
            asChild
            variant="outline"
            className="flex-1 border-primary/30 hover:border-primary hover:bg-primary/5 font-medium transition-all"
          >
            <Link href={`/contact?machine=${machine.slug}`}>
              <FileText className="w-4 h-4 mr-2" />
              Devis
            </Link>
          </Button>
        </div>
      </div>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/20 transition-colors pointer-events-none" />
    </motion.div>
  );
}

// Compact Card Variant
export function ProductCardCompact({ machine, index = 0 }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-DZ", {
      style: "currency",
      currency: "DZD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group flex gap-4 p-4 bg-card rounded-xl hover:shadow-lg transition-all border border-border/50"
    >
      <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
        <Image
          src={machine.image}
          alt={machine.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="flex-1 min-w-0">
        <span className="text-xs font-medium text-primary">{machine.category}</span>
        <h4 className="text-sm font-semibold text-foreground truncate mt-1">
          <Link href={`/machines/${machine.slug}`}>{machine.name}</Link>
        </h4>
        <p className="text-lg font-bold gradient-text mt-2">
          {formatPrice(machine.price)}
        </p>
      </div>
    </motion.div>
  );
}
