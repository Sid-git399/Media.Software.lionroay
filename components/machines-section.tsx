"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/section";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { machines } from "@/lib/data";

export function MachinesSection() {
  // Show only featured machines (bestsellers or new)
  const featuredMachines = machines.filter(
    (m) => m.isBestSeller || m.isNew
  ).slice(0, 3);

  return (
    <Section id="machines">
      <SectionHeader
        badge="Catalogue"
        title="Nos Machines Premium"
        description="Découvrez notre sélection de machines de production haut de gamme, conçues pour maximiser votre productivité."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredMachines.map((machine, index) => (
          <ProductCard key={machine.id} machine={machine} index={index} />
        ))}
      </div>

      {/* View All CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-12 text-center"
      >
        <Button
          asChild
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 group"
        >
          <Link href="/machines">
            Voir Toutes les Machines
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </motion.div>
    </Section>
  );
}
