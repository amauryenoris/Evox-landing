import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { submitContactForm, sendEmailNotification, ContactSubmission } from '../lib/supabase';
import { useLanguage } from '../i18n/useLanguage';
import type { Translations } from '../i18n/translations';

type ErrorKey = keyof Translations['contact']['errors'];
type FormErrors = Partial<Record<keyof ContactSubmission, ErrorKey>>;

export default function ContactForm() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<ContactSubmission>({
    name: '',
    email: '',
    phone: '',
    company_name: '',
    preferred_time: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'nameRequired';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'emailRequired';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'emailInvalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'phoneRequired';
    } else if (!/^\+?[\d\s\-()]+$/.test(formData.phone)) {
      newErrors.phone = 'phoneInvalid';
    }

    if (!formData.company_name.trim()) {
      newErrors.company_name = 'companyRequired';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'messageRequired';
    } else if (formData.message.length > 500) {
      newErrors.message = 'messageTooLong';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setStatus('loading');

    try {
      await submitContactForm(formData);

      try {
        await sendEmailNotification(formData);
      } catch (emailError) {
        console.error('Email notification failed:', emailError);
      }

      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company_name: '',
        preferred_time: '',
        message: '',
      });
      setErrors({});

      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }
  };

  const handleChange = (field: keyof ContactSubmission, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {t.contact.titleLead}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1DAA6C] to-[#168B57]">
              {t.contact.titleAccent}
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="animate-fade-in-up">
              <h3 className="text-2xl font-bold text-white mb-6">{t.contact.infoTitle}</h3>

              <div className="space-y-6">
                <a
                  href="tel:5616433909"
                  className="flex items-start gap-4 p-4 bg-gray-900 border border-gray-800 rounded-lg hover:border-[#1DAA6C] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-[#1DAA6C]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#1DAA6C]/20 transition-colors">
                    <Phone className="w-6 h-6 text-[#1DAA6C]" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">{t.contact.phone}</div>
                    <div className="text-white font-semibold">(561) 643-3909</div>
                  </div>
                </a>

                <a
                  href="mailto:admin@evoxautomation.cloud"
                  className="flex items-start gap-4 p-4 bg-gray-900 border border-gray-800 rounded-lg hover:border-[#1DAA6C] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-[#1DAA6C]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#1DAA6C]/20 transition-colors">
                    <Mail className="w-6 h-6 text-[#1DAA6C]" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">{t.contact.email}</div>
                    <div className="text-white font-semibold break-all">admin@evoxautomation.cloud</div>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 bg-gray-900 border border-gray-800 rounded-lg">
                  <div className="w-12 h-12 bg-[#1DAA6C]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#1DAA6C]" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">{t.contact.location}</div>
                    <div className="text-white font-semibold">Miami, Florida</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1DAA6C]/10 to-transparent border border-[#1DAA6C]/20 rounded-lg p-6 animate-fade-in-up animation-delay-200">
              <h4 className="text-lg font-bold text-white mb-3">{t.contact.whyTitle}</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                {t.contact.reasons.map((reason) => (
                  <li key={reason} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#1DAA6C] rounded-full"></div>
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-800 rounded-xl p-8 animate-fade-in-up animation-delay-300">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                    {t.contact.fields.name} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className={`w-full px-4 py-3 bg-black border ${
                      errors.name ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white focus:outline-none focus:border-[#1DAA6C] transition-colors`}
                    placeholder={t.contact.placeholders.name}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {t.contact.errors[errors.name]}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                    {t.contact.fields.email} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={`w-full px-4 py-3 bg-black border ${
                      errors.email ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white focus:outline-none focus:border-[#1DAA6C] transition-colors`}
                    placeholder={t.contact.placeholders.email}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {t.contact.errors[errors.email]}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">
                    {t.contact.fields.phone} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className={`w-full px-4 py-3 bg-black border ${
                      errors.phone ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white focus:outline-none focus:border-[#1DAA6C] transition-colors`}
                    placeholder="(555) 123-4567"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {t.contact.errors[errors.phone]}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="company_name" className="block text-sm font-semibold text-white mb-2">
                    {t.contact.fields.company} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="company_name"
                    value={formData.company_name}
                    onChange={(e) => handleChange('company_name', e.target.value)}
                    className={`w-full px-4 py-3 bg-black border ${
                      errors.company_name ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white focus:outline-none focus:border-[#1DAA6C] transition-colors`}
                    placeholder={t.contact.placeholders.company}
                  />
                  {errors.company_name && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {t.contact.errors[errors.company_name]}
                    </p>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="preferred_time" className="block text-sm font-semibold text-white mb-2">
                  {t.contact.fields.preferredTime} <span className="text-gray-500">{t.contact.fields.optional}</span>
                </label>
                <input
                  type="text"
                  id="preferred_time"
                  value={formData.preferred_time}
                  onChange={(e) => handleChange('preferred_time', e.target.value)}
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#1DAA6C] transition-colors"
                  placeholder={t.contact.placeholders.preferredTime}
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                  {t.contact.fields.message} <span className="text-red-500">*</span>
                  <span className="text-gray-500 text-xs ml-2">{t.contact.fields.messageLimit}</span>
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  rows={5}
                  maxLength={500}
                  className={`w-full px-4 py-3 bg-black border ${
                    errors.message ? 'border-red-500' : 'border-gray-700'
                  } rounded-lg text-white focus:outline-none focus:border-[#1DAA6C] transition-colors resize-none`}
                  placeholder={t.contact.placeholders.message}
                />
                <div className="flex justify-between items-center mt-1">
                  {errors.message ? (
                    <p className="text-red-500 text-xs flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {t.contact.errors[errors.message]}
                    </p>
                  ) : (
                    <div></div>
                  )}
                  <p className="text-gray-500 text-xs">{formData.message.length}/500</p>
                </div>
              </div>

              {status === 'success' && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center gap-3 text-green-400">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{t.contact.success}</p>
                </div>
              )}

              {status === 'error' && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-3 text-red-400">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{t.contact.failure}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full px-8 py-4 bg-[#1DAA6C] hover:bg-[#168B57] text-black font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-[#1DAA6C]/20 hover:shadow-[#1DAA6C]/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#1DAA6C] disabled:hover:scale-100 hover:scale-105"
              >
                {status === 'loading' ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    {t.contact.sending}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {t.contact.send}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
