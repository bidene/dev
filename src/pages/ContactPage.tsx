import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle, MessageSquare, User, AtSign, FileText, AlignLeft } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';

const WHATSAPP_NUMBER = '22943458032';

const contactInfo = [
  {
    icon: Phone,
    label: 'Téléphone',
    value: '+229 43 45 80 32',
    detail: 'Appels pro et briefing projet',
    href: 'tel:+22943458032',
    action: 'Appeler',
  },
  {
    icon: MessageSquare,
    label: 'WhatsApp',
    value: '+229 01 43 45 80 32',
    detail: 'Réponse rapide via WhatsApp',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    action: 'Discuter',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'bidenedev@outlook.fr',
    detail: 'Envoyer un message depuis votre boîte mail',
    href: 'mailto:bidenedev@outlook.fr',
    action: 'Écrire',
  },
  {
    icon: Clock,
    label: 'Disponibilité',
    value: 'Lun - Sam : 8h - 20h',
    detail: 'Flexible pour MVP et missions régulières',
    href: null,
    action: null,
  },
];

const techStyles: Record<string, string> = {
  React: 'bg-[#61DAFB]/15 border-[#61DAFB]/30 text-[#61DAFB]',
  TypeScript: 'bg-[#3178C6]/15 border-[#3178C6]/30 text-[#3178C6]',
  API: 'bg-[#22C55E]/15 border-[#22C55E]/30 text-[#22C55E]',
  Tests: 'bg-[#A855F7]/15 border-[#A855F7]/30 text-[#A855F7]',
  Performance: 'bg-[#F59E0B]/15 border-[#F59E0B]/30 text-[#F59E0B]',
  'CI/CD': 'bg-[#06B6D4]/15 border-[#06B6D4]/30 text-[#06B6D4]',
};

