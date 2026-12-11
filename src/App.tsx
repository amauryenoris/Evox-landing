import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import WhyChooseUs from './components/WhyChooseUs';
import HowItWorks from './components/HowItWorks';
import CTASection from './components/CTASection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import PrivacyPolicy from './components/PrivacyPolicy';
import { privacyContent } from './i18n/privacy';
import { useLanguage } from './i18n/useLanguage';

const SITE_URL = 'https://evoxautomation.cloud';
const PRIVACY_PATH = '/privacy';

const isPrivacyPage = window.location.pathname.replace(/\/+$/, '') === PRIVACY_PATH;

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const scrollToContact = () => scrollToSection('contact');
const scrollToCaseStudies = () => scrollToSection('case-studies');
const goToHomeSection = (sectionId: string) => window.location.assign(`/#${sectionId}`);

function App() {
  const { language, t } = useLanguage();
  const title = isPrivacyPage ? privacyContent[language].pageTitle : t.meta.title;

  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', `${SITE_URL}${isPrivacyPage ? PRIVACY_PATH : '/'}`);
  }, [title, t]);

  // The browser looks for the #section before React has rendered it.
  useEffect(() => {
    if (window.location.hash) {
      scrollToSection(window.location.hash.slice(1));
    }
  }, []);

  if (isPrivacyPage) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Header linkBase="/" />
        <PrivacyPolicy />
        <Footer onNavigate={goToHomeSection} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero onCTAClick={scrollToContact} onStoriesClick={scrollToCaseStudies} />
      <Services />
      <CaseStudies />
      <WhyChooseUs />
      <HowItWorks />
      <CTASection onBookClick={scrollToContact} onMessageClick={scrollToContact} />
      <ContactForm />
      <Footer onNavigate={scrollToSection} />
      <FloatingCTA onClick={scrollToContact} />
    </div>
  );
}

export default App;
