import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ArrowUp, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const quickLinks = [
  { id: '/', label: 'Accueil' },
  { id: '/about', label: 'A propos' },
  { id: '/services', label: 'Nos services' },
  { id: '/contact', label: 'Contact' },
];

const services = [
  'Developpement Web',
  'Application Mobile',
  'UI/UX Design',
  'Marketing Digital',
  'SEO & Referencement',
  'Cloud & DevOps',
];

const socials = [
  { icon: Facebook, href: 'https://facebook.com/bidenedev', label: 'Facebook', color: 'text-primary-500 hover:text-primary-600 hover:bg-primary-600/10' },
  { icon: Twitter, href: 'https://twitter.com/bidenedev', label: 'Twitter', color: 'text-primary-500 hover:text-primary-600 hover:bg-primary-600/10' },
  { icon: Linkedin, href: 'https://linkedin.com/company/bidenedev', label: 'LinkedIn', color: 'text-primary-500 hover:text-primary-600 hover:bg-primary-600/10' },
  { icon: Instagram, href: 'https://instagram.com/bidenedev', label: 'Instagram', color: 'text-primary-500 hover:text-primary-600 hover:bg-primary-600/10' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-neutral-950 text-white">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-primary-700 via-primary-600 to-accent-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
              Pret a lancer votre projet ?
            </h2>
            <p className="text-white/70">Devis gratuit en 24h. Sans engagement.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/contact"
              className="bg-white text-primary-700 font-semibold px-7 py-3.5 rounded-xl hover:bg-neutral-100 transition-colors text-sm"
            >
              Obtenir un devis
            </Link>
            <a
              href="https://wa.me/+22901434580032"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-whatsapp-500 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-whatsapp-600 transition-colors text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5 group">
              <img
                src="/IMG-20260609-WA0092.jpg"
                alt="BIDENE DEV Logo"
                className="w-10 h-10 rounded-xl object-cover"
              />
              <div className="flex flex-col leading-none">
                <span className="font-display text-xl font-bold text-white">BIDENE</span>
                <span className="text-xs text-primary-400">DEV</span>
              </div>
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Votre partenaire digital de confiance au Benin. Nous construisons des solutions web modernes et performantes qui generent de vrais resultats.
            </p>
            {/* Socials */}
            <div className="flex gap-2">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className={`w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white transition-all duration-200 ${s.color}`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.id}
                    className="text-neutral-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-primary-500 transition-all duration-200 inline-block" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-neutral-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-accent-500 transition-all duration-200 inline-block" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Contactez-nous</h4>
            <div className="space-y-4">
              <a href="tel:+22901434580032" className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm">+229 01 43 45 80 32</span>
              </a>
              <a
                href="https://wa.me/+22901434580032"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-whatsapp-500 transition-colors">
                  <MessageCircle className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm">WhatsApp direct</span>
              </a>
              <a href="mailto:bidenedev@outlook.fr" className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors group">
<div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-violet-600 transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm">bidenedev@outlook.fr</span>
              </a>
              <div className="flex items-start gap-3 text-neutral-400">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm">Cadjehoun, Cotonou, Benin</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500 text-sm">
            &copy; {new Date().getFullYear()} BIDENE DEV. Tous droits reserves.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/legal" className="text-neutral-500 hover:text-neutral-300 text-xs transition-colors">Mentions legales</Link>
            <Link to="/privacy" className="text-neutral-500 hover:text-neutral-300 text-xs transition-colors">Politique de confidentialite</Link>
            <button
              onClick={scrollTop}
              className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-neutral-400 hover:text-white hover:bg-primary-600 transition-all duration-200"
              aria-label="Haut de page"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