function MapPopup() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/5 h-96 shadow-2xl shadow-black/20">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126857.77445464403!2d2.283166!3d6.365356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1024a8539c4b8c5b%3A0x8c6c7e1a5b6e0c7e!2sCotonou%2C%20B%C3%A9nin!5e0!3m2!1sfr!2s!4v1600000000000!5m2!1sfr!2s"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Carte Cotonou"
      />
      <div className="absolute bottom-4 left-4 right-4">
        <button
          onClick={() => setShowPopup(!showPopup)}
          className="w-full glass rounded-3xl p-4 text-left hover:bg-white/15 transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary-500/20 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary-400" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Cotonou, Bénin</p>
              <p className="text-dark-300 text-xs">Centre-ville, près de la plage</p>
            </div>
            <MapPin className="w-5 h-5 text-primary-400 ml-auto" />
          </div>
        </button>

        <AnimatePresence>
          {showPopup && (
            <motion.div
              initial={{ opacity: 0, y: 10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: 10, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-2 glass rounded-xl p-4 overflow-hidden"
            >
              <p className="text-white font-medium text-sm mb-1">📍 Localisation complète</p>
              <p className="text-dark-300 text-sm">Cotonou, Bénin — Centre-ville</p>
              <p className="text-dark-300 text-sm">Disponible pour des rencontres sur Cotonou et environs.</p>
              <div className="mt-3 flex items-center gap-2 text-xs text-primary-400">
                <Phone className="w-3 h-3" />
                <span>+229 01 43 45 80 32</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Le nom est requis';
    if (!formData.email.trim()) newErrors.email = 'L\u0027email est requis';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Email invalide';
    if (!formData.subject.trim()) newErrors.subject = 'Le sujet est requis';
    if (!formData.message.trim()) newErrors.message = 'Le message est requis';
    else if (formData.message.length < 10) newErrors.message = 'Le message doit faire au moins 10 caractères';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    const messageText = `Bonjour,%0A%0AJe m'appelle ${encodeURIComponent(formData.name)}.%0AEmail : ${encodeURIComponent(formData.email)}.%0ATéléphone : ${encodeURIComponent(formData.phone || 'non renseigné')}.%0A%0APays : ${encodeURIComponent(formData.country || 'non renseigné')}%0A%0ASujet : ${encodeURIComponent(formData.subject)}%0A%0AMessage : ${encodeURIComponent(formData.message)}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${messageText}`;
    const mailtoUrl = `mailto:bidenedev@outlook.fr?subject=${encodeURIComponent(formData.subject || 'Nouvelle demande de contact')}&body=${messageText}`;

    window.open(whatsappUrl, '_blank');
    window.location.href = mailtoUrl;

    setSubmitStatus('success');
    setFormData({ name: '', email: '', phone: '', country: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-400 font-semibold text-sm tracking-wider uppercase">Contact</span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mt-3 mb-4">
              Besoin d'une solution web robuste ?
            </h1>
            <p className="text-dark-300 max-w-3xl mx-auto text-lg leading-relaxed">
              Je code des applications et sites web performants avec une architecture claire, des APIs fiables et une livraison rapide.
              Envoie-moi ton brief et je te propose un plan technique adapté.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {Object.keys(techStyles).map((tech) => (
                <span
                  key={tech}
                  className={`rounded-full ${techStyles[tech]} px-4 py-2 text-xs uppercase tracking-[0.18em] shadow-sm`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <AnimatedSection key={info.label} delay={i * 0.1}>
                  <div className="glass rounded-3xl p-6 border border-white/10 hover:border-primary-500/30 transition-all h-full flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary-400" />
                      </div>
                      <h3 className="text-sm font-semibold text-white mb-1">{info.label}</h3>
                      <p className="text-white font-medium text-lg mb-2">{info.value}</p>
                      <p className="text-dark-300 text-sm leading-6">{info.detail}</p>
                    </div>
                    {info.href && (
                      <a
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300 transition-colors"
                      >
                        {info.action}
                        <Send className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-24 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Form */}
            <AnimatedSection>
              <div className="glass rounded-2xl p-8 border border-white/5 shadow-xl shadow-black/10">
                <h2 className="text-2xl font-bold text-white mb-3">Envoyer un message</h2>
                <p className="text-dark-300 text-sm mb-8">
                  Remplissez ce formulaire pour une réponse rapide, ou contactez-moi directement via WhatsApp ou email.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-dark-300 mb-2">
                        <User className="w-4 h-4 text-primary-400" />
                        Nom complet
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Jean Dupont"
                        className={`w-full px-4 py-3 rounded-xl bg-dark-800 border ${
                          errors.name ? 'border-red-500' : 'border-white/10'
                        } text-white placeholder-dark-400 focus:outline-none focus:border-primary-500 transition-colors`}
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-dark-300 mb-2">
                        <AtSign className="w-4 h-4 text-primary-400" />
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="jean@email.com"
                        className={`w-full px-4 py-3 rounded-xl bg-dark-800 border ${
                          errors.email ? 'border-red-500' : 'border-white/10'
                        } text-white placeholder-dark-400 focus:outline-none focus:border-primary-500 transition-colors`}
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-dark-300 mb-2">
                        <Phone className="w-4 h-4 text-primary-400" />
                        Téléphone (optionnel)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+229 43 45 80 32"
                        className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white placeholder-dark-400 focus:outline-none focus:border-primary-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-dark-300 mb-2">
                        <MapPin className="w-4 h-4 text-primary-400" />
                        Pays (optionnel)
                      </label>
                      <input
                        type="text"
                        value={formData.country}
                        onChange={(e) => handleChange('country', e.target.value)}
                        placeholder="Bénin"
                        className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white placeholder-dark-400 focus:outline-none focus:border-primary-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-dark-300 mb-2">
                      <FileText className="w-4 h-4 text-primary-400" />
                      Sujet
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="Projet web..."
                      className={`w-full px-4 py-3 rounded-xl bg-dark-800 border ${
                        errors.subject ? 'border-red-500' : 'border-white/10'
                      } text-white placeholder-dark-400 focus:outline-none focus:border-primary-500 transition-colors`}
                    />
                    {errors.subject && (
                      <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-dark-300 mb-2">
                      <AlignLeft className="w-4 h-4 text-primary-400" />
                      Message
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Décrivez votre projet..."
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl bg-dark-800 border ${
                        errors.message ? 'border-red-500' : 'border-white/10'
                      } text-white placeholder-dark-400 focus:outline-none focus:border-primary-500 transition-colors resize-none`}
                    />
                    {errors.message && (
                      <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </p>
                    )}
                  </div>

                  <AnimatePresence mode="wait">
                    {submitStatus === 'success' ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20"
                      >
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                        <div>
                          <p className="text-green-400 font-medium text-sm">Message envoyé avec succès !</p>
                          <p className="text-dark-300 text-xs">Je vous répondrai dans les plus brefs délais.</p>
                        </div>
                      </motion.div>
                    ) : submitStatus === 'error' ? (
                      <motion.div
                        key="error"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20"
                      >
                        <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                        <div>
                          <p className="text-red-400 font-medium text-sm">Une erreur s\u0027est produite</p>
                          <p className="text-dark-300 text-xs">Veuillez réessayer ou me contacter par WhatsApp.</p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-400 hover:to-primary-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Envoyer le message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </AnimatedSection>

            {/* Map */}
            <AnimatedSection delay={0.2}>
              <MapPopup />
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
