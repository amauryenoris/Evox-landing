import type { Language } from './translations';

interface PrivacySection {
  heading: string;
  paragraphs: string[];
  items?: string[];
}

interface PrivacyContent {
  pageTitle: string;
  title: string;
  updated: string;
  intro: string;
  sections: PrivacySection[];
  back: string;
}

export const privacyContent: Record<Language, PrivacyContent> = {
  en: {
    pageTitle: 'Privacy Policy | EvoX Automated Solutions',
    title: 'Privacy Policy',
    updated: 'Last updated: December 11, 2026',
    intro:
      'EvoX Automated Solutions LLC ("EvoX", "we") is based in Miami, Florida. This policy explains what information we collect through evoxautomation.cloud and what we do with it.',
    sections: [
      {
        heading: 'Information we collect',
        paragraphs: ['When you send us the contact form, we receive what you type into it:'],
        items: [
          'Name',
          'Email address',
          'Phone number',
          'Company name',
          'Preferred consultation time (optional)',
          'Your message',
        ],
      },
      {
        heading: 'How we use it',
        paragraphs: [
          'We use this information to answer your request, schedule and hold the consultation, prepare a proposal and, if you become a client, provide our services. We do not sell your personal information.',
        ],
      },
      {
        heading: 'Service providers',
        paragraphs: ['These companies process information on our behalf so the site can work:'],
        items: [
          'Supabase: stores contact form submissions.',
          'Resend: delivers the email that notifies us of your message.',
          'Vercel: hosts the website and may log technical data such as your IP address and browser type.',
        ],
      },
      {
        heading: 'Cookies and local storage',
        paragraphs: [
          "This site does not use advertising or analytics cookies. If you change the language, your choice is saved in your browser's local storage so the site remembers it.",
        ],
      },
      {
        heading: 'How long we keep it',
        paragraphs: [
          'We keep your information as long as we need it to respond to you, maintain our business relationship and meet legal obligations.',
        ],
      },
      {
        heading: 'Your choices',
        paragraphs: [
          'You can ask us to see, correct or delete the information you sent us by writing to admin@evoxautomation.cloud or calling (561) 643-3909.',
        ],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: ['If we change this policy, we will publish the new version on this page with its date.'],
      },
    ],
    back: 'Back to home',
  },
  es: {
    pageTitle: 'Política de privacidad | EvoX Automated Solutions',
    title: 'Política de privacidad',
    updated: 'Última actualización: 11 de diciembre de 2026',
    intro:
      'EvoX Automated Solutions LLC ("EvoX", "nosotros") tiene su sede en Miami, Florida. Esta política explica qué información recopilamos a través de evoxautomation.cloud y qué hacemos con ella.',
    sections: [
      {
        heading: 'Información que recopilamos',
        paragraphs: ['Cuando nos envías el formulario de contacto, recibimos lo que escribes en él:'],
        items: [
          'Nombre',
          'Correo electrónico',
          'Número de teléfono',
          'Nombre de la empresa',
          'Horario preferido para la llamada (opcional)',
          'Tu mensaje',
        ],
      },
      {
        heading: 'Cómo la usamos',
        paragraphs: [
          'Usamos esta información para responder tu solicitud, agendar y realizar la llamada, preparar una propuesta y, si te conviertes en cliente, prestarte nuestros servicios. No vendemos tu información personal.',
        ],
      },
      {
        heading: 'Proveedores de servicios',
        paragraphs: ['Estas empresas procesan información en nuestro nombre para que el sitio funcione:'],
        items: [
          'Supabase: almacena los envíos del formulario de contacto.',
          'Resend: entrega el correo que nos avisa de tu mensaje.',
          'Vercel: aloja el sitio y puede registrar datos técnicos como tu dirección IP y tipo de navegador.',
        ],
      },
      {
        heading: 'Cookies y almacenamiento local',
        paragraphs: [
          'Este sitio no usa cookies de publicidad ni de analítica. Si cambias el idioma, tu elección se guarda en el almacenamiento local de tu navegador para que el sitio la recuerde.',
        ],
      },
      {
        heading: 'Cuánto tiempo la conservamos',
        paragraphs: [
          'Conservamos tu información el tiempo necesario para responderte, mantener nuestra relación comercial y cumplir obligaciones legales.',
        ],
      },
      {
        heading: 'Tus opciones',
        paragraphs: [
          'Puedes pedirnos ver, corregir o eliminar la información que nos enviaste escribiendo a admin@evoxautomation.cloud o llamando al (561) 643-3909.',
        ],
      },
      {
        heading: 'Cambios a esta política',
        paragraphs: ['Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha.'],
      },
    ],
    back: 'Volver al inicio',
  },
};
