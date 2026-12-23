import { Navbar } from "@/components/redfoxx/Navbar";
import { Hero } from "@/components/redfoxx/Hero";
import { ClientMarquee } from "@/components/redfoxx/ClientMarquee";
import { LogoMarquee } from "@/components/redfoxx/LogoMarquee";
import { Problem } from "@/components/redfoxx/Problem";
import { HowItWorks } from "@/components/redfoxx/HowItWorks";
import { Services } from "@/components/redfoxx/Services";
import { System } from "@/components/redfoxx/System";
import { WhyRedfoxx } from "@/components/redfoxx/WhyRedfoxx";
import { InboundSmall } from "@/components/redfoxx/HomeSections";
import { CTA, Footer } from "@/components/redfoxx/CTA";
import { Seo } from "@/seo/Seo";
import { useLang } from "@/i18n/LanguageContext";

/**
 * Home page = the outbound page (owner's decision, Dec 2026), with inbound as a small
 * block near the end. The old /outbound URLs redirect here (see public/.htaccess).
 */
const Index = () => {
  const { lang } = useLang();
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Seo page="home" lang={lang} />
      <Navbar />
      <Hero />
      <ClientMarquee />
      <Problem />
      <HowItWorks />
      <Services />
      <LogoMarquee />
      <System />
      <WhyRedfoxx />
      <InboundSmall />
      <CTA />
      <Footer />
    </main>
  );
};

export default Index;
