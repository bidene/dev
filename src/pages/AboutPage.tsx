import { motion } from 'framer-motion';
import { Code, Database, Globe, Palette, Server, Terminal, Cpu, Shield } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';

const skills = [
  { name: 'React / Next.js', level: 95, icon: Globe },
  { name: 'TypeScript / JavaScript', level: 92, icon: Code },
  { name: 'Node.js / Express', level: 88, icon: Server },
  { name: 'Python / Django', level: 80, icon: Terminal },
  { name: 'PostgreSQL / MongoDB', level: 85, icon: Database },
  { name: 'Tailwind / CSS3', level: 90, icon: Palette },
  { name: 'React Native / Flutter', level: 78, icon: Cpu },
  { name: 'DevOps / CI-CD', level: 75, icon: Shield },
];

const timeline = [
  {
    year: '2026',
    title: 'Consultant Digital',
    company: 'BIDENE DEV',
    description: 'Accompagnement stratégique de projets web, optimisation de parcours utilisateur et déploiement de solutions performantes.',
  },
  {
    year: '2025',
    title: 'Partenaire Digital',
    company: 'Moov Togo',
    description: 'Conception et déploiement de solutions digitales pour améliorer l\u0027expérience client et les services en ligne.',
  },
  {
    year: '2024',
    title: 'Développeur Full-Stack Indépendant',
    company: 'Freelance',
    description: 'Création de sites web et applications mobiles pour des clients au Bénin et à l\u0027international.',
  },
  {
    year: '2022',
    title: 'Lead Développeur Web',
    company: 'Agence Digitale',
    description: 'Direction technique d\u0027une équipe de 5 développeurs. Gestion de projets clients et formation des juniors.',
  },
  {
    year: '2020',
    title: 'Développeur Frontend et Backend',
    company: 'Startup Tech',
    description: 'Développement d\u0027interfaces utilisateur modernes avec React et Vue.js pour une plateforme SaaS.',
  },
  {
    year: '2019',
    title: 'Formation Développement Web',
    company: 'École Supérieure',
    description: 'Obtention d\u0027un diplôme en développement web avec spécialisation React et Node.js.',
  },
];

function SkillBar({ skill, delay }: { skill: typeof skills[0]; delay: number }) {
  return (
    <AnimatedSection delay={delay}>
      <div className="group">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
            <skill.icon className="w-4 h-4 text-primary-400" />
          </div>
          <span className="text-white font-medium text-sm">{skill.name}</span>
          <span className="text-dark-300 text-sm ml-auto">{skill.level}%</span>
        </div>
        <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: delay + 0.3, ease: 'easeOut' }}
          />
        </div>
      </div>
    </AnimatedSection>
  );
}

export function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-dark-900 to-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-400 font-semibold text-sm tracking-wider uppercase">À Propos</span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mt-3 mb-6">
              Qui suis-je ?
            </h1>
            <p className="text-dark-300 max-w-3xl mx-auto text-lg leading-relaxed">
              Développeur passionné basé au Bénin, je transforme des idées en solutions digitales performantes et élégantes. 
              Mon approche allie expertise technique et sens du design pour créer des expériences web mémorables.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <AnimatedSection>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-3xl blur-2xl" />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=750&fit=crop&crop=face"
                  alt="Portrait développeur"
                  className="relative rounded-2xl w-full h-[500px] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-white text-sm font-medium">Disponible pour de nouveaux projets</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">Mon Parcours</h3>
                  <p className="text-dark-300 leading-relaxed">
                    Après une formation solide en développement web, j'ai travaillé au sein d'agences digitales et startups, 
                    acquérant une expertise sur l'ensemble de la stack technique. Aujourd'hui en freelance, 
                    j'accompagne des entreprises de toutes tailles dans leur transformation digitale.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">Ma Philosophie</h3>
                  <p className="text-dark-300 leading-relaxed">
                    Le code est un outil, pas une fin en soi. Ce qui compte, c'est le résultat : une interface intuitive, 
                    une performance optimale, et une expérience utilisateur qui convertit. Chaque ligne de code est écrite 
                    avec soin et pensée pour l'évolutivité.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-dark-300">
                    <div className="w-8 h-8 rounded-full bg-primary-500/10 flex items-center justify-center">
                      <Globe className="w-4 h-4 text-primary-400" />
                    </div>
                    <span className="text-sm">Bénin, Cotonou</span>
                  </div>
                  <div className="flex items-center gap-2 text-dark-300">
                    <div className="w-8 h-8 rounded-full bg-primary-500/10 flex items-center justify-center">
                      <Code className="w-4 h-4 text-primary-400" />
                    </div>
                    <span className="text-sm">Full-Stack Developer</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-400 font-semibold text-sm tracking-wider uppercase">Expertise</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">Compétences Techniques</h2>
            <p className="text-dark-300 max-w-2xl mx-auto">
              Une stack technique moderne et complète pour répondre à tous les besoins de vos projets digitaux.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {skills.map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-dark-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary-400 font-semibold text-sm tracking-wider uppercase">Parcours</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">Expérience Professionnelle</h2>
          </AnimatedSection>

          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 to-accent-500 sm:-translate-x-px" />

            {timeline.map((item, i) => (
              <AnimatedSection key={item.year} delay={i * 0.15}>
                <div className={`relative flex items-start gap-8 mb-12 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                  <div className="hidden sm:block sm:w-1/2" />
                  <div className="absolute left-4 sm:left-1/2 w-3 h-3 rounded-full bg-primary-400 border-4 border-dark-950 sm:-translate-x-1.5 translate-y-1.5" />
                  <div className="ml-12 sm:ml-0 sm:w-1/2 glass rounded-2xl p-6 border border-white/5 hover:border-primary-500/20 transition-all">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 text-xs font-semibold mb-3">
                      {item.year}
                    </span>
                    <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-primary-400 text-sm font-medium mb-2">{item.company}</p>
                    <p className="text-dark-300 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
