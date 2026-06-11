import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import LeadForm from "@/components/LeadForm";
import LocateCenter from "@/components/LocateCenter";
import CostTable from "@/components/CostTable";
import Achievements from "@/components/Achievements";
import Doctors from "@/components/Doctors";
import Process from "@/components/Process";
import WhyIVF from "@/components/WhyIVF";
import Treatments from "@/components/Treatments";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";

export default function Page() {
  return (
    <main className="overflow-x-hidden bg-cream">
      <Header />
      <Hero />
      <TrustBar />
      <LeadForm />
      <LocateCenter />
      <CostTable />
      <Achievements />
      <Doctors />
      <Process />
      <WhyIVF />
      <Treatments />
      <FAQ />
      <Footer />
      <MobileCTA />
    </main>
  );
}
