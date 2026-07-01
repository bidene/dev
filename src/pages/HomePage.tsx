import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Layout, Smartphone, Users, Calendar, Award, Zap } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';
import { ProjectCard } from '../components/ProjectCard';

const stats = [
  { icon: Calendar, value: '50+', label: 'Projets réalisés' },
  { icon: Users, value: '30+', label: 'Clients satisfaits' },
  { icon: Award, value: '5+', label: "Années d'expérience" },
  { icon: Zap, value: '100%', label: 'Satisfaction client' },
];

const services = [
  {
    icon: Layout,
    title: 'Sites Web Modernes',
    description: 'Création de sites web responsifs, rapides et optimisés pour le référencement avec les dernières technologies.',
  },
  {
    icon: Smartphone,
    title: 'Applications Mobiles',
    description: "Développement d'applications cross-platform iOS et Android avec React Native et Flutter.",
  },
  {
    icon: Code,
    title: 'API \u0026 Backend',
    description: "Conception d'API RESTful robustes et sécurisées avec Node.js, Python et bases de données modernes.",
  },
];

const projects = [
  {
    title: 'E-Commerce Premium',
    description: 'Plateforme e-commerce complète avec paiement intégré, tableau de bord admin et gestion des stocks.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
    tags: ['React', 'Node.js', 'Stripe'],
  },
  {
    title: 'App Immobilier',
    description: 'Application mobile pour la recherche de biens immobiliers avec filtres avancés et visites virtuelles.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop',
    tags: ['React Native', 'Firebase', 'Maps'],
  },
  {
    title: 'SaaS Analytics',
    description: 'Dashboard analytics en temps réel avec visualisation de données, rapports automatiques et alertes.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    tags: ['Next.js', 'PostgreSQL', 'D3.js'],
  },
];

export function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        <img
          src="/ima.png"
          alt="Illustration hero"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex items-center min-h-screen">
          <div className="w-full lg:max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/30 border border-white/20 text-sm text-white/90">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Disponible pour de nouveaux projets
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
            >
              Développeur Web{' '}
              <span className="text-primary-100">Full-Stack</span>
              <br />
              au Bénin
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl text-white/85 max-w-2xl mb-10 leading-relaxed"
            >
              Je crée des expériences web exceptionnelles en combinant design soigné et code performant.
              De l'idée au déploiement, votre projet entre de bonnes mains.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-start gap-4"
            >
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary-500 text-black font-semibold rounded-xl transition-all shadow-lg shadow-primary-500/20 hover:bg-primary-400 hover:scale-105"
              >
                Voir mes services
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl transition-all hover:scale-105"
              >
                Me contacter
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 rounded-full bg-white/40" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1}>
                <div className="glass rounded-2xl p-6 text-center hover:bg-white/10 transition-all">
                  <stat.icon className="w-8 h-8 text-primary-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-dark-300">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-400 font-semibold text-sm tracking-wider uppercase">Ce que je fais</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">Mes Services</h2>
            <p className="text-dark-300 max-w-2xl mx-auto">
              Des solutions digitales sur mesure pour propulser votre présence en ligne et atteindre vos objectifs.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <AnimatedSection key={service.title} delay={i * 0.15}>
                <div className="group glass rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 hover:border-primary-500/30 border border-white/5">
                  <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:bg-primary-500/15 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-primary-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                  <p className="text-dark-300 text-sm leading-relaxed">{service.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-400 font-semibold text-sm tracking-wider uppercase">Portfolio</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">Projets Récents</h2>
            <p className="text-dark-300 max-w-2xl mx-auto">
              Un aperçu de mes dernières réalisations. Chaque projet est une histoire unique de transformation digitale.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} {...project} delay={i * 0.15} />
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-semibold transition-colors"
            >
              Vous avez un projet en tête ? Parlons-en
              <ArrowRight className="w-5 h-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-900 to-accent-900 p-10 sm:p-16 text-center">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop')] bg-cover bg-center opacity-10" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Prêt à donner vie à votre projet ?
                </h2>
                <p className="text-dark-100 max-w-2xl mx-auto mb-8">
                  Chaque grande idée mérite une excellente exécution. Discutons de votre projet et créons quelque chose d'exceptionnel ensemble.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-900 font-semibold rounded-xl hover:bg-dark-100 transition-all hover:scale-105"
                >
                  Démarrer un projet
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
