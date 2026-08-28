import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  Check, 
  Terminal, 
  Info,
  ExternalLink
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { ContactFormData, FormErrors } from '../types';

interface ContactProps {
  initialSubject?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialSubject = '' }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: initialSubject,
    message: ''
  });

  useEffect(() => {
    if (initialSubject) {
      setFormData(prev => ({ ...prev, subject: `Inquiry regarding ${initialSubject}` }));
    }
  }, [initialSubject]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const validateForm = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.name.trim()) {
      errs.name = 'Please provide your name.';
    } else if (formData.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) {
      errs.subject = 'Please specify the subject of your inquiry.';
    }

    if (!formData.message.trim()) {
      errs.message = 'Please include a message or project details.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must contain at least 10 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ ...formData });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setErrors({});
    }, 500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_DATA.demoEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PROFILE_DATA.demoPhone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200/80 bg-neutral-950 dark:bg-neutral-950 light:bg-white relative"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>// 06. Direct Connection</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
            Get in Touch
          </h2>
          <p className="text-base text-neutral-400 dark:text-neutral-400 light:text-neutral-600 max-w-2xl">
            Have a project, full-stack opportunity, or technical inquiry? Reach out via the form or direct channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Methods */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-2xl bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-50 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 space-y-4">
              <h3 className="text-base font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                Direct Channels
              </h3>
              <p className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 leading-relaxed">
                Connect directly through standard email, telephone, or instant WhatsApp chat.
              </p>

              {/* Email Card */}
              <div className="p-3.5 rounded-xl bg-neutral-950 dark:bg-neutral-950 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-neutral-400 dark:text-neutral-400 light:text-neutral-500 block">
                      Demo Email
                    </span>
                    <a
                      href={`mailto:${PROFILE_DATA.demoEmail}`}
                      className="text-xs font-semibold text-neutral-200 dark:text-neutral-200 light:text-neutral-900 hover:text-emerald-400"
                    >
                      {PROFILE_DATA.demoEmail}
                    </a>
                  </div>
                </div>

                <button
                  id="contact-copy-email-btn"
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded text-neutral-400 hover:text-emerald-400 hover:bg-neutral-800 transition-colors"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-3.5 rounded-xl bg-neutral-950 dark:bg-neutral-950 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-neutral-400 dark:text-neutral-400 light:text-neutral-500 block">
                      Demo Phone
                    </span>
                    <a
                      href={`tel:${PROFILE_DATA.rawPhone}`}
                      className="text-xs font-semibold text-neutral-200 dark:text-neutral-200 light:text-neutral-900 hover:text-emerald-400"
                    >
                      {PROFILE_DATA.demoPhone}
                    </a>
                  </div>
                </div>

                <button
                  id="contact-copy-phone-btn"
                  onClick={handleCopyPhone}
                  className="p-1.5 rounded text-neutral-400 hover:text-emerald-400 hover:bg-neutral-800 transition-colors"
                  title="Copy phone"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* WhatsApp Card (Opens prefilled message) */}
              <a
                id="contact-whatsapp-link"
                href={`https://wa.me/${PROFILE_DATA.rawPhone}?text=${encodeURIComponent(PROFILE_DATA.whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-emerald-950/30 dark:bg-emerald-950/30 light:bg-emerald-50 border border-emerald-800/40 dark:border-emerald-800/40 light:border-emerald-200 flex items-center justify-between group hover:border-emerald-500/60 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500 text-neutral-950 font-bold">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-emerald-400 font-semibold block">
                      WhatsApp Quick Chat
                    </span>
                    <span className="text-xs text-neutral-300 dark:text-neutral-300 light:text-neutral-800">
                      Open pre-filled message
                    </span>
                  </div>
                </div>

                <ExternalLink className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

            </div>

            {/* Demo Notice Callout */}
            <div className="p-4 rounded-xl bg-neutral-900/40 dark:bg-neutral-900/40 light:bg-neutral-100 border border-dashed border-neutral-800 dark:border-neutral-800 light:border-neutral-300 flex items-start gap-2.5 text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600">
              <Info className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                This is an interactive portfolio demonstration created by <strong>Sitevia</strong>. All communication endpoints run in simulated client mode.
              </p>
            </div>

          </div>

          {/* Right Column: Functional Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-neutral-900/90 dark:bg-neutral-900/90 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 shadow-xl">
              
              <h3 className="text-lg font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-1">
                Send a Message
              </h3>
              <p className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 mb-6">
                Fill in the details below to test the verified submission flow.
              </p>

              {/* Submitted Confirmation State */}
              {submittedData ? (
                <div
                  id="contact-submission-success-banner"
                  className="p-5 rounded-xl bg-emerald-950/40 border border-emerald-500/50 space-y-3 animate-in fade-in zoom-in-95 duration-200"
                >
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Demo Submission Processed Successfully!</span>
                  </div>

                  <div className="p-3.5 rounded-lg bg-neutral-950/80 border border-neutral-800 text-xs font-mono space-y-1 text-neutral-300">
                    <p><span className="text-neutral-500">From:</span> {submittedData.name} ({submittedData.email})</p>
                    <p><span className="text-neutral-500">Subject:</span> {submittedData.subject}</p>
                    <p className="pt-1 text-neutral-400 italic">&quot;{submittedData.message}&quot;</p>
                  </div>

                  <div className="p-3 rounded bg-neutral-900 border border-neutral-800 text-xs text-amber-300">
                    <strong>Demo Notice:</strong> This message is a demo submission and has not been sent to a real person.
                  </div>

                  <button
                    id="send-another-message-btn"
                    onClick={() => setSubmittedData(null)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-neutral-950 hover:bg-emerald-400 transition-colors"
                  >
                    <span>Send Another Message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Name */}
                    <div className="space-y-1">
                      <label htmlFor="contact-name" className="text-xs font-mono text-neutral-300 dark:text-neutral-300 light:text-neutral-700 block">
                        Your Name <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Priya Sharma"
                        className={`w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-50 border text-neutral-200 dark:text-neutral-200 light:text-neutral-900 text-sm focus:outline-none transition-colors ${
                          errors.name
                            ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                            : 'border-neutral-800 dark:border-neutral-800 light:border-neutral-300 focus:border-emerald-500'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-red-400 font-mono flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label htmlFor="contact-email" className="text-xs font-mono text-neutral-300 dark:text-neutral-300 light:text-neutral-700 block">
                        Your Email <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. priya@example.com"
                        className={`w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-50 border text-neutral-200 dark:text-neutral-200 light:text-neutral-900 text-sm focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                            : 'border-neutral-800 dark:border-neutral-800 light:border-neutral-300 focus:border-emerald-500'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-400 font-mono flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label htmlFor="contact-subject" className="text-xs font-mono text-neutral-300 dark:text-neutral-300 light:text-neutral-700 block">
                      Subject <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Web Application Architecture Consultation"
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-50 border text-neutral-200 dark:text-neutral-200 light:text-neutral-900 text-sm focus:outline-none transition-colors ${
                        errors.subject
                          ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                          : 'border-neutral-800 dark:border-neutral-800 light:border-neutral-300 focus:border-emerald-500'
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-[11px] text-red-400 font-mono flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label htmlFor="contact-message" className="text-xs font-mono text-neutral-300 dark:text-neutral-300 light:text-neutral-700 block">
                      Message <span className="text-emerald-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about your timeline, tech requirements, or goals..."
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-50 border text-neutral-200 dark:text-neutral-200 light:text-neutral-900 text-sm focus:outline-none transition-colors ${
                        errors.message
                          ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                          : 'border-neutral-800 dark:border-neutral-800 light:border-neutral-300 focus:border-emerald-500'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-red-400 font-mono flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="contact-submit-btn"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-lg bg-emerald-500 text-neutral-950 font-semibold text-sm hover:bg-emerald-400 active:scale-98 transition-all disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Validating & Processing...' : 'Submit Message'}</span>
                  </button>

                  <p className="text-[11px] font-mono text-center text-neutral-500 pt-1">
                    Demo validation: All fields strictly checked before local processing.
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
