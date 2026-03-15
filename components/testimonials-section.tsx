"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Section, SectionHeader } from "@/components/section";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <Section className="bg-secondary text-secondary-foreground overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-3xl" />

      <SectionHeader
        badge="Témoignages"
        title="Ce que Disent Nos Clients"
        description="La satisfaction de nos clients est notre plus grande fierté. Découvrez leurs expériences."
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Main Testimonial Card */}
        <div className="relative glass-dark rounded-3xl p-8 md:p-12 shadow-2xl">
          {/* Quote Icon */}
          <div className="absolute -top-6 left-8 md:left-12 w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
            <Quote className="w-6 h-6 text-primary-foreground" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="pt-4"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-lg md:text-xl lg:text-2xl leading-relaxed mb-8 text-secondary-foreground/90 font-serif italic">
                "{currentTestimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary">
                    {currentTestimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-secondary-foreground">
                    {currentTestimonial.name}
                  </p>
                  <p className="text-sm text-secondary-foreground/70">
                    {currentTestimonial.role}, {currentTestimonial.company}
                  </p>
                  <p className="text-xs text-secondary-foreground/50 mt-0.5">
                    {currentTestimonial.location}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none">
            <button
              onClick={goToPrevious}
              className="pointer-events-auto -translate-x-1/2 w-12 h-12 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors backdrop-blur-sm"
              aria-label="Témoignage précédent"
            >
              <ChevronLeft className="w-6 h-6 text-secondary-foreground" />
            </button>
            <button
              onClick={goToNext}
              className="pointer-events-auto translate-x-1/2 w-12 h-12 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors backdrop-blur-sm"
              aria-label="Témoignage suivant"
            >
              <ChevronRight className="w-6 h-6 text-secondary-foreground" />
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsAutoPlaying(false);
                setCurrentIndex(index);
              }}
              className={cn(
                "w-3 h-3 rounded-full transition-all duration-300",
                index === currentIndex
                  ? "bg-primary w-8"
                  : "bg-secondary-foreground/30 hover:bg-secondary-foreground/50"
              )}
              aria-label={`Aller au témoignage ${index + 1}`}
            />
          ))}
        </div>

        {/* Testimonial Count */}
        <div className="text-center mt-4">
          <span className="text-sm text-secondary-foreground/60">
            {currentIndex + 1} / {testimonials.length}
          </span>
        </div>
      </div>

      {/* Trust Logos */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-16 pt-12 border-t border-white/10"
      >
        <p className="text-center text-sm text-secondary-foreground/60 mb-8 uppercase tracking-wider">
          Ils nous font confiance
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {["Hôtels 5 Étoiles", "Restaurants Gastronomiques", "Pâtisseries Premium", "Événementiel"].map(
            (name, index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="px-6 py-3 rounded-lg bg-white/5 text-secondary-foreground/70 text-sm font-medium"
              >
                {name}
              </motion.div>
            )
          )}
        </div>
      </motion.div>
    </Section>
  );
}
