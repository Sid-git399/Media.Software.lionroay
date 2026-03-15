"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Clock, ChefHat, ArrowRight, Play, Download } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { AnimatedBackground } from "@/components/animated-background";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { recipes } from "@/lib/data";
import { cn } from "@/lib/utils";

const difficultyColors = {
  Facile: "bg-green-500/10 text-green-700",
  Moyen: "bg-amber-500/10 text-amber-700",
  Avancé: "bg-red-500/10 text-red-700",
};

export default function RecipesPage() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />

      {/* Page Header */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-muted/50 to-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full">
              Ressources Exclusives
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground">
              Nos Recettes
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez nos recettes professionnelles, créées spécialement pour tirer 
              le meilleur de vos machines Lion Royal.
            </p>
          </motion.div>
        </div>
      </section>

      <Section className="pt-8">
        {/* Featured Recipe */}
        {recipes[0] && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center bg-card rounded-3xl overflow-hidden shadow-xl border border-border/50">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full">
                <Image
                  src={recipes[0].image}
                  alt={recipes[0].title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                    Recette Vedette
                  </span>
                  <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
                    <Play className="w-5 h-5 text-white ml-1" />
                  </button>
                </div>
              </div>

              <div className="p-8 lg:p-12">
                <span className="text-sm text-primary font-medium">
                  {recipes[0].machineName}
                </span>
                <h2 className="mt-2 text-2xl md:text-3xl font-serif font-bold text-foreground">
                  {recipes[0].title}
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {recipes[0].description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {recipes[0].duration}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "px-3 py-1 text-xs font-medium rounded-full",
                      difficultyColors[recipes[0].difficulty]
                    )}
                  >
                    {recipes[0].difficulty}
                  </span>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Button
                    asChild
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg"
                  >
                    <Link href={`/recettes/${recipes[0].slug}`}>
                      Voir la Recette
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                  <Button variant="outline" className="font-medium">
                    <Download className="w-4 h-4 mr-2" />
                    Télécharger PDF
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* All Recipes Grid */}
        <SectionHeader
          title="Toutes les Recettes"
          description="Explorez notre collection complète de recettes professionnelles."
          align="left"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((recipe, index) => (
            <motion.article
              key={recipe.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-border/50"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Play Button on Hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Play className="w-6 h-6 text-white ml-1" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-primary font-medium">
                    {recipe.machineName}
                  </span>
                  <span
                    className={cn(
                      "px-2 py-0.5 text-xs font-medium rounded-full",
                      difficultyColors[recipe.difficulty]
                    )}
                  >
                    {recipe.difficulty}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  <Link href={`/recettes/${recipe.slug}`}>{recipe.title}</Link>
                </h3>

                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {recipe.description}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{recipe.duration}</span>
                  </div>

                  <Link
                    href={`/recettes/${recipe.slug}`}
                    className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
                  >
                    Voir
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 glass rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <ChefHat className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
                Conseils de Pro
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Nos experts partagent leurs secrets pour réussir à tous les coups. 
                Découvrez les techniques professionnelles qui font la différence.
              </p>
              <ul className="space-y-3">
                {[
                  "Utilisez toujours des ingrédients frais de qualité",
                  "Respectez les temps de repos et de maturation",
                  "Nettoyez régulièrement vos machines pour des performances optimales",
                  "N'hésitez pas à expérimenter avec les saveurs",
                ].map((tip, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-primary">
                        {index + 1}
                      </span>
                    </div>
                    <span className="text-foreground">{tip}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "50+", label: "Recettes" },
                { value: "HD", label: "Vidéos" },
                { value: "PDF", label: "Guides" },
                { value: "24/7", label: "Accès" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="bg-background rounded-xl p-6 text-center shadow-md"
                >
                  <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </Section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
