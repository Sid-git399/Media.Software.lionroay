"use client";

import { motion } from "framer-motion";
import { Shield, Wrench, GraduationCap, BookOpen, CheckCircle2 } from "lucide-react";
import { Section, SectionHeader } from "@/components/section";
import { features } from "@/lib/data";

const iconMap = {
  Shield: Shield,
  Wrench: Wrench,
  GraduationCap: GraduationCap,
  BookOpen: BookOpen,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function FeaturesSection() {
  return (
    <Section className="bg-muted/30">
      <SectionHeader
        badge="Pourquoi Nous Choisir"
        title="Des Avantages Exclusifs pour Votre Réussite"
        description="Lion Royal vous accompagne à chaque étape avec des services premium qui garantissent votre succès."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {features.map((feature, index) => {
          const Icon = iconMap[feature.icon as keyof typeof iconMap];

          return (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border/50"
            >
              {/* Icon */}
              <div className="relative mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <motion.div
                  className="absolute inset-0 w-14 h-14 rounded-xl bg-primary/20 blur-xl"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Additional Benefits */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-16 glass rounded-2xl p-8 md:p-12"
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
              Un Partenaire de Confiance
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Avec plus de 15 ans d'expérience dans le secteur des machines industrielles, 
              Lion Royal s'est établi comme la référence en Algérie pour les équipements 
              de production de qualité premium.
            </p>
            
            <ul className="space-y-3">
              {[
                "Livraison rapide dans les 48 wilayas",
                "Installation et mise en service incluses",
                "Support technique disponible 6j/7",
                "Pièces de rechange garanties",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-3 text-foreground"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "15+", label: "Années d'Expérience" },
              { value: "500+", label: "Machines Vendues" },
              { value: "98%", label: "Satisfaction Client" },
              { value: "24h", label: "Support Réactif" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="bg-background rounded-xl p-6 text-center shadow-md"
              >
                <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
