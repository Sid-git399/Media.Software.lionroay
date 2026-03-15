"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  GraduationCap,
  PlayCircle,
  FileText,
  Users,
  Clock,
  CheckCircle2,
  ArrowRight,
  Video,
  BookOpen,
  Award,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { AnimatedBackground } from "@/components/animated-background";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";

const trainingPrograms = [
  {
    icon: GraduationCap,
    title: "Formation Initiale",
    description: "Formation complète à l'utilisation de votre machine, incluse avec chaque achat.",
    duration: "4-6 heures",
    features: [
      "Prise en main complète",
      "Réglages et paramétrage",
      "Maintenance quotidienne",
      "Conseils de production",
    ],
    included: true,
  },
  {
    icon: Video,
    title: "Tutoriels Vidéo",
    description: "Bibliothèque de vidéos HD accessibles 24/7 pour revoir les techniques.",
    duration: "50+ vidéos",
    features: [
      "Vidéos haute qualité",
      "Techniques avancées",
      "Résolution de problèmes",
      "Mises à jour régulières",
    ],
    included: true,
  },
  {
    icon: Users,
    title: "Formation Avancée",
    description: "Sessions personnalisées pour optimiser votre production et former votre équipe.",
    duration: "Sur demande",
    features: [
      "Techniques professionnelles",
      "Optimisation de production",
      "Formation d'équipe",
      "Certifications",
    ],
    included: false,
  },
];

const timeline = [
  {
    step: 1,
    title: "Commande & Installation",
    description: "Votre machine est livrée et installée par nos techniciens.",
  },
  {
    step: 2,
    title: "Formation sur Site",
    description: "Un formateur vous accompagne pour la prise en main complète.",
  },
  {
    step: 3,
    title: "Accès aux Ressources",
    description: "Recevez vos identifiants pour accéder aux tutoriels vidéo.",
  },
  {
    step: 4,
    title: "Support Continu",
    description: "Notre équipe reste disponible pour toutes vos questions.",
  },
];

export default function FormationPage() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />

      {/* Page Header */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full">
              Accompagnement Premium
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground">
              Formation & Support
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Nous vous accompagnons à chaque étape pour garantir votre réussite 
              avec nos machines professionnelles.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Training Programs */}
      <Section>
        <SectionHeader
          badge="Nos Programmes"
          title="Une Formation Complète"
          description="Choisissez le niveau de formation qui correspond à vos besoins."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {trainingPrograms.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-border/50"
            >
              {program.included && (
                <span className="absolute -top-3 right-6 px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                  Inclus
                </span>
              )}

              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <program.icon className="w-7 h-7 text-primary" />
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-2">
                {program.title}
              </h3>
              <p className="text-muted-foreground mb-4">{program.description}</p>

              <div className="flex items-center gap-2 mb-6 text-sm">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-foreground font-medium">{program.duration}</span>
              </div>

              <ul className="space-y-3">
                {program.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {!program.included && (
                <Button
                  asChild
                  className="w-full mt-6 bg-primary hover:bg-primary/90"
                >
                  <Link href="/contact">Demander un Devis</Link>
                </Button>
              )}
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section className="bg-muted/30">
        <SectionHeader
          badge="Processus"
          title="Comment Ça Fonctionne"
          description="Un parcours structuré pour une prise en main rapide et efficace."
        />

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative flex gap-8 mb-12 last:mb-0"
              >
                {/* Step Number */}
                <div className="relative z-10 w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold shadow-lg flex-shrink-0">
                  {item.step}
                </div>

                {/* Content */}
                <div className="flex-1 pt-3">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Video Tutorials Preview */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full">
              Tutoriels Vidéo
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Apprenez à Votre Rythme
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Notre bibliothèque de tutoriels vidéo HD vous permet de revoir 
              les techniques à tout moment. Parfait pour former de nouveaux 
              employés ou approfondir vos connaissances.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Plus de 50 vidéos professionnelles",
                "Nouvelles vidéos ajoutées chaque mois",
                "Accessibles 24/7 sur tous vos appareils",
                "Sous-titres et guide écrit inclus",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <PlayCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>

            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg"
            >
              <Link href="/tutoriels">
                Voir les Tutoriels
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: Video, label: "50+", sublabel: "Vidéos HD" },
              { icon: BookOpen, label: "20+", sublabel: "Guides PDF" },
              { icon: Award, label: "100%", sublabel: "Satisfaction" },
              { icon: Users, label: "500+", sublabel: "Formés" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="bg-card rounded-2xl p-6 text-center shadow-lg border border-border/50"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-bold gradient-text">{stat.label}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.sublabel}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-secondary text-secondary-foreground">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Prêt à Maîtriser Votre Machine?
          </h2>
          <p className="text-secondary-foreground/80 mb-8 text-lg">
            Commandez votre machine aujourd'hui et bénéficiez d'une formation 
            complète incluse, plus l'accès à tous nos tutoriels vidéo.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white hover:bg-white/90 text-secondary font-semibold px-8 shadow-lg"
            >
              <Link href="/machines">
                Voir les Machines
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 font-semibold px-8"
            >
              <Link href="/contact">Nous Contacter</Link>
            </Button>
          </div>
        </motion.div>
      </Section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
