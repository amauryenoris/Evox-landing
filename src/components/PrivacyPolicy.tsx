import { privacyContent } from '../i18n/privacy';
import { useLanguage } from '../i18n/useLanguage';

export default function PrivacyPolicy() {
  const { language } = useLanguage();
  const content = privacyContent[language];

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24">
      <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">{content.title}</h1>
      <p className="text-sm text-gray-500 mb-8">{content.updated}</p>
      <p className="text-gray-300 leading-relaxed">{content.intro}</p>

      {content.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-2xl font-bold text-white mb-3">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-gray-400 leading-relaxed">
              {paragraph}
            </p>
          ))}
          {section.items && (
            <ul className="list-disc pl-6 mt-3 space-y-1 text-gray-400">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <a href="/" className="inline-block mt-12 text-[#1DAA6C] hover:text-[#168B57] font-semibold">
        ← {content.back}
      </a>
    </main>
  );
}
