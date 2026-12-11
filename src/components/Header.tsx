import { useLanguage } from '../i18n/useLanguage';

interface HeaderProps {
  linkBase?: string;
}

export default function Header({ linkBase = '' }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const links = [
    { id: 'services', label: t.header.services },
    { id: 'case-studies', label: t.header.caseStudies },
    { id: 'contact', label: t.header.contact },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="logo">
            <img
              src="/assets/logo/evox_automated_solutions.svg"
              alt="EvoX Automated Solutions"
              className="logo-image"
            />
          </div>

          <div className="flex items-center gap-8">
            <nav className="hidden md:flex items-center gap-8">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`${linkBase}#${link.id}`}
                  className="text-gray-300 hover:text-[#1DAA6C] transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              aria-label={t.header.switchLanguage}
              className="px-3 py-1.5 border border-gray-700 hover:border-[#1DAA6C] rounded-lg text-sm font-semibold text-gray-500 transition-colors whitespace-nowrap"
            >
              <span className={language === 'es' ? 'text-[#1DAA6C]' : ''}>ES</span>
              {' / '}
              <span className={language === 'en' ? 'text-[#1DAA6C]' : ''}>EN</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
