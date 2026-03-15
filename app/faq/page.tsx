import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { AnimatedBackground } from "@/components/animated-background";
import { FAQFull } from "@/components/faq-section";

export default function FAQPage() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <FAQFull />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
