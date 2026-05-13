import { motion, type Variants } from 'framer-motion';
import { portfolioData } from '../data';
import { Mail, ExternalLink, Phone, MapPin, ArrowRight } from 'lucide-react';
import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.15 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

export function MainLayout() {
  return (
    <div className="min-h-screen pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-28">
      
      {/* 1. Hero Section */}
      <motion.section 
        id="home"
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col justify-center min-h-[65vh] scroll-mt-24 relative"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-300/10 dark:bg-emerald-900/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
        
        <motion.p variants={itemVariants} className="text-lg md:text-xl text-emerald-600 dark:text-emerald-400 font-medium mb-3 tracking-wide">
          Hello, I am
        </motion.p>
        <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-slate-900 dark:text-white leading-tight">
          {portfolioData.name}
        </motion.h1>
        <motion.h2 variants={itemVariants} className="text-2xl md:text-4xl font-semibold text-slate-500 dark:text-slate-400 mb-6">
          {portfolioData.role}
        </motion.h2>
        <motion.p variants={itemVariants} className="text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mb-8">
          {portfolioData.bio}
        </motion.p>
        <motion.div variants={itemVariants} className="flex gap-4">
          <motion.button 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })} 
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-medium transition-colors text-sm cursor-pointer"
          >
            View My Work <ArrowRight className="w-4 h-4" />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} 
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-full font-medium transition-colors text-sm cursor-pointer"
          >
            Contact Me
          </motion.button>
        </motion.div>
      </motion.section>

      {/* 2. Experience Section (Timeline) */}
      <motion.section 
        id="experience"
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="scroll-mt-24"
      >
        <motion.h2 variants={itemVariants} className="text-xs md:text-sm font-semibold uppercase tracking-widest text-emerald-500 mb-10">
          Experience
        </motion.h2>
        <div className="relative border-l border-slate-200 dark:border-slate-800 ml-3 md:ml-4 space-y-10">
          {portfolioData.experience.map((exp, idx) => (
            <motion.div 
              variants={itemVariants} 
              whileHover={{ x: 10 }}
              key={idx} 
              className="relative pl-6 md:pl-10 group"
            >
              <div className="absolute -left-[5px] top-1.5 w-2 h-2 bg-emerald-500 rounded-full group-hover:scale-150 transition-transform duration-300" />
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-1.5">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 rounded-full w-fit">
                  {exp.period}
                </span>
              </div>
              <p className="text-base text-slate-600 dark:text-slate-400">{exp.company}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 3. Skills Section (Flowing items) */}
      <motion.section 
        id="skills"
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="scroll-mt-24"
      >
        <motion.h2 variants={itemVariants} className="text-xs md:text-sm font-semibold uppercase tracking-widest text-emerald-500 mb-10">
          Technical Skills
        </motion.h2>
        <div className="flex flex-wrap gap-3 md:gap-4">
          {portfolioData.skills.map((skill, idx) => (
            <motion.div 
              variants={itemVariants} 
              key={idx} 
              whileHover={{ y: -5, scale: 1.05 }}
              className="flex items-center gap-2.5 bg-white dark:bg-slate-900 px-5 py-3 rounded-full shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:shadow-md cursor-default group hover:bg-emerald-50/50 hover:border-emerald-200 dark:hover:bg-emerald-900/20 dark:hover:border-emerald-800"
            >
              <skill.icon className="w-5 h-5 text-emerald-500 group-hover:rotate-12 transition-transform" />
              <span className="font-medium text-sm text-slate-800 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">{skill.name}</span>
              <span className="text-xs text-slate-400">| {skill.level}</span>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 4. Services Section (Minimalist List) */}
      <motion.section 
        id="services"
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="scroll-mt-24"
      >
        <motion.h2 variants={itemVariants} className="text-xs md:text-sm font-semibold uppercase tracking-widest text-emerald-500 mb-10">
          What I Do
        </motion.h2>
        <div className="space-y-8">
          {portfolioData.services.map((service, idx) => (
            <motion.div 
              variants={itemVariants} 
              whileHover={{ scale: 1.02, x: 5 }}
              key={idx} 
              className="flex flex-col md:flex-row gap-3 md:gap-8 group"
            >
              <div className="text-3xl md:text-4xl font-light text-slate-300 dark:text-slate-700 group-hover:text-emerald-500 transition-colors w-12 shrink-0">
                0{idx + 1}
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900 dark:text-white mb-2">{service.title}</h3>
                <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 5. Projects Section (Minimalist Cards) */}
      <motion.section 
        id="portfolio"
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="scroll-mt-24"
      >
        <motion.h2 variants={itemVariants} className="text-xs md:text-sm font-semibold uppercase tracking-widest text-emerald-500 mb-10">
          Featured Work
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {portfolioData.projects.map((project, idx) => (
            <motion.a 
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants} 
              whileHover={{ y: -10 }}
              key={idx} 
              className="group block"
            >
              <div className="aspect-[16/9] w-full bg-slate-100 dark:bg-slate-900 rounded-2xl overflow-hidden mb-4 relative flex items-center justify-center group-hover:shadow-xl transition-shadow duration-500">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="absolute inset-0 w-full h-full object-contain opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-emerald-500/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-4 right-4 w-10 h-10 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg z-20">
                  <ExternalLink className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
              <div className="flex items-center justify-between px-1">
                <h3 className="font-semibold text-lg text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">{project.title}</h3>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {project.category}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.section>

      {/* 6. Contact Section (Split Layout) */}
      <motion.section 
        id="contact"
        variants={sectionVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="scroll-mt-24 pt-10 border-t border-slate-200 dark:border-slate-800"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-5 leading-tight">
              Let's build<br/>something<br/><span className="text-emerald-500">together.</span>
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 max-w-md mb-8">
              Feel free to reach out for collaborations or just a friendly hello.
            </p>
            <div className="flex flex-wrap gap-3">
              {portfolioData.contact.linkedin && (
                <motion.a whileHover={{ scale: 1.1, y: -4 }} whileTap={{ scale: 0.95 }} href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-100 dark:bg-slate-900 hover:bg-emerald-500 hover:text-white rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 transition-all">
                  <FaLinkedin className="w-5 h-5" />
                </motion.a>
              )}
              {portfolioData.contact.github && (
                <motion.a whileHover={{ scale: 1.1, y: -4 }} whileTap={{ scale: 0.95 }} href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-100 dark:bg-slate-900 hover:bg-emerald-500 hover:text-white rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 transition-all">
                  <FaGithub className="w-5 h-5" />
                </motion.a>
              )}
              {portfolioData.contact.facebook && (
                <motion.a whileHover={{ scale: 1.1, y: -4 }} whileTap={{ scale: 0.95 }} href={portfolioData.contact.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-100 dark:bg-slate-900 hover:bg-emerald-500 hover:text-white rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 transition-all">
                  <FaFacebook className="w-5 h-5" />
                </motion.a>
              )}
              {portfolioData.contact.instagram && (
                <motion.a whileHover={{ scale: 1.1, y: -4 }} whileTap={{ scale: 0.95 }} href={portfolioData.contact.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-100 dark:bg-slate-900 hover:bg-emerald-500 hover:text-white rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 transition-all">
                  <FaInstagram className="w-5 h-5" />
                </motion.a>
              )}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6 lg:mt-6">
            <a href={`mailto:${portfolioData.contact.email}`} className="flex items-start gap-4 group">
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="pt-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-0.5">Email</p>
                <p className="text-lg md:text-xl font-medium text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors break-all">
                  {portfolioData.contact.email}
                </p>
              </div>
            </a>
            <a href={`tel:${portfolioData.contact.phone}`} className="flex items-start gap-4 group">
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="pt-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-0.5">Phone</p>
                <p className="text-lg md:text-xl font-medium text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                  {portfolioData.contact.phone}
                </p>
              </div>
            </a>
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center text-emerald-500 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="pt-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-0.5">Location</p>
                <p className="text-lg md:text-xl font-medium text-slate-900 dark:text-white">
                  {portfolioData.contact.nationality}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Languages: {portfolioData.contact.languages}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

    </div>
  );
}
