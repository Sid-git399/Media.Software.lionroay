"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/data";
import { cn } from "@/lib/utils";

interface FAQItemProps {
  faq: (typeof faqs)[0];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function FAQItem({ faq, isOpen, onToggle, index }: FAQItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "border border-border/50 rounded-xl overflow-hidden transition-all duration-300",
        isOpen ? "bg-card shadow-lg" : "bg-card/50 hover:bg-card"
      )}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
        aria-expanded={isOpen}
      >
        <div className="flex items-start gap-4">
          <span
            className={cn(
              "shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
              isOpen ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
            )}
          >
            <HelpCircle className="w-4 h-4" />
          </span>
          <span
            className={cn(
              "font-medium text-lg transition-colors",
              isOpen ? "text-primary" : "text-foreground"
            )}
          >
            {faq.question}
          </span>
        </div>
        <ChevronDown
          className={cn(
            "w-5 h-5 shrink-0 text-muted-foreground transition-transform duration-300",
            isOpen && "rotate-180 text-primary"
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 pl-18">
              <p className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </p>
              <span className="inline-block mt-4 px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                {faq.category}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Show only first 5 FAQs on homepage
  const displayedFAQs = faqs.slice(0, 5);

  return (
    <Section>
      <SectionHeader
        badge="FAQ"
        title="Questions Fréquentes"
        description="Trouvez rapidement les réponses à vos questions sur nos machines et services."
      />

      <div className="max-w-3xl mx-auto space-y-4">
        {displayedFAQs.map((faq, index) => (
          <FAQItem
            key={faq.id}
            faq={faq}
            index={index}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>

      {/* View All CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-12 text-center"
      >
        <p className="text-muted-foreground mb-4">
          Vous avez d'autres questions?
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="font-medium border-primary/30 hover:border-primary hover:bg-primary/5 transition-all"
          >
            <Link href="/faq">
              Voir Toutes les FAQ
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-lg shadow-primary/20"
          >
            <Link href="/contact">Contactez-nous</Link>
          </Button>
        </div>
      </motion.div>
    </Section>
  );
}

// Full FAQ Component for dedicated page
export function FAQFull() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(faqs.map((faq) => faq.category)))];

  const filteredFAQs =
    selectedCategory === "all"
      ? faqs
      : faqs.filter((faq) => faq.category === selectedCategory);

  return (
    <Section className="pt-32">
      <SectionHeader
        badge="FAQ"
        title="Foire Aux Questions"
        description="Tout ce que vous devez savoir sur nos machines et services."
      />

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all",
              selectedCategory === category
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
            )}
          >
            {category === "all" ? "Toutes" : category}
          </button>
        ))}
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {filteredFAQs.map((faq, index) => (
          <FAQItem
            key={faq.id}
            faq={faq}
            index={index}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>

      {/* Contact CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 glass rounded-2xl p-8 md:p-12 text-center max-w-2xl mx-auto"
      >
        <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
          Vous n'avez pas trouvé votre réponse?
        </h3>
        <p className="text-muted-foreground mb-6">
          Notre équipe est disponible pour répondre à toutes vos questions.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 shadow-lg shadow-primary/20"
        >
          <Link href="/contact">
            Contactez-nous
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </Button>
      </motion.div>
    </Section>
  );
}
