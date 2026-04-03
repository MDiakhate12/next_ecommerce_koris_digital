import CountdownBar from '@/components/layout/CountdownBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import Toast from '@/components/Toast';
import Popup from '@/components/Popup';
import Hero from '@/components/sections/Hero';
import Empathy from '@/components/sections/Empathy';
import Offer from '@/components/sections/Offer';
import Timeline from '@/components/sections/Timeline';
import Results from '@/components/sections/Results';
import Conditions from '@/components/sections/Conditions';
import Selection from '@/components/sections/Selection';
import BonusScarcity from '@/components/sections/BonusScarcity';
import ContactForm from '@/components/sections/ContactForm';
import FinalCTA from '@/components/sections/FinalCTA';
import Divider from '@/components/ui/Divider';

export default function Home() {
  return (
    <>
      <CountdownBar />
      <Navbar />
      <Toast />
      <Popup />
      <main>
        <Hero />
        <Divider />
        <Empathy />
        <Divider />
        <Offer />
        <Divider />
        <Timeline />
        <Divider />
        <Results />
        <Divider />
        <Conditions />
        <Divider />
        <Selection />
        <Divider />
        <BonusScarcity />
        <Divider />
        <ContactForm />
        <Divider />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
