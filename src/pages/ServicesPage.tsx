import { Link } from 'react-router-dom';
import { ArrowRight, Layout, Smartphone, Code, Database, Paintbrush, Rocket, Shield, Headphones, Search, Palette } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';

const services = [
  {
    icon: Layout,
    title: 'Sites Web Modernes',
    description: 'Création de sites web professionnels, responsifs et optimisés pour le référencement. De la landing page au site e-commerce complet, chaque projet est conçu pour convertir vos visiteurs.',
    features: ['Design sur mesure', 'Responsive mobile-first', 'SEO optimisé', 'Performance +90%'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
    iconColor: 'text-sky-500',
    iconBg: 'bg-sky-500/10',
  },
  {
    icon: Smartphone,
    title: 'Applications Mobiles',
    description: 'Développement d\u0027applications mobiles cross-platform iOS et Android avec React Native et Flutter. Des applications performantes avec une expérience utilisateur native.',
    features: ['Cross-platform', 'Notifications push', 'Authentification sécurisée', 'Synchronisation offline'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop',
    iconColor: 'text-emerald-500',
    iconBg: 'bg-emerald-500/10',
  },
  {
    icon: Code,
    title: 'API & Backend',
    description: 'Conception et développement d\u0027API RESTful et GraphQL robustes, sécurisées et évolutives. Architecture microservices et bases de données optimisées.',
    features: ['API REST / GraphQL', 'Authentification JWT', 'Rate limiting', 'Documentation Swagger'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop',
    iconColor: 'text-violet-500',
    iconBg: 'bg-violet-500/10',
  },
  {
    icon: Paintbrush,
    title: 'UI/UX Design',
    description: 'Design d\u0027interfaces utilisateur intuitives et esthétiques. Prototypage, wireframing et design system complet pour une expérience utilisateur cohérente.',
    features: ['Prototypage Figma', 'Design System', 'Wireframes', 'User Research'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop',
    iconColor: 'text-fuchsia-500',
    iconBg: 'bg-fuchsia-500/10',
  },
  {
    icon: Database,
    title: 'Bases de Données',
    description: 'Modélisation, optimisation et administration de bases de données. Migration de données, sécurisation et mise en place de stratégies de backup.',
    features: ['PostgreSQL / MongoDB', 'Redis caching', 'Backup automatisé', 'Réplication'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop',
    iconColor: 'text-amber-500',
    iconBg: 'bg-amber-500/10',
  },
  {
    icon: Search,
    title: 'SEO & Performance',
    description: 'Optimisation technique pour les moteurs de recherche et la performance. Core Web Vitals, structured data, et stratégie de contenu pour maximiser votre visibilité.',
    features: ['Core Web Vitals', 'Schema markup', 'Lazy loading', 'CDN configuration'],
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb0d?w=800&h=500&fit=crop',
    iconColor: 'text-lime-500',
    iconBg: 'bg-lime-500/10',
  },
];

const process = [
  { icon: Headphones, step: '01', title: 'Consultation', description: 'Nous discutons de vos besoins, de vos objectifs et de votre vision. Cette étape me permet de comprendre parfaitement votre projet.', iconColor: 'text-sky-500', iconBg: 'bg-sky-500/10' },
  { icon: Palette, step: '02', title: 'Conception', description: 'J\u0027élabore les wireframes, le design et l\u0027architecture technique de votre projet. Vous validez chaque étape avant de passer à la suivante.', iconColor: 'text-fuchsia-500', iconBg: 'bg-fuchsia-500/10' },
  { icon: Code, step: '03', title: 'Développement', description: 'Je code votre projet avec les meilleures pratiques du secteur. Code reviews, tests automatiques et documentation pour garantir la qualité.', iconColor: 'text-primary-500', iconBg: 'bg-primary-500/10' },
  { icon: Rocket, step: '04', title: 'Déploiement', description: 'Mise en ligne sur votre serveur ou cloud. Configuration du domaine, SSL, et monitoring. Je m\u0027assure que tout fonctionne parfaitement.', iconColor: 'text-emerald-500', iconBg: 'bg-emerald-500/10' },
  { icon: Shield, step: '05', title: 'Maintenance', description: 'Support technique, mises à jour de sécurité, et améliorations continues. Votre projet reste performant et à jour.', iconColor: 'text-amber-500', iconBg: 'bg-amber-500/10' },
];

export function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-dark-900 to-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-400 font-semibold text-sm tracking-wider uppercase">Services</span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mt-3 mb-6">
              Des solutions digitales <span className="text-gradient">sur mesure</span>
            </h1>
            <p className="text-dark-300 max-w-3xl mx-auto text-lg leading-relaxed">
              De la conception à la mise en ligne, j'accompagne vos projets avec expertise et passion.
              Chaque service est adapté à vos besoins spécifiques pour un résultat optimal.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <AnimatedSection key={service.title} delay={i * 0.1}>
                <div className="group glass rounded-2xl overflow-hidden border border-white/5 hover:border-primary-500/30 transition-all duration-500 h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                    <div className={`w-12 h-12 rounded-xl ${service.iconBg} flex items-center justify-center mb-6`}>
                        <service.icon className={`w-6 h-6 ${service.iconColor}`} />
                      </div>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-dark-300 text-sm leading-relaxed mb-4 flex-1">{service.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature) => (
                        <span
                          key={feature}
                          className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-400 font-semibold text-sm tracking-wider uppercase">Processus</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">Comment je travaille</h2>
            <p className="text-dark-300 max-w-2xl mx-auto">
              Une méthodologie claire et éprouvée pour garantir la qualité et le succès de chaque projet.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {process.map((step, i) => (
              <AnimatedSection key={step.title} delay={i * 0.1}>
                <div className="glass rounded-2xl p-6 border border-white/5 hover:border-primary-500/30 transition-all h-full text-center">
                  <div className="text-4xl font-bold text-primary-500/20 mb-3">{step.step}</div>
                    <div className={`w-12 h-12 rounded-xl ${step.iconBg} flex items-center justify-center mx-auto mb-4`}>
                      <step.icon className={`w-6 h-6 ${step.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-dark-300 text-sm leading-relaxed">{step.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-900 to-accent-900 p-10 sm:p-16 text-center">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop')] bg-cover bg-center opacity-10" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Vous avez un projet en tête ?
                </h2>
                <p className="text-dark-100 max-w-2xl mx-auto mb-8">
                  Discutons ensemble de vos besoins et trouvons la solution parfaite pour votre projet.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-900 font-semibold rounded-xl hover:bg-dark-100 transition-all hover:scale-105"
                >
                  Discuter de votre projet
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
