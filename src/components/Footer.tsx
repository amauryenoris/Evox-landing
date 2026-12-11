import { Mail, Phone } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <img
                src="/assets/logo/evox_automated_solutions_horizontal.svg"
                alt="EvoX Automated Solutions"
                className="h-8 w-auto"
              />
            </div>
            <p className="text-gray-400 text-sm mb-4 max-w-md">
              {t.footer.description}
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a href="tel:5616433909" className="text-gray-400 hover:text-[#1DAA6C] transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" />
                (561) 643-3909
              </a>
              <a href="mailto:admin@evoxautomation.cloud" className="text-gray-400 hover:text-[#1DAA6C] transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" />
                admin@evoxautomation.cloud
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-400 hover:text-[#1DAA6C] transition-colors text-sm"
                >
                  {t.header.services}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('case-studies')}
                  className="text-gray-400 hover:text-[#1DAA6C] transition-colors text-sm"
                >
                  {t.header.caseStudies}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-gray-400 hover:text-[#1DAA6C] transition-colors text-sm"
                >
                  {t.header.contact}
                </button>
              </li>
              <li>
                <a href="/privacy" className="text-gray-400 hover:text-[#1DAA6C] transition-colors text-sm">
                  {t.footer.privacy}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.location}</h3>
            <p className="text-gray-400 text-sm">
              Miami, Florida
              <br />
              {t.footer.country}
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} EvoX Automated Solutions LLC. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
