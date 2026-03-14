import { motion } from 'framer-motion'
import { Github, ExternalLink, Code } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
                    <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-8"></div>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Practical applications of my skills in real-world scenarios.
                    </p>
                </motion.div>

                <div className="space-y-20 mt-20">
                    {portfolioData.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
                        >
                            {/* Image / Visual Placeholder */}
                            <div className="w-full lg:w-1/2">
                                <div className="relative group overflow-hidden rounded-3xl shadow-2xl bg-slate-100 dark:bg-slate-800 aspect-video flex items-center justify-center">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                    {project.image ? (
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <>
                                            <Code size={120} className="text-slate-300 dark:text-slate-700 transition-transform duration-500 group-hover:scale-110" />
                                            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                                                <h3 className="text-2xl font-bold text-slate-400 dark:text-slate-600 mb-2">{project.title.split(' – ')[0]}</h3>
                                                <span className="text-sm font-medium text-slate-300 dark:text-slate-700 uppercase tracking-widest">{project.techStack.join(' • ')}</span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Project Details */}
                            <div className="w-full lg:w-1/2">
                                <span className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-sm mb-4 block">
                                    {project.period}
                                </span>
                                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                                    {project.title}
                                </h3>
                                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                                    {project.description}
                                </p>

                                <ul className="space-y-4 mb-10">
                                    {project.features.map((feature, fIndex) => (
                                        <li key={fIndex} className="flex items-start">
                                            <div className="mt-1.5 mr-3 w-2 h-2 rounded-full bg-blue-600 shrink-0"></div>
                                            <span className="text-slate-600 dark:text-slate-400 text-base">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-3 mb-10">
                                    {project.techStack.map((tech) => (
                                        <span key={tech} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-md text-sm font-semibold">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex space-x-6">

                                    {/* 
                  <a href="#" className="flex items-center space-x-2 text-slate-900 dark:text-white font-bold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <ExternalLink size={20} />
                    <span>Live Demo</span>
                  </a> 
                  */}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
