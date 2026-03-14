import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { ArrowRight, FileText, Github, Linkedin, Mail } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-blue-50 to-white dark:from-slate-950 dark:to-slate-900"></div>
            <div className="absolute top-[10%] right-[10%] w-64 h-64 bg-blue-400/10 blur-3xl rounded-full -z-10 animate-pulse"></div>
            <div className="absolute bottom-[10%] left-[10%] w-96 h-96 bg-cyan-400/10 blur-3xl rounded-full -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-blue-600 dark:text-blue-400 font-semibold mb-2 tracking-wide uppercase">Hello, I'm</h2>
                        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-4">
                            {portfolioData.name}
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 font-medium italic">
                            {portfolioData.role}
                        </p>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-xl">
                            I build scalable, user-centric software solutions using modern technologies like the MERN stack and Python. Currently exploring the world of Generative AI.
                        </p>

                        <div className="flex flex-wrap gap-4 mb-10">
                            <Link to="projects" smooth={true} duration={500}>
                                <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center space-x-2">
                                    <span>View Projects</span>
                                    <ArrowRight size={18} />
                                </button>
                            </Link>
                            <a
                                href={portfolioData.links.resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-3 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-white rounded-full font-semibold transition-all hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center space-x-2"
                            >
                                <FileText size={18} />
                                <span>View Resume</span>
                            </a>
                        </div>

                        <div className="flex space-x-5 text-slate-400">
                            <a href={portfolioData.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                <Github size={24} />
                            </a>
                            <a href={portfolioData.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                <Linkedin size={24} />
                            </a>
                            <a href={`mailto:${portfolioData.email}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                <Mail size={24} />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="hidden lg:flex justify-center"
                    >
                        <div className="relative w-80 h-80 md:w-96 md:h-96">
                            {/* Profile image placeholder with dynamic background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 rounded-full animate-blob"></div>
                            <div className="absolute inset-4 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center overflow-hidden border-4 border-white dark:border-slate-900 shadow-2xl">
                                <div className="text-8xl font-bold text-slate-200 dark:text-slate-700 select-none">
                                    {portfolioData.name[0]}
                                </div>
                                {/* 
                  Tip: Replace the above div with an img tag when the user provides a photo
                  <img src="/profile.jpg" alt={portfolioData.name} className="w-full h-full object-cover" />
                */}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Hero
