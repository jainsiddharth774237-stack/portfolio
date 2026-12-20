import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Copy, 
  Check, 
  MessageCircle, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  ArrowUpRight,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '328fbf18-d1f8-4b08-89ed-06d1f1b6d6b5';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: false
  });
  const [copiedField, setCopiedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.botcheck) return;

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || `Portfolio Inquiry from ${formData.name}`,
          message: formData.message,
          from_name: 'Siddharth Portfolio Contact'
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#a855f7', '#6366f1', '#38bdf8', '#c084fc']
          });
        } catch (err) {
          // safe fallback if confetti fails
        }
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          botcheck: false
        });
      } else {
        setErrorMessage(
          result.message || 'Could not send message. Please try again or email directly.'
        );
      }
    } catch (err) {
      setErrorMessage(
        'Network error while sending your message. Please try again or use WhatsApp / email directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      id="contact" 
      className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-main"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold mb-2.5">
            <Mail className="w-3.5 h-3.5 text-purple-400" />
            <span>Connect & Collaborate</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight">
            Let's Build Something <span className="text-gradient-purple-blue">Exceptional</span>
          </h2>
          <p className="mt-2.5 text-muted text-sm sm:text-base">
            Open for Junior Front-End Developer roles, web development internships, and collaborative opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Direct Info & Action Cards */}
          <div className="lg:col-span-5 space-y-3.5 flex flex-col">
            
            <div className="glass-panel p-5 sm:p-6 rounded-3xl border-main relative overflow-hidden">
              <div className="absolute top-0 right-0 w-52 h-52 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
              
              <h3 className="font-heading text-lg font-bold text-primary mb-1.5">
                Contact Information
              </h3>
              <p className="text-xs text-muted leading-relaxed mb-4">
                Feel free to reach out directly via call, WhatsApp, or email. I usually respond within a few hours.
              </p>

              {/* Direct Info List */}
              <div className="space-y-3">
                
                {/* Email Item */}
                <div className="p-3.5 rounded-2xl glass-subcard flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-xl icon-box text-purple-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[10px] text-muted uppercase font-semibold">Email</div>
                      <a 
                        href={`mailto:${personalInfo.email}`}
                        className="text-xs font-bold text-primary hover:text-purple-400 transition-colors truncate block"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy(personalInfo.email, 'email')}
                    aria-label="Copy email address"
                    className="p-2 rounded-xl glass-subcard hover:border-purple-400 text-muted hover:text-primary transition-all shrink-0"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Phone Item */}
                <div className="p-3.5 rounded-2xl glass-subcard flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl icon-box text-sky-400 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] text-muted uppercase font-semibold">Phone</div>
                      <a 
                        href={`tel:${personalInfo.phone}`}
                        className="text-xs font-bold text-primary hover:text-sky-400 transition-colors"
                      >
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy(personalInfo.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="p-2 rounded-xl glass-subcard hover:border-sky-400 text-muted hover:text-primary transition-all shrink-0"
                    title="Copy Phone"
                  >
                    {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Location Item */}
                <div className="p-3.5 rounded-2xl glass-subcard flex items-center gap-3">
                  <div className="p-2.5 rounded-xl icon-box text-emerald-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-muted uppercase font-semibold">Location</div>
                    <div className="text-xs font-bold text-primary">
                      {personalInfo.location}
                    </div>
                  </div>
                </div>

              </div>

              {/* Instant WhatsApp Quick Action */}
              <div className="mt-4 pt-4 border-t border-main">
                <a
                  href={`https://wa.me/918209755480?text=${encodeURIComponent(
                    "Hi Siddharth, I saw your portfolio and would like to connect with you!"
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat directly on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            </div>

            {/* Quick availability pill */}
            <div className="glass-panel p-4 rounded-2xl border-main flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <div className="text-xs text-secondary">
                <strong className="text-primary font-bold">Currently Available:</strong> Ready to join in-person in Rajasthan or remote engineering teams.
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 glass-panel p-5 sm:p-6 rounded-3xl border-main relative overflow-hidden">
            
            <h3 className="font-heading text-xl font-bold text-primary mb-1">
              Send a Message
            </h3>
            <p className="text-xs text-muted mb-4">
              Fill in your message and it will directly route to Siddharth's inbox.
            </p>

            {submitted ? (
              <div className="p-6 rounded-2xl glass-subcard border-main text-center space-y-3 animate-in fade-in zoom-in duration-300">
                <div className="w-12 h-12 rounded-full bg-purple-600/30 border border-purple-400 flex items-center justify-center mx-auto text-purple-300">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-heading text-lg font-bold text-primary">
                  Message Sent!
                </h4>
                <p className="text-xs text-secondary max-w-md mx-auto leading-relaxed">
                  Thank you! Your message has been sent directly to Siddharth's inbox (<strong>{personalInfo.email}</strong>). He will get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setErrorMessage('');
                  }}
                  className="mt-2 px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={formData.botcheck}
                  onChange={(e) => setFormData({ ...formData, botcheck: e.target.checked })}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-secondary mb-1.5">
                      Your Name <span className="text-purple-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="input-field w-full px-4 py-2.5 rounded-xl text-xs transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-secondary mb-1.5">
                      Your Email <span className="text-purple-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="input-field w-full px-4 py-2.5 rounded-xl text-xs transition-all"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Front-End Developer Role / Project Discussion"
                    className="input-field w-full px-4 py-2.5 rounded-xl text-xs transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">
                    Message <span className="text-purple-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message or inquiry here..."
                    className="input-field w-full px-4 py-2.5 rounded-xl text-xs transition-all resize-none"
                  />
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 hover:from-indigo-500 hover:to-purple-500 shadow-glow-mix transition-all duration-300 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message to Siddharth'}</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
